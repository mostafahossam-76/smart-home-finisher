import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme/ThemeContext';
import { fontSizes, spacing, ThemeColors } from '@/theme/tokens';
import { AppButton } from './AppButton';
import { Card } from './Card';

// Shown when a list is empty or something went wrong,
// with an optional button that tells the user what to do next.

type Props = {
  icon: string;
  title: string;
  message: string;
  actionTitle?: string;
  onAction?: () => void;
};

export function EmptyState({ icon, title, message, actionTitle, onAction }: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <Card style={styles.card}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>

      {actionTitle && onAction ? (
        <View style={styles.action}>
          <AppButton title={actionTitle} onPress={onAction} />
        </View>
      ) : null}
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: {
      alignItems: 'center',
      paddingVertical: spacing.xl,
    },
    icon: {
      fontSize: 40,
      marginBottom: spacing.sm,
    },
    title: {
      color: colors.title,
      fontSize: fontSizes.title,
      fontWeight: '800',
      textAlign: 'center',
    },
    message: {
      color: colors.muted,
      fontSize: fontSizes.body,
      lineHeight: 22,
      textAlign: 'center',
      marginTop: spacing.xs,
    },
    action: {
      alignSelf: 'stretch',
      marginTop: spacing.sm,
    },
  });
}
