import React from 'react';
import { StyleSheet, Text } from 'react-native';

import { useTheme } from '@/theme/ThemeContext';
import { fontSizes, spacing, ThemeColors } from '@/theme/tokens';
import { Card } from './Card';

// A small box with one big number and a label under it.

type Props = {
  value: string;
  label: string;
};

export function StatCard({ value, label }: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <Card style={styles.card}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.sm,
    },
    value: {
      color: colors.accent,
      fontSize: 24,
      fontWeight: '800',
    },
    label: {
      color: colors.muted,
      fontSize: fontSizes.small,
      marginTop: 2,
      textAlign: 'center',
    },
  });
}
