import { renderHook } from '@testing-library/react-native';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useTheme } from '@/hooks/use-theme';

jest.mock('@/hooks/use-color-scheme', () => ({ useColorScheme: jest.fn() }));

const mockedUseColorScheme = jest.mocked(useColorScheme);

describe('useTheme', () => {
  it.each([
    ['dark', Colors.dark],
    ['light', Colors.light],
    [null, Colors.light],
  ] as const)('returns the %s palette', async (scheme, palette) => {
    mockedUseColorScheme.mockReturnValue(scheme);

    const { result } = await renderHook(() => useTheme());

    expect(result.current).toBe(palette);
  });
});
