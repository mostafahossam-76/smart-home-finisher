import type { NavigatorScreenParams } from '@react-navigation/native';

import type { Project } from '@/features/projects/model';

// Every route in the app and the params it needs (Lab 03: typed navigation).

export type MainTabParamList = {
  Projects: undefined;
  Tasks: { projectId?: string } | undefined;
  Materials: undefined;
  Tools: undefined;
};

export type RootStackParamList = {
  Welcome: undefined;
  Main: NavigatorScreenParams<MainTabParamList> | undefined;
  ProjectForm: { project?: Project } | undefined;
  CostEstimator: undefined;
  MaterialComparison: undefined;
  ProgressTracker: undefined;
  ProjectPhotos: { project: Project };
};
