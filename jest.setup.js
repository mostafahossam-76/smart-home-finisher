// The model files import the storage service, which uses AsyncStorage.
// AsyncStorage needs the phone, so the tests use its official fake version.
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
