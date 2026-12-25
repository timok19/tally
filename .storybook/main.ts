import { defineMain } from '@storybook/react-native-web-vite/node';
import type { Alias, AliasOptions } from 'vite';

function toAliasList(alias: AliasOptions = []): readonly Alias[] {
  return Array.isArray(alias)
    ? alias
    : Object.entries(alias).map(([find, replacement]) => ({ find, replacement }));
}

export default defineMain({
  stories: ['../src/**/*.stories.tsx'],
  addons: ['@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-native-web-vite',
    options: {
      pluginReactOptions: {
        babel: { plugins: ['react-native-worklets/plugin'] },
      },
    },
  },
  core: { disableTelemetry: true },
  viteFinal: (config) => ({
    ...config,
    resolve: {
      ...config.resolve,
      tsconfigPaths: true,
      alias: [
        ...toAliasList(config.resolve?.alias),
        // react-native-svg imports the native registry, which does not resolve outside Metro.
        {
          find: '@react-native/assets-registry/registry',
          replacement: 'react-native-web/dist/modules/AssetRegistry',
        },
      ],
    },
  }),
});
