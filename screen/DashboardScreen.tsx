import React from 'react';

import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import ProjectPhotos from '@/features/projects/ProjectPhotos';
import { Project } from '@/features/projects/model';
import { useDashboardViewModel } from '@/features/projects/useDashboardViewModel';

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
  const {
    projects,
    loading,
    errorMessage,
    completedTotal,
    getProgress,
    deleteProject,
    addPhotoToProject,
    removePhotoFromProject,
    refresh,
  } = useDashboardViewModel();

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#286747" />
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

              <ProjectPhotos
                photos={project.photos ?? []}
                onAdd={() => addPhotoToProject(project)}
                onRemove={uri => removePhotoFromProject(project, uri)}
              />

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => onOpenTasks(project.id)}
              >
                <Text style={styles.secondaryButtonText}>
                  Manage Finishing Tasks →
                </Text>
              </TouchableOpacity>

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

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F7F2',
  },
  container: {
    padding: 20,
    paddingTop: 38,
    paddingBottom: 40,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F7F2',
    gap: 10,
  },
  eyebrow: {
    color: '#286747',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },
  heading: {
    color: '#233A2D',
    fontSize: 29,
    fontWeight: '800',
    marginTop: 8,
  },
  subtitle: {
    color: '#78847A',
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
    backgroundColor: '#E8F0E7',
    borderRadius: 14,
    padding: 16,
  },
  summaryNumber: {
    color: '#286747',
    fontSize: 25,
    fontWeight: '800',
  },
  summaryLabel: {
    color: '#647267',
    fontSize: 12,
    marginTop: 4,
  },
  primaryButton: {
    backgroundColor: '#286747',
    padding: 15,
    borderRadius: 11,
    alignItems: 'center',
    marginTop: 16,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  sectionTitle: {
    color: '#233A2D',
    fontSize: 19,
    fontWeight: '800',
    marginTop: 26,
    marginBottom: 12,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 14,
    alignItems: 'center',
  },
  emptyTitle: {
    color: '#233A2D',
    fontSize: 17,
    fontWeight: '800',
  },
  projectCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E1E8DF',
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
    backgroundColor: '#E8F0E7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  homeIconText: {
    color: '#286747',
    fontSize: 28,
  },
  projectInfo: {
    flex: 1,
  },
  projectName: {
    color: '#233A2D',
    fontSize: 16,
    fontWeight: '800',
  },
  progressHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
  },
  progressLabel: {
    color: '#526256',
    fontSize: 12,
    fontWeight: '700',
  },
  progressPercent: {
    color: '#286747',
    fontSize: 14,
    fontWeight: '800',
  },
  progressTrack: {
    height: 9,
    backgroundColor: '#DCE5DA',
    borderRadius: 8,
    overflow: 'hidden',
    marginTop: 9,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#286747',
    borderRadius: 8,
  },
  muted: {
    color: '#78847A',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 6,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#286747',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  secondaryButtonText: {
    color: '#286747',
    fontSize: 12,
    fontWeight: '800',
  },
  deleteButton: {
    alignSelf: 'center',
    padding: 9,
    marginTop: 4,
  },
  deleteText: {
    color: '#B24747',
    fontSize: 11,
    fontWeight: '700',
  },
});
