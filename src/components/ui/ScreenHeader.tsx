import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme/ThemeContext';
import { fontSizes, spacing, ThemeColors } from '@/theme/tokens';

// The title area at the top of every screen.

type Props = {
  title: string;
  subtitle?: string;
};

export function ScreenHeader({ title, subtitle }: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    header: {
      marginBottom: spacing.lg,
    },
    title: {
      color: colors.title,
      fontSize: fontSizes.heading,
      fontWeight: '800',
    },
    subtitle: {
      color: colors.muted,
      fontSize: fontSizes.body,
      lineHeight: 22,
      marginTop: spacing.xs,
    },
  });
}
