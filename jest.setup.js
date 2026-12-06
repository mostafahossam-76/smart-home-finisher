// The model files import the shared storage service, which imports
// AsyncStorage. The package ships an official mock, so the tests can run
// without any native code.
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
