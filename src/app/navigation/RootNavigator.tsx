import React from 'react';
import { Text } from 'react-native';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  RouteProp,
  useIsFocused,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { ThemeToggleButton } from '@/components/ui/ThemeToggleButton';
import { useTheme } from '@/theme/ThemeContext';
import { MainTabParamList, RootStackParamList } from './types';

import DashboardScreen from '../../../screen/DashboardScreen';
import CreateProjectScreen from '../../../screen/create-project';
import FinishingTasksScreen from '../../../screen/finishing-tasks';
import MaterialsScreens from '../../../screen/MaterialsScreens';
import ToolsScreen from '../../../screen/ToolsScreen';
import CostEstimator from '../../../screen/CostEstimator';
import MaterialComparison from '../../../screen/MaterialComparison';
import ProgressTracker from '../../../screen/ProgressTracker';
import ProjectPhotosScreen from '../../../screen/ProjectPhotosScreen';
import WelcomeScreen from '../../../screen/WelcomeScreen';

// App navigation (Lab 03): a stack with the 4 bottom tabs inside it.
// Tabs = the main areas used all the time.
// Stack pages (with a back arrow) = forms and tools opened on top.
// All colours come from useTheme(), so they change with light/dark mode.

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

type RootNavigation = NativeStackNavigationProp<RootStackParamList>;

// Tab screens are only drawn while their tab is open,
// so they load fresh data every time the user comes back to them.

function ProjectsRoute() {
  const navigation = useNavigation<RootNavigation>();
  const isFocused = useIsFocused();

  if (!isFocused) return null;

  return (
    <DashboardScreen
      onCreateProject={() => navigation.navigate('ProjectForm')}
      onEditProject={project => navigation.navigate('ProjectForm', { project })}
      onOpenPhotos={project => navigation.navigate('ProjectPhotos', { project })}
      onOpenTasks={projectId =>
        navigation.navigate('Main', { screen: 'Tasks', params: { projectId } })
      }
    />
  );
}

function TasksRoute() {
  const route = useRoute<RouteProp<MainTabParamList, 'Tasks'>>();
  const isFocused = useIsFocused();

  if (!isFocused) return null;

  return <FinishingTasksScreen initialProjectId={route.params?.projectId} />;
}

function MaterialsRoute() {
  const isFocused = useIsFocused();

  return isFocused ? <MaterialsScreens /> : null;
}

function ToolsRoute() {
  const navigation = useNavigation<RootNavigation>();

  return (
    <ToolsScreen
      onOpenCostEstimator={() => navigation.navigate('CostEstimator')}
      onOpenComparison={() => navigation.navigate('MaterialComparison')}
      onOpenProgress={() => navigation.navigate('ProgressTracker')}
    />
  );
}

// Welcome screen: Get Started replaces it with the tabs,
// so the back button does not return to it.
function WelcomeRoute() {
  const navigation = useNavigation<RootNavigation>();

  return <WelcomeScreen onGetStarted={() => navigation.replace('Main')} />;
}

function ProjectPhotosRoute() {
  const route = useRoute<RouteProp<RootStackParamList, 'ProjectPhotos'>>();

  return <ProjectPhotosScreen project={route.params.project} />;
}

function ProjectFormRoute() {
  const navigation = useNavigation<RootNavigation>();
  const route = useRoute<RouteProp<RootStackParamList, 'ProjectForm'>>();
  const project = route.params?.project;

  return (
    <CreateProjectScreen
      key={project ? project.id : 'new'}
      projectToEdit={project}
      onCreated={() => navigation.goBack()}
      onCancel={() => navigation.goBack()}
    />
  );
}

function tabIcon(emoji: string) {
  return ({ focused }: { focused: boolean }) => (
    <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.55 }}>{emoji}</Text>
  );
}

function MainTabs() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.header },
        headerTintColor: colors.headerText,
        headerTitleStyle: { fontWeight: '700' },
        headerRight: () => <ThemeToggleButton />,
        tabBarStyle: { backgroundColor: colors.header, borderTopWidth: 0 },
        tabBarActiveTintColor: colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
      }}
    >
      <Tab.Screen
        name="Projects"
        component={ProjectsRoute}
        options={{ title: 'My Projects', tabBarLabel: 'Projects', tabBarIcon: tabIcon('🏠') }}
      />
      <Tab.Screen
        name="Tasks"
        component={TasksRoute}
        options={{ title: 'Finishing Tasks', tabBarLabel: 'Tasks', tabBarIcon: tabIcon('✅') }}
      />
      <Tab.Screen
        name="Materials"
        component={MaterialsRoute}
        options={{ title: 'Materials', tabBarIcon: tabIcon('🧱') }}
      />
      <Tab.Screen
        name="Tools"
        component={ToolsRoute}
        options={{ title: 'Tools', tabBarIcon: tabIcon('🧰') }}
      />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  const { colors, isDark } = useTheme();

  // React Navigation has its own light and dark theme; we give it our colours.
  const baseTheme = isDark ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: colors.accent,
      background: colors.background,
      card: colors.header,
      text: colors.text,
      border: colors.border,
    },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerStyle: { backgroundColor: colors.header },
          headerTintColor: colors.headerText,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="Welcome" component={WelcomeRoute} options={{ headerShown: false }} />
        <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen
          name="ProjectForm"
          component={ProjectFormRoute}
          options={({ route }) => ({
            title: route.params?.project ? 'Edit Project' : 'New Project',
          })}
        />
        <Stack.Screen name="CostEstimator" component={CostEstimator} options={{ title: 'Cost Estimator' }} />
        <Stack.Screen
          name="MaterialComparison"
          component={MaterialComparison}
          options={{ title: 'Material Comparison' }}
        />
        <Stack.Screen name="ProgressTracker" component={ProgressTracker} options={{ title: 'Progress Tracker' }} />
        <Stack.Screen
          name="ProjectPhotos"
          component={ProjectPhotosRoute}
          options={{ title: 'Project Photos' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
