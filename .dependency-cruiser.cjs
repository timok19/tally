module.exports = {
  forbidden: [
    {
      name: 'no-circular',
      comment: 'Circular imports make module load order fragile.',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
    {
      name: 'routes-are-entry-points',
      comment: 'Only Expo Router loads files in src/app; nothing else may import a route.',
      severity: 'error',
      from: { pathNot: '^src/app/' },
      to: { path: '^src/app/' },
    },
    {
      name: 'hooks-and-constants-stay-below-ui',
      comment: 'Hooks and constants are lower layers and must not depend on components or routes.',
      severity: 'error',
      from: { path: '^src/(hooks|constants)/' },
      to: { path: '^src/(components|app)/' },
    },
    {
      name: 'no-tests-in-app-code',
      comment: 'App code must not import test code.',
      severity: 'error',
      from: { path: '^src/' },
      to: { path: '^__tests__/' },
    },
    {
      name: 'no-dev-dependencies-in-app-code',
      comment: 'devDependencies are not installed in release builds.',
      severity: 'error',
      from: { path: '^src/' },
      to: { dependencyTypes: ['npm-dev'], dependencyTypesNot: ['type-only'] },
    },
    {
      name: 'no-unresolvable',
      comment: 'Every import must resolve to a file or package.',
      severity: 'error',
      from: {},
      to: { couldNotResolve: true },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.json' },
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'react-native', 'default', 'types'],
      extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
    },
  },
};
