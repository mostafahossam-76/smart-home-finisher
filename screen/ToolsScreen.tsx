import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/ui/Card';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { useTheme } from '@/theme/ThemeContext';
import { fontSizes, radius, spacing, ThemeColors } from '@/theme/tokens';

// The Tools tab: a small menu that opens the three planning tools.

type Props = {
  onOpenCostEstimator: () => void;
  onOpenComparison: () => void;
  onOpenProgress: () => void;
};

export default function ToolsScreen({
  onOpenCostEstimator,
  onOpenComparison,
  onOpenProgress,
}: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const tools = [
    {
      icon: '💰',
      title: 'Cost Estimator',
      description: 'Estimate the cost of a material for your area.',
      onPress: onOpenCostEstimator,
    },
    {
      icon: '⚖️',
      title: 'Material Comparison',
      description: 'Compare price, durability and maintenance.',
      onPress: onOpenComparison,
    },
    {
      icon: '📊',
      title: 'Progress Tracker',
      description: 'See how far each project has come.',
      onPress: onOpenProgress,
    },
  ];

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <ScreenHeader
        title="Planning tools"
        subtitle="Plan your budget, choose materials and track your progress."
      />

      {tools.map(tool => (
        <Pressable
          key={tool.title}
          onPress={tool.onPress}
          accessibilityRole="button"
          accessibilityLabel={`Open ${tool.title}`}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <Card style={styles.toolCard}>
            <View style={styles.iconCircle}>
              <Text style={styles.icon}>{tool.icon}</Text>
            </View>

            <View style={styles.toolText}>
              <Text style={styles.toolTitle}>{tool.title}</Text>
              <Text style={styles.toolDescription}>{tool.description}</Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </Card>
        </Pressable>
      ))}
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
    pressed: {
      opacity: 0.8,
    },
    toolCard: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    iconCircle: {
      width: 52,
      height: 52,
      borderRadius: radius.pill,
      backgroundColor: colors.accentLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: spacing.md,
    },
    icon: {
      fontSize: 24,
    },
    toolText: {
      flex: 1,
    },
    toolTitle: {
      color: colors.title,
      fontSize: fontSizes.title,
      fontWeight: '700',
    },
    toolDescription: {
      color: colors.muted,
      fontSize: fontSizes.small,
      marginTop: 2,
    },
    arrow: {
      color: colors.accent,
      fontSize: 30,
      fontWeight: '700',
      marginLeft: spacing.sm,
    },
  });
}
