import React from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { isOverdue } from '@/features/tasks/model';
import { useFinishingTasksViewModel } from '@/features/tasks/useFinishingTasksViewModel';
import { useTheme } from '@/theme/ThemeContext';
import { shadow, ThemeColors } from '@/theme/tokens';

// View: the Finishing Tasks screen.
// It only shows data and passes button presses to the ViewModel
// (useFinishingTasksViewModel). Loading, checking and saving live there (MVVM).

type Props = {
  initialProjectId?: string;
};

export default function FinishingTasksScreen({
  initialProjectId,
}: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const {
    projects,
    selectedProjectId,
    tasks,
    progress,
    taskTitle,
    deadline,
    errors,
    loading,
    loadError,
    refresh,
    selectProject,
    updateTitle,
    updateDeadline,
    addTask,
    toggleTask,
    deleteTask,
    addSuggestedTasks,
  } = useFinishingTasksViewModel(initialProjectId);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Loading tasks...</Text>
      </View>
    );
  }

  if (loadError) {
    return (
      <View style={styles.center}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Something went wrong</Text>
          <Text style={styles.muted}>{loadError}</Text>

          <TouchableOpacity style={styles.primaryButton} onPress={refresh}>
            <Text style={styles.primaryButtonText}>Try again</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.eyebrow}>SMART HOME FINISHER</Text>
      <Text style={styles.heading}>Finishing Tasks</Text>
      <Text style={styles.subtitle}>
        Organize your finishing work and track your progress.
      </Text>

      {projects.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>No projects yet</Text>
          <Text style={styles.muted}>
            Create a project before adding finishing tasks.
          </Text>
        </View>
      ) : (
        <>
          <Text style={styles.label}>Choose project</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {projects.map(project => (
              <TouchableOpacity
                key={project.id}
                style={[
                  styles.projectChip,
                  selectedProjectId === project.id &&
                    styles.projectChipActive,
                ]}
                onPress={() => selectProject(project.id)}
              >
                <Text
                  style={[
                    styles.projectChipText,
                    selectedProjectId === project.id &&
                      styles.projectChipTextActive,
                  ]}
                >
                  {project.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.progressCard}>
            <View style={styles.progressTop}>
              <Text style={styles.cardTitle}>Project progress</Text>
              <Text style={styles.progressPercent}>{progress.percent}%</Text>
            </View>

            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progress.percent}%` },
                ]}
              />
            </View>

            <Text style={styles.muted}>
              {progress.completed} of {progress.total} tasks completed
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Add a task</Text>

            <Text style={styles.label}>Task name *</Text>
            <TextInput
              style={[styles.input, errors.title ? styles.inputError : null]}
              placeholder="e.g. Paint the living room"
              placeholderTextColor={colors.muted}
              value={taskTitle}
              onChangeText={updateTitle}
              maxLength={60}
            />
            {errors.title ? (
              <Text style={styles.errorText}>{errors.title}</Text>
            ) : null}

            <Text style={styles.label}>Deadline (optional)</Text>
            <TextInput
              style={[styles.input, errors.deadline ? styles.inputError : null]}
              placeholder="YYYYMMDD (e.g. 20261215)"
              placeholderTextColor={colors.muted}
              value={deadline}
              onChangeText={updateDeadline}
              keyboardType="number-pad"
              maxLength={8}
            />
            {errors.deadline ? (
              <Text style={styles.errorText}>{errors.deadline}</Text>
            ) : null}

            <Text style={styles.helper}>
              Numbers only: enter year, month, and day.
            </Text>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={addTask}
            >
              <Text style={styles.primaryButtonText}>+ Add Task</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={addSuggestedTasks}
            >
              <Text style={styles.secondaryButtonText}>
                Add Suggested Finishing Tasks
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>
            Task list ({tasks.length})
          </Text>

          {tasks.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.cardTitle}>No tasks yet</Text>
              <Text style={styles.muted}>
                Add your first task or use the suggested tasks button.
              </Text>
            </View>
          ) : (
            tasks.map(task => {
              const overdue = isOverdue(task);

              return (
                <View
                  key={task.id}
                  style={[
                    styles.taskCard,
                    task.completed && styles.taskCompleted,
                  ]}
                >
                  <TouchableOpacity
                    style={[
                      styles.checkCircle,
                      task.completed && styles.checkCircleDone,
                    ]}
                    onPress={() => toggleTask(task.id)}
                  >
                    <Text style={styles.checkText}>
                      {task.completed ? '✓' : ''}
                    </Text>
                  </TouchableOpacity>

                  <View style={styles.taskInfo}>
                    <Text
                      style={[
                        styles.taskTitle,
                        task.completed && styles.taskTitleDone,
                      ]}
                    >
                      {task.title}
                    </Text>

                    <Text
                      style={[
                        styles.taskDeadline,
                        overdue && styles.overdue,
                      ]}
                    >
                      {task.deadline
                        ? `${overdue ? 'Overdue · ' : 'Deadline · '}${task.deadline}`
                        : 'No deadline set'}
                    </Text>

                    <Text style={styles.statusText}>
                      {task.completed ? 'Completed' : 'Not completed'}
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => deleteTask(task)}
                    accessibilityRole="button"
                    accessibilityLabel={`Delete ${task.title}`}
                  >
                    <Text style={styles.deleteText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              );
            })
          )}
        </>
      )}
    </ScrollView>
  );
}

// Styles are built from the theme colours, so they follow light/dark mode.
function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    container: {
      padding: 20,
      paddingTop: 20,
      paddingBottom: 40,
    },
    center: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.background,
    },
    eyebrow: {
      color: colors.accent,
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 2,
    },
    heading: {
      color: colors.title,
      fontSize: 29,
      fontWeight: '800',
      marginTop: 8,
    },
    subtitle: {
      color: colors.muted,
      fontSize: 14,
      lineHeight: 21,
      marginTop: 7,
      marginBottom: 20,
    },
    label: {
      color: colors.title,
      fontSize: 13,
      fontWeight: '700',
      marginBottom: 8,
      marginTop: 12,
    },
    projectChip: {
      backgroundColor: colors.border,
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: 20,
      marginRight: 8,
    },
    projectChipActive: {
      backgroundColor: colors.accent,
    },
    projectChipText: {
      color: colors.text,
      fontWeight: '700',
      fontSize: 12,
    },
    projectChipTextActive: {
      color: colors.white,
    },
    card: {
      backgroundColor: colors.surface,
      ...shadow,
      padding: 17,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      marginTop: 18,
    },
    progressCard: {
      backgroundColor: colors.accentLight,
      padding: 16,
      borderRadius: 15,
      marginTop: 18,
    },
    progressTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    cardTitle: {
      color: colors.title,
      fontSize: 17,
      fontWeight: '800',
    },
    progressPercent: {
      color: colors.accent,
      fontSize: 21,
      fontWeight: '800',
    },
    progressTrack: {
      height: 9,
      backgroundColor: colors.border,
      borderRadius: 8,
      overflow: 'hidden',
      marginTop: 12,
    },
    progressFill: {
      height: '100%',
      backgroundColor: colors.accent,
      borderRadius: 8,
    },
    muted: {
      color: colors.muted,
      fontSize: 12,
      lineHeight: 19,
      marginTop: 6,
    },
    helper: {
      color: colors.muted,
      fontSize: 11,
      marginTop: 7,
    },
    input: {
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 11,
      padding: 13,
      fontSize: 15,
      color: colors.title,
    },
    inputError: {
      borderColor: colors.danger,
      backgroundColor: colors.dangerLight,
    },
    errorText: {
      color: colors.danger,
      fontSize: 12,
      marginTop: 5,
    },
    primaryButton: {
      backgroundColor: colors.accent,
      padding: 14,
      borderRadius: 11,
      alignItems: 'center',
      marginTop: 17,
    },
    primaryButtonText: {
      color: colors.white,
      fontSize: 14,
      fontWeight: '800',
    },
    secondaryButton: {
      borderWidth: 1,
      borderColor: colors.accent,
      padding: 13,
      borderRadius: 11,
      alignItems: 'center',
      marginTop: 10,
    },
    secondaryButtonText: {
      color: colors.accent,
      fontSize: 13,
      fontWeight: '800',
    },
    sectionTitle: {
      color: colors.title,
      fontSize: 19,
      fontWeight: '800',
      marginTop: 26,
      marginBottom: 12,
    },
    emptyCard: {
      backgroundColor: colors.surface,
      ...shadow,
      padding: 20,
      borderRadius: 14,
      alignItems: 'center',
    },
    taskCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      ...shadow,
      padding: 13,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: 10,
    },
    taskCompleted: {
      backgroundColor: colors.accentLight,
    },
    checkCircle: {
      width: 27,
      height: 27,
      borderRadius: 14,
      borderWidth: 2,
      borderColor: colors.muted,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 11,
    },
    checkCircleDone: {
      backgroundColor: colors.accent,
      borderColor: colors.accent,
    },
    checkText: {
      color: colors.white,
      fontWeight: '900',
    },
    taskInfo: {
      flex: 1,
    },
    taskTitle: {
      color: colors.title,
      fontSize: 14,
      fontWeight: '800',
    },
    taskTitleDone: {
      textDecorationLine: 'line-through',
      color: colors.muted,
    },
    taskDeadline: {
      color: colors.muted,
      fontSize: 11,
      marginTop: 4,
    },
    overdue: {
      color: colors.danger,
      fontWeight: '800',
    },
    statusText: {
      color: colors.accent,
      fontSize: 10,
      fontWeight: '700',
      marginTop: 4,
    },
    deleteButton: {
      padding: 7,
      marginLeft: 5,
    },
    deleteText: {
      color: colors.danger,
      fontSize: 11,
      fontWeight: '700',
    },
  });
}
