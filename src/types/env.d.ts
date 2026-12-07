// Tells TypeScript about the values Expo reads from the .env file.
// Expo puts EXPO_PUBLIC_ values into the app when it is built.
declare const process: {
  env: {
    EXPO_PUBLIC_GOOGLE_PLACES_API_KEY?: string;
  };
};
