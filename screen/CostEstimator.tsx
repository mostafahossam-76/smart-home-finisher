
import React from "react";
import {
  ScrollView,
  Text,
  TextInput,
  View,
  Pressable,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { MATERIALS } from '@/features/estimator/model';
import { useCostEstimatorViewModel } from '@/features/estimator/useCostEstimatorViewModel';
import { useTheme } from '@/theme/ThemeContext';
import { shadow, ThemeColors } from '@/theme/tokens';

// View: the Cost Estimator. It only shows data and sends button presses
// to useCostEstimatorViewModel; the rules are in the estimator model (MVVM).

export default function CostEstimator() {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const {
    material: selectedMaterial,
    materialId,
    setMaterialId,
    areaText: quantity,
    areaError,
    updateArea,
    total,
    estimates,
    loading,
    loadError,
    refresh,
    saveEstimate,
    deleteEstimate,
  } = useCostEstimatorViewModel();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.eyebrow}>SMART HOME FINISHER</Text>
      <Text style={styles.heading}>Cost Estimator</Text>
      <Text style={styles.subtitle}>
        Choose your material and enter the area you need to cover.
      </Text>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>ESTIMATED TOTAL</Text>
        <Text style={styles.totalAmount}>
          {total.toLocaleString("en-US")} EGP
        </Text>
        <Text style={styles.totalDescription}>
          Based on {quantity || "0"} m² of {selectedMaterial.name}
        </Text>
      </View>

      <Text style={styles.label}>Choose Material</Text>
      <View style={styles.materialOptions}>
        {MATERIALS.map((item) => {
          const isSelected = materialId === item.id;

          return (
            <Pressable
              key={item.id}
              onPress={() => setMaterialId(item.id)}
              style={[
                styles.materialButton,
                isSelected && styles.selectedMaterial,
              ]}
            >
              <Text
                style={[
                  styles.materialName,
                  isSelected && styles.selectedText,
                ]}
              >
                {item.shortName}
              </Text>
              <Text
                style={[
                  styles.materialPrice,
                  isSelected && styles.selectedText,
                ]}
              >
                {item.price.toLocaleString("en-US")} EGP/m²
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.priceCard}>
        <Text style={styles.priceLabel}>Fixed price per m²</Text>
        <Text style={styles.fixedPrice}>
          {selectedMaterial.price.toLocaleString("en-US")} EGP
        </Text>
        <Text style={styles.priceNote}>
          Price changes automatically when you select another material.
        </Text>
      </View>

      <Text style={styles.label}>Area Required (m²)</Text>
      <TextInput
        style={[styles.input, areaError ? styles.inputError : null]}
        value={quantity}
        onChangeText={updateArea}
        keyboardType="decimal-pad"
        placeholder="Enter area in square meters"
        placeholderTextColor={colors.muted}
        maxLength={8}
        accessibilityLabel="Area required in square meters"
      />
      {areaError ? <Text style={styles.errorText}>{areaError}</Text> : null}

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Cost Breakdown</Text>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Material</Text>
          <Text style={styles.summaryValue}>
            {selectedMaterial.name}
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Quantity</Text>
          <Text style={styles.summaryValue}>{quantity || "0"} m²</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Price per m²</Text>
          <Text style={styles.summaryValue}>
            {selectedMaterial.price.toLocaleString("en-US")} EGP
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.summaryRow}>
          <Text style={styles.finalLabel}>Total Cost</Text>
          <Text style={styles.finalValue}>
            {total.toLocaleString("en-US")} EGP
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.saveButton, areaError ? styles.saveButtonDisabled : null]}
        onPress={saveEstimate}
        accessibilityRole="button"
      >
        <Text style={styles.saveButtonText}>Save estimate</Text>
      </TouchableOpacity>

      <Text style={styles.savedTitle}>Saved estimates</Text>

      {loading ? (
        <Text style={styles.savedEmpty}>Loading saved estimates...</Text>
      ) : loadError ? (
        <View style={styles.savedCard}>
          <Text style={styles.errorText}>{loadError}</Text>
          <TouchableOpacity onPress={refresh} accessibilityRole="button">
            <Text style={styles.retryText}>Try again</Text>
          </TouchableOpacity>
        </View>
      ) : estimates.length === 0 ? (
        <Text style={styles.savedEmpty}>
          No saved estimates yet. Tap "Save estimate" to keep one.
        </Text>
      ) : (
        estimates.map((estimate) => (
          <View key={estimate.id} style={styles.savedCard}>
            <View style={styles.savedInfo}>
              <Text style={styles.savedName}>{estimate.materialName}</Text>
              <Text style={styles.savedDetail}>
                {estimate.area} m² × {estimate.pricePerM2.toLocaleString("en-US")} EGP ·{" "}
                {new Date(estimate.createdAt).toLocaleDateString()}
              </Text>
              <Text style={styles.savedTotal}>
                {estimate.total.toLocaleString("en-US")} EGP
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => deleteEstimate(estimate)}
              accessibilityRole="button"
              accessibilityLabel={`Delete ${estimate.materialName} estimate`}
            >
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        ))
      )}

      <Text style={styles.note}>
        Sample prices for demonstration. Actual supplier prices may vary.
      </Text>
    </ScrollView>
  );
}

// Styles are built from the theme colours, so they follow light/dark mode.
function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: 22,
      paddingTop: 20,
      paddingBottom: 35,
    },
    eyebrow: {
      color: colors.accent,
      fontSize: 11,
      fontWeight: "700",
      letterSpacing: 2,
      marginBottom: 8,
    },
    heading: {
      color: colors.title,
      fontSize: 29,
      fontWeight: "800",
    },
    subtitle: {
      color: colors.muted,
      fontSize: 14,
      lineHeight: 21,
      marginTop: 8,
      marginBottom: 22,
    },
    totalCard: {
      backgroundColor: colors.accent,
      padding: 23,
      borderRadius: 22,
      marginBottom: 25,
    },
    totalLabel: {
      color: colors.white,
      fontSize: 11,
      fontWeight: "700",
      letterSpacing: 1.2,
    },
    totalAmount: {
      color: colors.white,
      fontSize: 32,
      fontWeight: "800",
      marginTop: 10,
    },
    totalDescription: {
      color: colors.white,
      fontSize: 12,
      marginTop: 8,
    },
    label: {
      color: colors.title,
      fontSize: 15,
      fontWeight: "700",
      marginBottom: 11,
    },
    materialOptions: {
      gap: 10,
      marginBottom: 20,
    },
    materialButton: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 15,
      padding: 16,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    selectedMaterial: {
      backgroundColor: colors.accentLight,
      borderColor: colors.accent,
      borderWidth: 2,
    },
    materialName: {
      color: colors.title,
      fontSize: 14,
      fontWeight: "700",
    },
    materialPrice: {
      color: colors.muted,
      fontSize: 12,
      fontWeight: "600",
    },
    selectedText: {
      color: colors.title,
    },
    priceCard: {
      backgroundColor: colors.surface,
      ...shadow,
      borderRadius: 15,
      padding: 17,
      marginBottom: 23,
      borderWidth: 1,
      borderColor: colors.border,
    },
    priceLabel: {
      color: colors.muted,
      fontSize: 12,
    },
    fixedPrice: {
      color: colors.title,
      fontSize: 24,
      fontWeight: "800",
      marginTop: 6,
    },
    priceNote: {
      color: colors.muted,
      fontSize: 11,
      marginTop: 6,
    },
    input: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 13,
      paddingHorizontal: 15,
      paddingVertical: 14,
      color: colors.title,
      fontSize: 16,
      marginBottom: 23,
    },
    summaryCard: {
      backgroundColor: colors.surface,
      ...shadow,
      padding: 19,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: colors.border,
    },
    summaryTitle: {
      color: colors.title,
      fontSize: 17,
      fontWeight: "800",
      marginBottom: 17,
    },
    summaryRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 13,
    },
    summaryLabel: {
      color: colors.muted,
      fontSize: 13,
    },
    summaryValue: {
      color: colors.title,
      fontSize: 13,
      fontWeight: "600",
    },
    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginVertical: 5,
    },
    finalLabel: {
      color: colors.title,
      fontSize: 14,
      fontWeight: "800",
    },
    finalValue: {
      color: colors.title,
      fontSize: 17,
      fontWeight: "800",
    },
    inputError: {
      borderColor: colors.danger,
      backgroundColor: colors.dangerLight,
      marginBottom: 6,
    },
    errorText: {
      color: colors.danger,
      fontSize: 12,
      marginBottom: 18,
    },
    saveButton: {
      backgroundColor: colors.accent,
      borderRadius: 13,
      paddingVertical: 15,
      alignItems: "center",
      marginTop: 18,
    },
    saveButtonDisabled: {
      opacity: 0.5,
    },
    saveButtonText: {
      color: colors.white,
      fontSize: 15,
      fontWeight: "800",
    },
    savedTitle: {
      color: colors.title,
      fontSize: 17,
      fontWeight: "800",
      marginTop: 24,
      marginBottom: 10,
    },
    savedEmpty: {
      color: colors.muted,
      fontSize: 13,
      lineHeight: 19,
    },
    savedCard: {
      backgroundColor: colors.surface,
      ...shadow,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 15,
      marginBottom: 10,
      flexDirection: "row",
      alignItems: "center",
    },
    savedInfo: {
      flex: 1,
    },
    savedName: {
      color: colors.title,
      fontSize: 15,
      fontWeight: "800",
    },
    savedDetail: {
      color: colors.muted,
      fontSize: 12,
      marginTop: 3,
    },
    savedTotal: {
      color: colors.accent,
      fontSize: 16,
      fontWeight: "800",
      marginTop: 5,
    },
    deleteText: {
      color: colors.danger,
      fontWeight: "700",
      paddingLeft: 12,
    },
    retryText: {
      color: colors.accent,
      fontWeight: "800",
      paddingLeft: 12,
    },
    note: {
      color: colors.muted,
      fontSize: 11,
      textAlign: "center",
      marginTop: 16,
      lineHeight: 17,
    },
  });
}
