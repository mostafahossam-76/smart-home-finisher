import React from 'react';

import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useTheme } from '@/theme/ThemeContext';
import { shadow, ThemeColors } from '@/theme/tokens';

import { Project } from '@/features/projects/model';
import { useDashboardViewModel } from '@/features/projects/useDashboardViewModel';

// View: shows the projects and passes button presses to the ViewModel.

type Props = {
  onCreateProject: () => void;
  onOpenTasks: (projectId: string) => void;
  onEditProject: (project: Project) => void;
  onFindStores?: (project: Project) => void;
};

export default function DashboardScreen({
  onCreateProject,
  onOpenTasks,
  onEditProject,
  onFindStores,
}: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const {
    projects,
    loading,
    errorMessage,
    completedTotal,
    getProgress,
    deleteProject,
    refresh,
  } = useDashboardViewModel();

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.muted}>Loading projects...</Text>
      </View>
    );
  }

  if (errorMessage) {
    return (
      <View style={styles.loading}>
        <Text style={styles.emptyTitle}>Something went wrong</Text>
        <Text style={styles.muted}>{errorMessage}</Text>

        <TouchableOpacity style={styles.primaryButton} onPress={refresh}>
          <Text style={styles.primaryButtonText}>Try again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
    >
      <Text style={styles.eyebrow}>SMART HOME FINISHER</Text>
      <Text style={styles.heading}>My Projects</Text>
      <Text style={styles.subtitle}>
        Your apartments and their finishing progress in one place.
      </Text>

      <View style={styles.summaryRow}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>{projects.length}</Text>
          <Text style={styles.summaryLabel}>Projects</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>{completedTotal}</Text>
          <Text style={styles.summaryLabel}>Tasks completed</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={onCreateProject}
      >
        <Text style={styles.primaryButtonText}>
          + Create New Project
        </Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Your apartments</Text>

      {projects.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No projects yet</Text>
          <Text style={styles.muted}>
            Create your first project to start organizing its
            finishing tasks.
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={onCreateProject}
          >
            <Text style={styles.primaryButtonText}>
              Create Project
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        projects.map(project => {
          const progress = getProgress(project.id);

          return (
            <View key={project.id} style={styles.projectCard}>
              <View style={styles.projectTop}>
                <View style={styles.homeIcon}>
                  <Text style={styles.homeIconText}>⌂</Text>
                </View>

                <View style={styles.projectInfo}>
                  <Text style={styles.projectName}>
                    {project.name}
                  </Text>

                  <Text style={styles.muted}>
                    {project.area} m² · {project.rooms} rooms
                    {project.location ? ` · ${project.location}` : ''}
                  </Text>
                </View>
              </View>

              <View style={styles.progressHeading}>
                <Text style={styles.progressLabel}>
                  Finishing progress
                </Text>
                <Text style={styles.progressPercent}>
                  {progress.percent}%
                </Text>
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

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => onOpenTasks(project.id)}
              >
                <Text style={styles.secondaryButtonText}>
                  Manage Finishing Tasks →
                </Text>
              </TouchableOpacity>

              {onFindStores ? (
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={() => onFindStores(project)}
                  accessibilityRole="button"
                  accessibilityLabel={`Find stores near ${project.name}`}
                >
                  <Text style={styles.secondaryButtonText}>
                    🏪 Find stores nearby
                  </Text>
                </TouchableOpacity>
              ) : null}

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => onEditProject(project)}
                accessibilityRole="button"
                accessibilityLabel={`Edit ${project.name}`}
              >
                <Text style={styles.secondaryButtonText}>
                  Edit project
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteProject(project)}
                accessibilityRole="button"
                accessibilityLabel={`Delete ${project.name}`}
              >
                <Text style={styles.deleteText}>
                  Delete project
                </Text>
              </TouchableOpacity>
            </View>
          );
        })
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
    loading: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background,
      gap: 10,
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
    summaryRow: {
      flexDirection: 'row',
      gap: 12,
    },
    summaryCard: {
      flex: 1,
      backgroundColor: colors.accentLight,
      borderRadius: 14,
      padding: 16,
    },
    summaryNumber: {
      color: colors.accent,
      fontSize: 25,
      fontWeight: '800',
    },
    summaryLabel: {
      color: colors.muted,
      fontSize: 12,
      marginTop: 4,
    },
    primaryButton: {
      backgroundColor: colors.accent,
      padding: 15,
      borderRadius: 11,
      alignItems: 'center',
      marginTop: 16,
    },
    primaryButtonText: {
      color: colors.white,
      fontSize: 14,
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
    emptyTitle: {
      color: colors.title,
      fontSize: 17,
      fontWeight: '800',
    },
    projectCard: {
      backgroundColor: colors.surface,
      ...shadow,
      padding: 16,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: 14,
    },
    projectTop: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    homeIcon: {
      width: 44,
      height: 44,
      borderRadius: 12,
      backgroundColor: colors.accentLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    homeIconText: {
      color: colors.accent,
      fontSize: 28,
    },
    projectInfo: {
      flex: 1,
    },
    projectName: {
      color: colors.title,
      fontSize: 16,
      fontWeight: '800',
    },
    progressHeading: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 18,
    },
    progressLabel: {
      color: colors.text,
      fontSize: 12,
      fontWeight: '700',
    },
    progressPercent: {
      color: colors.accent,
      fontSize: 14,
      fontWeight: '800',
    },
    progressTrack: {
      height: 9,
      backgroundColor: colors.border,
      borderRadius: 8,
      overflow: 'hidden',
      marginTop: 9,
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
    secondaryButton: {
      borderWidth: 1,
      borderColor: colors.accent,
      padding: 12,
      borderRadius: 10,
      alignItems: 'center',
      marginTop: 15,
    },
    secondaryButtonText: {
      color: colors.accent,
      fontSize: 12,
      fontWeight: '800',
    },
    deleteButton: {
      alignSelf: 'center',
      padding: 9,
      marginTop: 4,
    },
    deleteText: {
      color: colors.danger,
      fontSize: 11,
      fontWeight: '700',
    },
  });
}
