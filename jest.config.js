const shared = {
  preset: 'jest-expo',
  moduleNameMapper: {
    '\\.css$': '<rootDir>/__tests__/support/style-stub.js',
    '^react-native-reanimated/mock$': '<rootDir>/__tests__/support/reanimated-mock.js',
    '^@/assets/(.*)$': '<rootDir>/assets/$1',
    '^@/(.*)$': '<rootDir>/src/$1',
  },
};

module.exports = {
  projects: [
    { ...shared, displayName: 'unit', testMatch: ['<rootDir>/__tests__/unit/**/*.test.ts?(x)'] },
    {
      ...shared,
      displayName: 'integration',
      testMatch: ['<rootDir>/__tests__/integration/**/*.test.ts?(x)'],
    },
  ],
};
