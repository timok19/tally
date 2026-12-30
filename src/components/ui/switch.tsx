import { Platform, StyleSheet, Switch as NativeSwitch } from 'react-native';

import { Size } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type SwitchProps = {
  /** Read by screen readers; the visible text sits in the row or card around the switch. */
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
};

/** The system switch, so on Android it keeps its Material shape. */
export function Switch({ label, value, onChange, disabled = false }: SwitchProps) {
  const theme = useTheme();
  // react-native-web colours the thumb of a switched-on control through its own prop.
  const webProps = Platform.OS === 'web' ? { activeThumbColor: theme.switchThumb } : undefined;

  return (
    <NativeSwitch
      {...webProps}
      aria-label={label}
      value={value}
      onValueChange={onChange}
      disabled={disabled}
      thumbColor={theme.switchThumb}
      trackColor={{ false: theme.surface2, true: theme.accent }}
      ios_backgroundColor={theme.surface2}
      style={[Platform.OS === 'web' && styles.web, disabled && styles.disabled]}
    />
  );
}

const styles = StyleSheet.create({
  web: { width: Size.switchWidth, height: Size.switchHeight },
  disabled: { opacity: 0.38 },
});
