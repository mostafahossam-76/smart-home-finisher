import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/ui/AppButton';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingState } from '@/components/ui/LoadingState';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { StatCard } from '@/components/ui/StatCard';
import { Project } from '@/features/projects/model';
import { useDashboardViewModel } from '@/features/projects/useDashboardViewModel';
import { useTheme } from '@/theme/ThemeContext';
import { fontSizes, radius, spacing, ThemeColors } from '@/theme/tokens';

// View: shows the projects and passes button presses to the ViewModel.

type Props = {
  onCreateProject: () => void;
  onOpenTasks: (projectId: string) => void;
  onEditProject: (project: Project) => void;
};

export default function DashboardScreen({
  onCreateProject,
  onOpenTasks,
  onEditProject,
}: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const {
    projects,
    loading,
    errorMessage,
    completedTotal,
    overall,
    getProgress,
    deleteProject,
    refresh,
  } = useDashboardViewModel();

  if (loading) {
    return <LoadingState message="Loading your projects..." />;
  }

  if (errorMessage) {
    return (
      <View style={styles.screen}>
        <View style={styles.content}>
          <EmptyState
            icon="⚠️"
            title="Something went wrong"
            message={errorMessage}
            actionTitle="Try again"
            onAction={refresh}
          />
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <ScreenHeader
        title="Your homes"
        subtitle="Every apartment you are finishing, and how far each one has come."
      />

      <View style={styles.statsRow}>
        <StatCard value={String(projects.length)} label="Projects" />
        <View style={styles.statGap} />
        <StatCard value={String(completedTotal)} label="Tasks done" />
        <View style={styles.statGap} />
        <StatCard value={`${overall.percent}%`} label="Overall" />
      </View>

      <AppButton title="+ New project" onPress={onCreateProject} />

      <Text style={styles.sectionTitle}>Projects</Text>

      {projects.length === 0 ? (
        <EmptyState
          icon="🏗️"
          title="No projects yet"
          message="Create your first apartment to start planning its finishing tasks."
          actionTitle="Create project"
          onAction={onCreateProject}
        />
      ) : (
        projects.map(project => {
          const progress = getProgress(project.id);
          const isFinished = progress.total > 0 && progress.percent === 100;

          return (
            <Card key={project.id}>
              <View style={styles.cardTop}>
                <View style={styles.homeIcon}>
                  <Text style={styles.homeIconText}>🏠</Text>
                </View>

                <View style={styles.projectInfo}>
                  <Text style={styles.projectName}>{project.name}</Text>
                  <Text style={styles.details}>
                    {project.area} m² · {project.rooms} rooms
                    {project.location ? ` · ${project.location}` : ''}
                  </Text>
                </View>

                <View style={[styles.badge, isFinished && styles.badgeDone]}>
                  <Text style={[styles.badgeText, isFinished && styles.badgeTextDone]}>
                    {isFinished ? 'Done ✓' : `${progress.percent}%`}
                  </Text>
                </View>
              </View>

              <ProgressBar
                percent={progress.percent}
                color={isFinished ? colors.success : colors.accent}
              />

              <Text style={styles.details}>
                {progress.total === 0
                  ? 'No tasks yet. Open the tasks to add some.'
                  : `${progress.completed} of ${progress.total} tasks completed`}
              </Text>

              <AppButton title="Open tasks" onPress={() => onOpenTasks(project.id)} />

              <View style={styles.actionsRow}>
                <AppButton
                  title="Edit"
                  variant="secondary"
                  onPress={() => onEditProject(project)}
                  style={styles.halfButton}
                />
                <View style={styles.statGap} />
                <AppButton
                  title="Delete"
                  variant="danger"
                  onPress={() => deleteProject(project)}
                  style={styles.halfButton}
                />
              </View>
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
    statsRow: {
      flexDirection: 'row',
    },
    statGap: {
      width: spacing.sm,
    },
    sectionTitle: {
      color: colors.title,
      fontSize: fontSizes.title,
      fontWeight: '800',
      marginTop: spacing.lg,
      marginBottom: spacing.sm,
    },
    cardTop: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    homeIcon: {
      width: 46,
      height: 46,
      borderRadius: radius.md,
      backgroundColor: colors.accentLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: spacing.md,
    },
    homeIconText: {
      fontSize: 22,
    },
    projectInfo: {
      flex: 1,
    },
    projectName: {
      color: colors.title,
      fontSize: fontSizes.title,
      fontWeight: '800',
    },
    details: {
      color: colors.muted,
      fontSize: fontSizes.small,
      marginTop: spacing.xs,
    },
    badge: {
      backgroundColor: colors.accentLight,
      borderRadius: radius.pill,
      paddingHorizontal: spacing.sm + 2,
      paddingVertical: spacing.xs,
    },
    badgeDone: {
      backgroundColor: colors.successLight,
    },
    badgeText: {
      color: colors.accent,
      fontSize: fontSizes.small,
      fontWeight: '800',
    },
    badgeTextDone: {
      color: colors.success,
    },
    actionsRow: {
      flexDirection: 'row',
    },
    halfButton: {
      flex: 1,
    },
  });
}
