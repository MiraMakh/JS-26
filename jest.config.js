import { createDefaultPreset } from 'ts-jest';

const tsJestTransformCfg = createDefaultPreset({
  tsconfig: {
    module: 'CommonJS',
    moduleResolution: 'node',
    verbatimModuleSyntax: false,
  },
}).transform;

export default {
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testPathIgnorePatterns: ['/node_modules/', '<rootDir>/dist/'],
  modulePathIgnorePatterns: ['<rootDir>/dist/'],
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.(ts|js)$': '$1',
  },
  transform: {
    ...tsJestTransformCfg,
  },
  // Required so Jest transforms ESM-only packages like chalk v6
  transformIgnorePatterns: [
    'node_modules/(?!(chalk)/)',
  ],
  coverageProvider: 'v8',
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.test.ts',
    '!src/**/*.spec.ts',
    '!src/**/*.d.ts',
  ],
};