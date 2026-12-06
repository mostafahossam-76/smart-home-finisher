import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { useTheme } from '@/theme/ThemeContext';
import { shadow, ThemeColors } from '@/theme/tokens';

import { Project } from '@/features/projects/model';
import { useProjectFormViewModel } from '@/features/projects/useProjectFormViewModel';

// View: the Create / Edit Project form.
// All checking and saving happens in the ViewModel.

type Props = {
  projectToEdit?: Project;
  onCreated?: (project: Project) => void;
  onCancel?: () => void;
};

export default function CreateProjectScreen({
  projectToEdit,
  onCreated,
  onCancel,
}: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const { form, errors, saving, isEditing, updateField, save } =
    useProjectFormViewModel(projectToEdit, onCreated);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.eyebrow}>SMART HOME FINISHER</Text>
      <Text style={styles.heading}>
        {isEditing ? 'Edit Project' : 'Create Project'}
      </Text>
      <Text style={styles.subtitle}>
        {isEditing
          ? 'Update the details of your apartment.'
          : 'Set up the apartment you want to finish.'}
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Project name *</Text>
        <TextInput
          style={[styles.input, errors.name ? styles.inputError : null]}
          placeholder="e.g. My New Apartment"
          placeholderTextColor={colors.muted}
          value={form.name}
          onChangeText={value => updateField('name', value)}
        />
        {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

        <Text style={styles.label}>Apartment area (m²) *</Text>
        <TextInput
          style={[styles.input, errors.area ? styles.inputError : null]}
          placeholder="e.g. 120"
          placeholderTextColor={colors.muted}
          keyboardType="decimal-pad"
          value={form.area}
          onChangeText={value => updateField('area', value)}
        />
        {errors.area && <Text style={styles.errorText}>{errors.area}</Text>}

        <Text style={styles.label}>Number of rooms *</Text>
        <TextInput
          style={[styles.input, errors.rooms ? styles.inputError : null]}
          placeholder="e.g. 3"
          placeholderTextColor={colors.muted}
          keyboardType="number-pad"
          value={form.rooms}
          onChangeText={value => updateField('rooms', value)}
        />
        {errors.rooms && <Text style={styles.errorText}>{errors.rooms}</Text>}

        <Text style={styles.label}>Location (optional)</Text>
        <TextInput
          style={[styles.input, errors.location ? styles.inputError : null]}
          placeholder="e.g. New Cairo"
          placeholderTextColor={colors.muted}
          value={form.location}
          onChangeText={value => updateField('location', value)}
        />
        {errors.location && (
          <Text style={styles.errorText}>{errors.location}</Text>
        )}

        <Text style={styles.helper}>
          You can manage finishing tasks and progress after
          creating the project.
        </Text>

        <TouchableOpacity
          style={[styles.button, saving && styles.disabled]}
          onPress={save}
          disabled={saving}
        >
          <Text style={styles.buttonText}>
            {saving
              ? 'Saving...'
              : isEditing
              ? 'Save Changes'
              : 'Create Project'}
          </Text>
        </TouchableOpacity>

        {onCancel && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={onCancel}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

// Styles are built from the theme colours, so they follow light/dark mode.
function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    inputError: {
      borderColor: colors.danger,
    },
    errorText: {
      color: colors.danger,
      fontSize: 13,
      marginTop: 6,
    },
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    container: {
      padding: 20,
      paddingTop: 20,
      paddingBottom: 40,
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
      marginTop: 7,
      marginBottom: 22,
    },
    card: {
      backgroundColor: colors.surface,
      ...shadow,
      borderRadius: 18,
      padding: 18,
      borderWidth: 1,
      borderColor: colors.border,
    },
    label: {
      fontSize: 14,
      fontWeight: '700',
      color: colors.title,
      marginTop: 15,
      marginBottom: 7,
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
    helper: {
      color: colors.muted,
      fontSize: 12,
      lineHeight: 18,
      marginTop: 16,
    },
    button: {
      backgroundColor: colors.accent,
      padding: 15,
      borderRadius: 11,
      alignItems: 'center',
      marginTop: 22,
    },
    disabled: {
      opacity: 0.6,
    },
    buttonText: {
      color: colors.white,
      fontSize: 15,
      fontWeight: '800',
    },
    cancelButton: {
      padding: 13,
      alignItems: 'center',
      marginTop: 5,
    },
    cancelText: {
      color: colors.muted,
      fontWeight: '700',
    },
  });
}
