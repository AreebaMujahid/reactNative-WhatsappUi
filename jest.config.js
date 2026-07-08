module.exports = {
  preset: 'react-native',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.svg$': '<rootDir>/__mocks__/svgMock.js',
    'react-native-vector-icons/(.*)': '<rootDir>/__mocks__/vectorIconMock.js',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation|@reduxjs|redux-persist|@tanstack|react-native-svg)/)',
  ],
};
