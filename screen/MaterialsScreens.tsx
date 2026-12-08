import React from "react";
import {
  ActivityIndicator,
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
} from "react-native";

import {
  CATEGORIES,
  formatPrice,
  Material,
  TABS,
} from '@/features/materials/model';
import { useMaterialsViewModel } from '@/features/materials/useMaterialsViewModel';
import { useTheme } from '@/theme/ThemeContext';
import { shadow, ThemeColors } from '@/theme/tokens';

// View: the Materials screens (Catalog / My List / Saved).
// The data, the list rules and saving are in useMaterialsViewModel (MVVM).

export default function MaterialsScreens() {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const {
    tab,
    setTab,
    search,
    setSearch,
    category,
    setCategory,
    quantities,
    favorites,
    selectedMaterials,
    savedMaterials,
    displayedMaterials,
    total,
    loading,
    loadError,
    refresh,
    changeQuantity,
    toggleFavorite,
  } = useMaterialsViewModel();

  if (loading) {
    return (
      <View style={[styles.safeArea, styles.center]}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.emptyText}>Loading your materials...</Text>
      </View>
    );
  }

  if (loadError) {
    return (
      <View style={[styles.safeArea, styles.center]}>
        <Text style={styles.emptyTitle}>Something went wrong</Text>
        <Text style={styles.emptyText}>{loadError}</Text>
        <TouchableOpacity style={styles.primaryButton} onPress={refresh}>
          <Text style={styles.primaryButtonText}>Try again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const renderMaterial = (material: Material) => {
    const isFavorite = favorites.includes(material.id);
    const quantity = quantities[material.id] ?? 0;

    return (
      <View key={material.id} style={styles.card}>
        <Image
          source={{ uri: material.image }}
          style={styles.materialImage}
          resizeMode="cover"
        />

        <View style={styles.cardContent}>
          <View style={styles.cardHeading}>
            <View style={styles.materialDetails}>
              <Text style={styles.categoryLabel}>{material.category}</Text>
              <Text style={styles.materialName}>{material.name}</Text>
              <Text style={styles.price}>
                {formatPrice(material.price)} / {material.unit}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.heartButton}
              onPress={() => toggleFavorite(material.id)}
              accessibilityLabel={
                isFavorite ? "Remove from favorites" : "Save to favorites"
              }
            >
              <Text style={styles.heart}>{isFavorite ? "♥" : "♡"}</Text>
            </TouchableOpacity>
          </View>

          {tab === "Catalog" && (
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => changeQuantity(material.id, 1)}
            >
              <Text style={styles.primaryButtonText}>+ Add to My List</Text>
            </TouchableOpacity>
          )}

          {tab === "My List" && (
            <View style={styles.quantityRow}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => changeQuantity(material.id, -1)}
              >
                <Text style={styles.quantityButtonText}>−</Text>
              </TouchableOpacity>

              <Text style={styles.quantity}>{quantity}</Text>

              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => changeQuantity(material.id, 1)}
              >
                <Text style={styles.quantityButtonText}>+</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => changeQuantity(material.id, -quantity)}
              >
                <Text style={styles.removeText}>Remove</Text>
              </TouchableOpacity>
            </View>
          )}

          {tab === "Saved" && (
            <TouchableOpacity
              style={styles.removeFavoriteButton}
              onPress={() => toggleFavorite(material.id)}
            >
              <Text style={styles.removeFavoriteText}>Remove Favorite</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.brand}>HOME FINISHER</Text>

        <Text style={styles.title}>
          {tab === "Catalog"
            ? "Material Catalog"
            : tab === "My List"
              ? "My Material List"
              : "Saved Materials"}
        </Text>

        <Text style={styles.subtitle}>Everything for your dream home</Text>

        <View style={styles.tabs}>
          {TABS.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setTab(item)}
              style={[styles.tab, tab === item && styles.activeTab]}
            >
              <Text
                style={[
                  styles.tabText,
                  tab === item && styles.activeTabText,
                ]}
              >
                {item === "My List"
                  ? `My List (${selectedMaterials.length})`
                  : item === "Saved"
                    ? `Saved (${savedMaterials.length})`
                    : "Catalog"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {tab === "Catalog" && (
          <>
            <TextInput
              style={styles.searchInput}
              placeholder="Search materials..."
              placeholderTextColor={colors.muted}
              value={search}
              onChangeText={setSearch}
              maxLength={40}
              accessibilityLabel="Search materials"
            />

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.categoryScroll}
              contentContainerStyle={styles.categoryContainer}
            >
              {CATEGORIES.map((item) => (
                <TouchableOpacity
                  key={item}
                  onPress={() => setCategory(item)}
                  style={[
                    styles.categoryChip,
                    category === item && styles.activeCategoryChip,
                  ]}
                >
                  <Text
                    style={[
                      styles.categoryChipText,
                      category === item && styles.activeCategoryText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        )}

        {tab === "My List" && (
          <View style={styles.totalCard}>
            <Text style={styles.totalLabel}>Estimated Total</Text>
            <Text style={styles.totalAmount}>{formatPrice(total)}</Text>
          </View>
        )}

        {displayedMaterials.length > 0 ? (
          displayedMaterials.map(renderMaterial)
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>
              {tab === "Catalog"
                ? "No materials found"
                : tab === "My List"
                  ? "Your list is empty"
                  : "No favorites yet"}
            </Text>

            <Text style={styles.emptyText}>
              {tab === "Catalog"
                ? "Try another search or category."
                : tab === "My List"
                  ? "Add materials from the Catalog."
                  : "Tap a heart in the Catalog to save materials."}
            </Text>

            {tab !== "Catalog" && (
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => setTab("Catalog")}
              >
                <Text style={styles.primaryButtonText}>Browse Catalog</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        <Text style={styles.disclaimer}>
          Sample prices for demonstration. Confirm prices with suppliers.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// Styles are built from the theme colours, so they follow light/dark mode.
function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    center: {
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
    },
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    container: {
      flex: 1,
    },
    scrollContent: {
      padding: 22,
      paddingTop: 25,
      paddingBottom: 45,
    },
    brand: {
      color: colors.accent,
      fontSize: 13,
      fontWeight: "800",
      letterSpacing: 3,
      marginBottom: 12,
    },
    title: {
      color: colors.title,
      fontSize: 30,
      fontWeight: "800",
      marginBottom: 5,
    },
    subtitle: {
      color: colors.muted,
      fontSize: 16,
      marginBottom: 25,
    },
    tabs: {
      flexDirection: "row",
      backgroundColor: colors.border,
      padding: 5,
      borderRadius: 16,
      marginBottom: 22,
    },
    tab: {
      flex: 1,
      paddingVertical: 14,
      alignItems: "center",
      borderRadius: 12,
    },
    activeTab: {
      backgroundColor: colors.accent,
    },
    tabText: {
      color: colors.text,
      fontSize: 12,
      fontWeight: "600",
    },
    activeTabText: {
      color: colors.white,
    },
    searchInput: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 14,
      paddingHorizontal: 16,
      paddingVertical: 15,
      fontSize: 16,
      marginBottom: 16,
      color: colors.title,
    },
    categoryScroll: {
      marginBottom: 20,
      flexGrow: 0,
    },
    categoryContainer: {
      gap: 8,
      paddingRight: 5,
    },
    categoryChip: {
      backgroundColor: colors.border,
      borderRadius: 24,
      paddingHorizontal: 17,
      paddingVertical: 11,
    },
    activeCategoryChip: {
      backgroundColor: colors.accent,
    },
    categoryChipText: {
      color: colors.text,
      fontSize: 13,
    },
    activeCategoryText: {
      color: colors.white,
      fontWeight: "700",
    },
    totalCard: {
      backgroundColor: colors.accent,
      padding: 24,
      borderRadius: 20,
      marginBottom: 25,
    },
    totalLabel: {
      color: colors.white,
      fontSize: 15,
      marginBottom: 8,
    },
    totalAmount: {
      color: colors.white,
      fontSize: 34,
      fontWeight: "800",
    },
    card: {
      backgroundColor: colors.surface,
      ...shadow,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border,
      overflow: "hidden",
      marginBottom: 20,
    },
    materialImage: {
      width: "100%",
      height: 185,
      backgroundColor: colors.border,
    },
    cardContent: {
      padding: 17,
    },
    cardHeading: {
      flexDirection: "row",
      alignItems: "flex-start",
      marginBottom: 15,
    },
    materialDetails: {
      flex: 1,
    },
    categoryLabel: {
      color: colors.accent,
      fontWeight: "700",
      fontSize: 13,
      marginBottom: 6,
    },
    materialName: {
      color: colors.title,
      fontWeight: "800",
      fontSize: 19,
      marginBottom: 8,
    },
    price: {
      color: colors.accent,
      fontWeight: "800",
      fontSize: 17,
    },
    heartButton: {
      width: 42,
      height: 42,
      borderRadius: 22,
      backgroundColor: colors.background,
      alignItems: "center",
      justifyContent: "center",
      marginLeft: 8,
    },
    heart: {
      color: colors.danger,
      fontSize: 27,
    },
    primaryButton: {
      backgroundColor: colors.accent,
      borderRadius: 12,
      paddingVertical: 15,
      paddingHorizontal: 12,
      alignItems: "center",
      marginTop: 5,
    },
    primaryButtonText: {
      color: colors.white,
      fontSize: 15,
      fontWeight: "800",
    },
    quantityRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      flexWrap: "wrap",
    },
    quantityButton: {
      width: 42,
      height: 42,
      backgroundColor: colors.accentLight,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
    },
    quantityButtonText: {
      color: colors.accent,
      fontWeight: "800",
      fontSize: 23,
    },
    quantity: {
      color: colors.title,
      fontSize: 17,
      fontWeight: "800",
    },
    removeButton: {
      padding: 9,
    },
    removeText: {
      color: colors.danger,
      fontSize: 14,
    },
    removeFavoriteButton: {
      backgroundColor: colors.dangerLight,
      borderRadius: 12,
      padding: 14,
      alignItems: "center",
    },
    removeFavoriteText: {
      color: colors.danger,
      fontWeight: "800",
    },
    emptyContainer: {
      alignItems: "center",
      paddingVertical: 55,
      paddingHorizontal: 10,
    },
    emptyTitle: {
      color: colors.text,
      fontSize: 19,
      fontWeight: "700",
      textAlign: "center",
      marginBottom: 10,
    },
    emptyText: {
      color: colors.muted,
      fontSize: 15,
      textAlign: "center",
      lineHeight: 23,
      marginBottom: 18,
    },
    disclaimer: {
      color: colors.muted,
      textAlign: "center",
      fontSize: 12,
      marginTop: 15,
      lineHeight: 19,
    },
  });
}
