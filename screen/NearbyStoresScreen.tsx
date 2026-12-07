import React from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { AppButton } from '@/components/ui/AppButton';
import { Card } from '@/components/ui/Card';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Project } from '@/features/projects/model';
import { STORE_CATEGORIES } from '@/features/stores/model';
import { useNearbyStoresViewModel } from '@/features/stores/useNearbyStoresViewModel';
import { useTheme } from '@/theme/ThemeContext';
import { ThemeColors } from '@/theme/tokens';

// View: finishing stores near a project, found with the Google Places API.
// The search itself happens in useNearbyStoresViewModel (MVVM).

type Props = {
  project: Project;
  onEditProject: () => void;
};

export default function NearbyStoresScreen({ project, onEditProject }: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const { category, setCategory, stores, loading, errorMessage, hasLocation, search, openInMaps } =
    useNearbyStoresViewModel(project);

  if (!hasLocation) {
    return (
      <View style={styles.screen}>
        <View style={styles.container}>
          <Card>
            <Text style={styles.cardTitle}>No location for this project</Text>
            <Text style={styles.muted}>
              Add a location (for example "New Cairo") to {project.name} to find stores near it.
            </Text>
            <AppButton title="Edit project" onPress={onEditProject} />
          </Card>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <ScreenHeader
        title="Stores near your project"
        subtitle={`Finishing stores in ${project.location}, from Google Maps.`}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
        {STORE_CATEGORIES.map(item => {
          const selected = item.label === category.label;

          return (
            <TouchableOpacity
              key={item.label}
              style={[styles.chip, selected && styles.chipActive]}
              onPress={() => setCategory(item)}
              accessibilityRole="button"
              accessibilityState={{ selected }}
            >
              <Text style={[styles.chipText, selected && styles.chipTextActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.accent} />
          <Text style={styles.muted}>Searching Google Maps...</Text>
        </View>
      ) : errorMessage ? (
        <Card>
          <Text style={styles.cardTitle}>Could not load stores</Text>
          <Text style={styles.muted}>{errorMessage}</Text>
          <AppButton title="Try again" onPress={search} />
        </Card>
      ) : stores.length === 0 ? (
        <Card>
          <Text style={styles.cardTitle}>No stores found</Text>
          <Text style={styles.muted}>Try another store type above.</Text>
        </Card>
      ) : (
        stores.map(store => (
          <Card key={store.id}>
            <Text style={styles.storeName}>{store.name}</Text>
            <Text style={styles.muted}>📍 {store.address}</Text>
            <AppButton
              title="Open in Google Maps"
              variant="secondary"
              onPress={() => openInMaps(store)}
            />
          </Card>
        ))
      )}

      <Text style={styles.footer}>Results from the Google Places API.</Text>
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
      paddingBottom: 40,
    },
    chips: {
      flexGrow: 0,
      marginBottom: 16,
    },
    chip: {
      paddingHorizontal: 16,
      paddingVertical: 9,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      marginRight: 8,
    },
    chipActive: {
      backgroundColor: colors.accent,
      borderColor: colors.accent,
    },
    chipText: {
      color: colors.text,
      fontSize: 13,
      fontWeight: '600',
    },
    chipTextActive: {
      color: colors.white,
      fontWeight: '700',
    },
    center: {
      alignItems: 'center',
      paddingVertical: 40,
    },
    cardTitle: {
      color: colors.title,
      fontSize: 17,
      fontWeight: '800',
    },
    storeName: {
      color: colors.title,
      fontSize: 16,
      fontWeight: '800',
    },
    muted: {
      color: colors.muted,
      fontSize: 13,
      lineHeight: 19,
      marginTop: 6,
    },
    footer: {
      color: colors.muted,
      fontSize: 11,
      textAlign: 'center',
      marginTop: 8,
    },
  });
}
