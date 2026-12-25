import { useTheme } from '@/hooks/use-theme';
import { useResolvedColorScheme } from '@/hooks/use-theme-preference';

import type { NativeDatePickerProps } from './native-date-picker';

const pad = (part: number) => String(part).padStart(2, '0');

function toInputValue(date: Date, mode: NativeDatePickerProps['mode']) {
  return mode === 'time'
    ? `${pad(date.getHours())}:${pad(date.getMinutes())}`
    : `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function fromInputValue(text: string, mode: NativeDatePickerProps['mode'], previous: Date) {
  const parts = text.split(/[-:]/).map(Number);
  const next = new Date(previous);

  if (mode === 'time') {
    next.setHours(parts[0], parts[1], 0, 0);
  } else {
    next.setFullYear(parts[0], parts[1] - 1, parts[2]);
  }
  return next;
}

/** The native pickers do not exist in the browser. */
export function NativeDatePicker({
  label,
  mode,
  value,
  onChange,
  minimumDate,
  maximumDate,
}: NativeDatePickerProps) {
  const theme = useTheme();

  return (
    <input
      type={mode}
      aria-label={label}
      value={toInputValue(value, mode)}
      min={minimumDate && toInputValue(minimumDate, mode)}
      max={maximumDate && toInputValue(maximumDate, mode)}
      onChange={(event) => {
        if (event.target.value) {
          onChange(fromInputValue(event.target.value, mode, value));
        }
      }}
      style={{
        font: 'inherit',
        fontSize: 17,
        padding: 12,
        border: 0,
        borderRadius: 10,
        color: theme.text,
        backgroundColor: theme.surface2,
        accentColor: theme.accent,
        colorScheme: useResolvedColorScheme(),
      }}
    />
  );
}
