import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { AppButton } from '@/components/ui/AppButton';
import { lightColors, radius, spacing } from '@/theme/tokens';

// View: the welcome screen shown when the app starts.
// It only shows the welcome picture and one button,
// so it has no model or view model.

type Props = {
  onGetStarted: () => void;
};

export default function WelcomeScreen({ onGetStarted }: Props) {
  return (
    <View style={styles.screen}>
      <View style={styles.pictureBox}>
        <Image
          source={require('../assets/welcome-preview.png')}
          style={styles.picture}
          accessibilityLabel="Home Finisher. Plan, design, budget."
        />
      </View>

      <View style={styles.bottom}>
        <AppButton title="Get Started  →" onPress={onGetStarted} style={styles.button} />
      </View>
    </View>
  );
}

// The picture is always green, so this screen uses the same green
// in light and dark mode.
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#013E2B', // same green as the picture's edges
  },
  pictureBox: {
    width: '100%',
    aspectRatio: 887 / 1315, // same shape as the picture
  },
  picture: {
    width: '100%',
    height: '100%',
  },
  button: {
    backgroundColor: lightColors.accent, // same burgundy in light and dark mode
    borderRadius: radius.pill,
  },
  bottom: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
});
