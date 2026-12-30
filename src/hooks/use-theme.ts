import { Colors, Shadows } from '@/constants/theme';
import { useResolvedColorScheme } from '@/hooks/use-theme-preference';

export function useTheme() {
  return Colors[useResolvedColorScheme()];
}

export function useShadows() {
  return Shadows[useResolvedColorScheme()];
}
