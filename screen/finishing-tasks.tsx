import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/ui/AppButton';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { FormField } from '@/components/ui/FormField';
import { LoadingState } from '@/components/ui/LoadingState';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { isOverdue, TASK_FILTERS } from '@/features/tasks/model';
import { useFinishingTasksViewModel } from '@/features/tasks/useFinishingTasksViewModel';
import { useTheme } from '@/theme/ThemeContext';
import { fontSizes, radius, spacing, ThemeColors } from '@/theme/tokens';

// View: the Finishing Tasks screen.
// Everything it shows comes from useFinishingTasksViewModel (MVVM).

type Props = {
  initialProjectId?: string;
  onGoToProjects?: () => void;
};

export default function FinishingTasksScreen({ initialProjectId, onGoToProjects }: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const {
    projects,
    selectedProjectId,
    tasks,
    visibleTasks,
    filter,
    setFilter,
    overdueCount,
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
    return <LoadingState message="Loading your tasks..." />;
  }

  if (loadError) {
    return (
      <View style={styles.screen}>
        <View style={styles.content}>
          <EmptyState
            icon="⚠️"
            title="Something went wrong"
            message={loadError}
            actionTitle="Try again"
            onAction={refresh}
          />
        </View>
      </View>
    );
  }

  if (projects.length === 0) {
    return (
      <View style={styles.screen}>
        <View style={styles.content}>
          <EmptyState
            icon="📋"
            title="No projects yet"
            message="Tasks belong to a project. Create a project first, then plan its tasks here."
            actionTitle={onGoToProjects ? 'Go to My Projects' : undefined}
            onAction={onGoToProjects}
          />
        </View>
      </View>
    );
  }

  const selectedProject = projects.find(project => project.id === selectedProjectId);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.label}>Project</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {projects.map(project => (
          <Chip
            key={project.id}
            label={project.name}
            selected={project.id === selectedProjectId}
            onPress={() => selectProject(project.id)}
          />
        ))}
      </ScrollView>

      {/* Progress of the selected project */}
      <View style={styles.progressCard}>
        <Text style={styles.progressProject}>{selectedProject?.name}</Text>
        <Text style={styles.progressPercent}>{progress.percent}%</Text>
        <ProgressBar percent={progress.percent} color={colors.white} />
        <Text style={styles.progressText}>
          {progress.completed} of {progress.total} tasks done
          {overdueCount > 0 ? ` · ${overdueCount} overdue` : ''}
        </Text>
      </View>

      {/* Add a task */}
      <Card>
        <Text style={styles.cardTitle}>Add a task</Text>

        <FormField
          label="Task name"
          placeholder="e.g. Paint the living room"
          value={taskTitle}
          onChangeText={updateTitle}
          error={errors.title}
          maxLength={60}
        />

        <FormField
          label="Deadline (optional)"
          placeholder="YYYYMMDD, e.g. 20261215"
          keyboardType="number-pad"
          value={deadline}
          onChangeText={updateDeadline}
          error={errors.deadline}
          maxLength={8}
        />

        <AppButton title="Add task" onPress={addTask} />
        <AppButton
          title="✨ Add suggested tasks"
          variant="secondary"
          onPress={addSuggestedTasks}
        />
      </Card>

      {/* Task list */}
      <View style={styles.listHeader}>
        <Text style={styles.sectionTitle}>Tasks</Text>
        <View style={styles.filters}>
          {TASK_FILTERS.map(item => (
            <Chip
              key={item}
              label={item}
              selected={filter === item}
              onPress={() => setFilter(item)}
            />
          ))}
        </View>
      </View>

      {tasks.length === 0 ? (
        <EmptyState
          icon="📝"
          title="No tasks yet"
          message="Add your first task above, or add the suggested finishing tasks."
        />
      ) : visibleTasks.length === 0 ? (
        <EmptyState
          icon="🔍"
          title={filter === 'Done' ? 'Nothing finished yet' : 'All tasks are done 🎉'}
          message="Choose another filter to see the other tasks."
        />
      ) : (
        visibleTasks.map(task => {
          const late = isOverdue(task);

          return (
            <Card key={task.id} style={styles.taskCard}>
              <Pressable
                onPress={() => toggleTask(task.id)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: task.completed }}
                accessibilityLabel={task.title}
                style={styles.taskMain}
              >
                <View style={[styles.checkbox, task.completed && styles.checkboxDone]}>
                  {task.completed ? <Text style={styles.checkmark}>✓</Text> : null}
                </View>

                <View style={styles.taskText}>
                  <Text style={[styles.taskTitle, task.completed && styles.taskTitleDone]}>
                    {task.title}
                  </Text>

                  {task.deadline ? (
                    <Text style={[styles.deadline, late && styles.deadlineLate]}>
                      {late ? `⚠️ Overdue · ${task.deadline}` : `📅 Due ${task.deadline}`}
                    </Text>
                  ) : null}
                </View>
              </Pressable>

              <Pressable
                onPress={() => deleteTask(task)}
                accessibilityRole="button"
                accessibilityLabel={`Delete ${task.title}`}
                hitSlop={10}
                style={styles.deleteButton}
              >
                <Text style={styles.deleteText}>✕</Text>
              </Pressable>
            </Card>
          );
        })
      )}
    </ScrollView>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: spacing.md,
      paddingBottom: spacing.xl,
    },
    label: {
      color: colors.muted,
      fontSize: fontSizes.small,
      fontWeight: '700',
      marginBottom: spacing.sm,
    },
    progressCard: {
      backgroundColor: colors.accent,
      borderRadius: radius.lg,
      padding: spacing.lg,
      marginTop: spacing.sm,
      marginBottom: spacing.md,
    },
    progressProject: {
      color: colors.white,
      fontSize: fontSizes.body,
      fontWeight: '700',
      opacity: 0.9,
    },
    progressPercent: {
      color: colors.white,
      fontSize: 38,
      fontWeight: '800',
      marginBottom: spacing.sm,
    },
    progressText: {
      color: colors.white,
      fontSize: fontSizes.small,
      marginTop: spacing.sm,
      opacity: 0.9,
    },
    cardTitle: {
      color: colors.title,
      fontSize: fontSizes.title,
      fontWeight: '800',
      marginBottom: spacing.md,
    },
    listHeader: {
      marginTop: spacing.sm,
      marginBottom: spacing.xs,
    },
    sectionTitle: {
      color: colors.title,
      fontSize: fontSizes.title,
      fontWeight: '800',
      marginBottom: spacing.sm,
    },
    filters: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    taskCard: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.sm,
      paddingVertical: spacing.sm + 4,
    },
    taskMain: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    },
    checkbox: {
      width: 26,
      height: 26,
      borderRadius: radius.pill,
      borderWidth: 2,
      borderColor: colors.accent,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: spacing.md,
    },
    checkboxDone: {
      backgroundColor: colors.success,
      borderColor: colors.success,
    },
    checkmark: {
      color: colors.white,
      fontSize: 14,
      fontWeight: '800',
    },
    taskText: {
      flex: 1,
    },
    taskTitle: {
      color: colors.text,
      fontSize: fontSizes.body,
      fontWeight: '600',
    },
    taskTitleDone: {
      color: colors.muted,
      textDecorationLine: 'line-through',
    },
    deadline: {
      color: colors.muted,
      fontSize: fontSizes.small,
      marginTop: 2,
    },
    deadlineLate: {
      color: colors.danger,
      fontWeight: '700',
    },
    deleteButton: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
    },
    deleteText: {
      color: colors.danger,
      fontSize: 16,
      fontWeight: '800',
    },
  });
}
