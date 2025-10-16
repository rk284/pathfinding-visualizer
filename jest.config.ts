import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest', // Use ts-jest for TypeScript transformation
  testEnvironment: 'jsdom', // For React Testing Library (browser-like)
  roots: ['<rootDir>/src'], // All tests live inside src
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],

  // Where Jest looks for test files
  testMatch: [
    '**/__tests__/**/*.(test|spec).[jt]s?(x)', // All files inside __tests__
    '**/?(*.)+(test|spec).[jt]s?(x)', // Or standalone test files
  ],

  // Handle module aliases (if used in tsconfig.json paths)
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1', // supports imports like "@/components/Grid"
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy', // mock CSS modules
  },

  // Setup scripts (for React Testing Library, etc.)
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],

  // Collect coverage (optional but good for interviews/resume)
  collectCoverage: true,
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/__tests__/**',
    '!src/main.tsx', // exclude entry points
    '!src/index.tsx',
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],

  // Transform (ts-jest handles both .ts & .tsx)
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },

  // Mocks for static assets (images, svgs)
  moduleDirectories: ['node_modules', 'src'],

  // Optional: for clearer console outputs
  verbose: true,
};

export default config;
