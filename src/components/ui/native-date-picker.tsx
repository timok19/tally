import { DateTimePicker } from '@expo/ui/community/datetime-picker';

import { useTheme } from '@/hooks/use-theme';
import { useResolvedColorScheme } from '@/hooks/use-theme-preference';

export type NativeDatePickerProps = {
  label: string;
  mode: 'date' | 'time';
  value: Date;
  onChange: (value: Date) => void;
  onClose: () => void;
  minimumDate?: Date;
  maximumDate?: Date;
  confirmLabel: string;
  cancelLabel: string;
};

/** A calendar or wheel under the field on iOS, a system dialog on Android. */
export function NativeDatePicker({
  mode,
  value,
  onChange,
  onClose,
  minimumDate,
  maximumDate,
  confirmLabel,
  cancelLabel,
}: NativeDatePickerProps) {
  const theme = useTheme();
  const isAndroid = process.env.EXPO_OS === 'android';

  return (
    <DateTimePicker
      mode={mode}
      value={value}
      minimumDate={minimumDate}
      maximumDate={maximumDate}
      display={isAndroid ? 'default' : mode === 'date' ? 'inline' : 'spinner'}
      presentation="dialog"
      positiveButton={{ label: confirmLabel }}
      negativeButton={{ label: cancelLabel }}
      accentColor={theme.accent}
      themeVariant={useResolvedColorScheme()}
      onValueChange={(_event, nextValue) => {
        onChange(nextValue);
        if (isAndroid) {
          onClose();
        }
      }}
      onDismiss={onClose}
    />
  );
}
