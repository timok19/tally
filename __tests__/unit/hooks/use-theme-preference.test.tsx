import { act, renderHook } from '@testing-library/react-native';
import type { PropsWithChildren } from 'react';
import { Appearance } from 'react-native';

import { useColorScheme } from '@/hooks/use-color-scheme';
import {
  type ThemePreference,
  ThemePreferenceProvider,
  useResolvedColorScheme,
  useThemePreference,
} from '@/hooks/use-theme-preference';

jest.mock('@/hooks/use-color-scheme', () => ({ useColorScheme: jest.fn() }));

const mockedUseColorScheme = jest.mocked(useColorScheme);

function renderPreference(initialPreference?: ThemePreference) {
  const wrapper = ({ children }: PropsWithChildren) => (
    <ThemePreferenceProvider initialPreference={initialPreference}>{children}</ThemePreferenceProvider>
  );

  return renderHook(() => ({ ...useThemePreference(), scheme: useResolvedColorScheme() }), { wrapper });
}

describe('theme preference', () => {
  let setColorScheme: jest.SpyInstance;

  beforeEach(() => {
    setColorScheme = jest.spyOn(Appearance, 'setColorScheme').mockImplementation(() => {});
  });
  afterEach(() => {
    setColorScheme.mockRestore();
  });

  it.each(['light', 'dark'] as const)('follows the %s system scheme by default', async (scheme) => {
    mockedUseColorScheme.mockReturnValue(scheme);

    const { result } = await renderPreference();

    expect(result.current.preference).toBe('system');
    expect(result.current.scheme).toBe(scheme);
    expect(setColorScheme).toHaveBeenLastCalledWith('unspecified');
  });

  it('prefers the choice of the user and returns to the system scheme', async () => {
    mockedUseColorScheme.mockReturnValue('light');
    const { result } = await renderPreference();

    await act(async () => result.current.setPreference('dark'));
    expect(result.current.scheme).toBe('dark');
    expect(setColorScheme).toHaveBeenLastCalledWith('dark');

    await act(async () => result.current.setPreference('system'));
    expect(result.current.scheme).toBe('light');
    expect(setColorScheme).toHaveBeenLastCalledWith('unspecified');
  });
});
