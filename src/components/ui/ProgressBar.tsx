import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme/ThemeContext';
import { radius, ThemeColors } from '@/theme/tokens';

// A thin bar that fills from 0% to 100%.

type Props = {
  percent: number;
  color?: string;
};

export function ProgressBar({ percent, color }: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const safePercent = Math.min(100, Math.max(0, percent));

  return (
    <View
      style={styles.track}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: safePercent }}
    >
      <View
        style={[
          styles.fill,
          { width: `${safePercent}%`, backgroundColor: color ?? colors.accent },
        ]}
      />
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    track: {
      height: 8,
      borderRadius: radius.pill,
      backgroundColor: colors.border,
      overflow: 'hidden',
    },
    fill: {
      height: '100%',
      borderRadius: radius.pill,
    },
  });
}
