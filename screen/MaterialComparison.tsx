
import React from "react";
import {
  ScrollView,
  Text,
  View,
  Pressable,
  StyleSheet,
} from "react-native";

import { useMaterialComparisonViewModel } from '@/features/estimator/useMaterialComparisonViewModel';
import { useTheme } from '@/theme/ThemeContext';
import { shadow, ThemeColors } from '@/theme/tokens';

// View: compares two materials. The chosen materials and the comparison
// come from useMaterialComparisonViewModel (MVVM).

export default function MaterialComparison() {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const {
    materials,
    firstId,
    secondId,
    selectFirst,
    selectSecond,
    first: a,
    second: b,
    sameMaterial,
    comparison,
  } = useMaterialComparisonViewModel();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.brand}>HOME FINISHER</Text>
      <Text style={styles.title}>Material Comparison</Text>
      <Text style={styles.subtitle}>
        Compare materials before making your choice.
      </Text>

      {[0, 1].map((slot) => {
        const selected = slot === 0 ? firstId : secondId;
        const setSelected = slot === 0 ? selectFirst : selectSecond;

        return (
          <View key={slot} style={styles.card}>
            <Text style={styles.sectionTitle}>
              {slot === 0 ? "First material" : "Second material"}
            </Text>

            {materials.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => setSelected(item.id)}
                accessibilityRole="button"
                accessibilityState={{ selected: selected === item.id }}
                style={[
                  styles.option,
                  selected === item.id && styles.selectedOption,
                ]}
              >
                <Text style={styles.materialName}>{item.name}</Text>
                <Text style={styles.muted}>
                  EGP {item.price.toLocaleString("en-EG")} per m²
                </Text>
              </Pressable>
            ))}
          </View>
        );
      })}

      <View style={styles.resultCard}>
        <Text style={styles.resultTitle}>Comparison results</Text>

        {sameMaterial ? (
          <Text style={styles.lightText}>
            You chose {a.name} twice. Pick two different materials to compare them.
          </Text>
        ) : (
        <>

        <View style={styles.resultRow}>
          <Text style={styles.lightText}>{a.name}</Text>
          <Text style={styles.resultPrice}>
            EGP {a.price.toLocaleString("en-EG")}
          </Text>
        </View>

        <View style={styles.resultRow}>
          <Text style={styles.lightText}>{b.name}</Text>
          <Text style={styles.resultPrice}>
            EGP {b.price.toLocaleString("en-EG")}
          </Text>
        </View>

        <View style={styles.separator} />

        <Text style={styles.lightText}>Price difference</Text>
        <Text style={styles.difference}>
          EGP {comparison.priceDifference.toLocaleString("en-EG")}
        </Text>

        <Text style={styles.lightText}>
          {comparison.cheaperName
            ? `${comparison.cheaperName} is cheaper.`
            : "Both materials have the same price."}
        </Text>

        <Text style={styles.lightText}>
          Durability: {a.durability}/10 vs {b.durability}/10
        </Text>
        <Text style={styles.lightText}>
          Maintenance: {a.maintenance} vs {b.maintenance}
        </Text>
        </>
        )}
      </View>
    </ScrollView>
  );
}

// Styles are built from the theme colours, so they follow light/dark mode.
function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { padding: 20, paddingBottom: 32 },
    brand: {
      color: colors.accent,
      fontSize: 13,
      fontWeight: "600",
      letterSpacing: 1.5,
      marginTop: 12,
    },
    title: {
      color: colors.title,
      fontSize: 28,
      fontWeight: "700",
      marginTop: 10,
    },
    subtitle: {
      color: colors.muted,
      fontSize: 15,
      lineHeight: 22,
      marginTop: 8,
      marginBottom: 20,
    },
    card: {
      backgroundColor: colors.surface,
      ...shadow,
      borderRadius: 20,
      padding: 16,
      marginBottom: 18,
    },
    sectionTitle: {
      color: colors.title,
      fontSize: 17,
      fontWeight: "700",
      marginBottom: 12,
    },
    option: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      padding: 12,
      marginBottom: 8,
    },
    selectedOption: {
      borderColor: colors.accent,
      backgroundColor: colors.accentLight,
    },
    materialName: { color: colors.accent, fontWeight: "600", fontSize: 15 },
    muted: { color: colors.muted, fontSize: 13, marginTop: 5 },
    resultCard: { backgroundColor: colors.accent, borderRadius: 22, padding: 20 },
    resultTitle: {
      color: colors.white,
      fontSize: 20,
      fontWeight: "700",
      marginBottom: 16,
    },
    resultRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 12,
    },
    lightText: { color: colors.white, fontSize: 14, marginTop: 8, flexShrink: 1 },
    resultPrice: { color: colors.white, fontWeight: "700", marginLeft: 8 },
    separator: { height: 1, backgroundColor: 'rgba(255,255,255,0.35)', marginVertical: 12 },
    difference: {
      color: colors.white,
      fontSize: 25,
      fontWeight: "700",
      marginTop: 6,
      marginBottom: 8,
    },
  });
}
