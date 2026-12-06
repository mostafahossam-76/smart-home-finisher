import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { AppButton } from '@/components/ui/AppButton';
import { Card } from '@/components/ui/Card';
import { FormField } from '@/components/ui/FormField';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Project } from '@/features/projects/model';
import { useProjectFormViewModel } from '@/features/projects/useProjectFormViewModel';
import { useTheme } from '@/theme/ThemeContext';
import { fontSizes, spacing, ThemeColors } from '@/theme/tokens';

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
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <ScreenHeader
        title={isEditing ? 'Apartment details' : 'New apartment'}
        subtitle={
          isEditing
            ? 'Update the details. Your tasks stay linked to this project.'
            : 'Tell us about the apartment you want to finish.'
        }
      />

      <Card>
        <FormField
          label="Project name *"
          placeholder="e.g. My New Apartment"
          value={form.name}
          onChangeText={value => updateField('name', value)}
          error={errors.name}
          maxLength={40}
        />

        <FormField
          label="Apartment area (m²) *"
          placeholder="e.g. 120"
          keyboardType="decimal-pad"
          value={form.area}
          onChangeText={value => updateField('area', value)}
          error={errors.area}
        />

        <FormField
          label="Number of rooms *"
          placeholder="e.g. 3"
          keyboardType="number-pad"
          value={form.rooms}
          onChangeText={value => updateField('rooms', value)}
          error={errors.rooms}
        />

        <FormField
          label="Location (optional)"
          placeholder="e.g. New Cairo"
          value={form.location}
          onChangeText={value => updateField('location', value)}
          error={errors.location}
          maxLength={60}
        />

        <Text style={styles.helper}>* Required fields</Text>

        <AppButton
          title={isEditing ? 'Save changes' : 'Create project'}
          onPress={save}
          loading={saving}
        />

        {onCancel ? (
          <AppButton title="Cancel" variant="secondary" onPress={onCancel} />
        ) : null}
      </Card>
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
    helper: {
      color: colors.muted,
      fontSize: fontSizes.small,
      marginBottom: spacing.xs,
    },
  });
}
