// Jest configuration for the Smart Home Finisher unit tests.
// jest-expo is the preset Expo maintains for this SDK version.
module.exports = {
  preset: 'jest-expo',
  setupFiles: ['<rootDir>/jest.setup.js'],
  testMatch: ['<rootDir>/__tests__/**/*.test.ts'],
};
