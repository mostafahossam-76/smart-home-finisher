// Tells TypeScript about the values Expo reads from the .env file.
// Expo puts EXPO_PUBLIC_ values into the app when it is built.
declare const process: {
  env: {
    EXPO_PUBLIC_SUPABASE_URL?: string;
    EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?: string;
  };
};
