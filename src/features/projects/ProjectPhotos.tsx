import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type Props = {
  photos: string[];
  onAdd: () => void;
  onRemove: (uri: string) => void;
};

// The photo strip on a project card. It shows the saved photos, has a button
// to add one, and removes a photo when it is tapped.
export default function ProjectPhotos({ photos, onAdd, onRemove }: Props) {
  return (
    <View style={styles.block}>
      <Text style={styles.label}>Photos of the rooms</Text>

      {photos.length === 0 ? (
        <Text style={styles.empty}>No photos yet.</Text>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.strip}
        >
          {photos.map(uri => (
            <TouchableOpacity
              key={uri}
              onPress={() => onRemove(uri)}
              accessibilityRole="button"
              accessibilityLabel="Remove this photo"
            >
              <Image source={{ uri }} style={styles.photo} />
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      <TouchableOpacity
        style={styles.addButton}
        onPress={onAdd}
        accessibilityRole="button"
        accessibilityLabel="Add a photo to this project"
      >
        <Text style={styles.addButtonText}>+ Add photo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    marginTop: 14,
  },
  label: {
    color: '#78847A',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 7,
  },
  empty: {
    color: '#9AA69C',
    fontSize: 12,
    marginBottom: 7,
  },
  strip: {
    gap: 8,
    paddingBottom: 7,
  },
  photo: {
    width: 84,
    height: 84,
    borderRadius: 10,
    backgroundColor: '#EEF1EC',
  },
  addButton: {
    alignSelf: 'flex-start',
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 9,
    backgroundColor: '#E8F1E9',
  },
  addButtonText: {
    color: '#286747',
    fontSize: 12,
    fontWeight: '800',
  },
});
