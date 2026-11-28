// import { createDefaultPreset } from 'ts-jest';

// //{ useESM: true }, რათა ts-jest-მა იმუშაოს ES მოდულების რეჟიმში
// const tsJestTransformCfg = createDefaultPreset({
//   useESM: true,
// }).transform;

// //გამოყენებულია export default (module.exports-ის ნაცვლად) ESM მხარდაჭერისთვის
// export default {
//   // გარემო, რომელშიც ტესტები ეშვება (Node.js ბექენდისთვის)
//   testEnvironment: 'node',

//   // ეუბნება Jest-ს, რომ .ts ფაილები აღიქვას როგორც ES მოდულები
//   extensionsToTreatAsEsm: ['.ts'],

//   // აშორებს .js ბოლოსართს იქ, სადაც ის ჯერ კიდევ წერია (მაგ. utils.ts-ში)
//   moduleNameMapper: {
//     '^(\\.{1,2}/.*)\\.js$': '$1',
//   },

//   // ტესტების გაშვებამდე .ts ფაილებს გარდაქმნის JS-ად ts-jest-ის საშუალებით
//   transform: {
//     ...tsJestTransformCfg,
//   },
// };

import { createDefaultPreset } from 'ts-jest';

const tsJestTransformCfg = createDefaultPreset({
  useESM: true,
}).transform;

export default {
  testEnvironment: 'node',
  extensionsToTreatAsEsm: ['.ts'],
  roots: ['<rootDir>/src'],
  testPathIgnorePatterns: ['/node_modules/', '<rootDir>/dist/'],
  modulePathIgnorePatterns: ['<rootDir>/dist/'],
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.(ts|js)$": "$1",
  },
  transform: {
    ...tsJestTransformCfg,
  },
  coverageProvider: 'v8',
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.test.ts',
    '!src/**/*.spec.ts',
    '!src/**/*.d.ts',
  ],
};