import { useState } from 'react';

import type { FieldBaseProps } from './field';
import { NativeDatePicker } from './native-date-picker';
import { SelectField } from './select-field';

export type DateFieldProps = FieldBaseProps & {
  value: Date | null;
  /** `value` formatted for the user's language. */
  valueText?: string;
  placeholder: string;
  onChange: (value: Date) => void;
  /**
   * Where the picker starts while the field is empty, moved into the allowed range.
   * Opening an empty field selects it on iOS.
   */
  initialValue?: Date;
  minimumDate?: Date;
  maximumDate?: Date;
  /** Buttons of the Android dialog. */
  confirmLabel: string;
  cancelLabel: string;
  disabled?: boolean;
};

function clampDate(date: Date, minimum?: Date, maximum?: Date) {
  if (minimum && date < minimum) {
    return minimum;
  }
  return maximum && date > maximum ? maximum : date;
}

type PickerFieldProps = DateFieldProps & { mode: 'date' | 'time' };

function PickerField({
  mode,
  value,
  valueText,
  placeholder,
  onChange,
  initialValue,
  minimumDate,
  maximumDate,
  confirmLabel,
  cancelLabel,
  disabled,
  ...fieldProps
}: PickerFieldProps) {
  const [open, setOpen] = useState(false);
  const [startValue, setStartValue] = useState(() => new Date());

  function toggle() {
    if (!open && !value) {
      // Limited on opening, because limits such as `new Date()` move with every render.
      const start = clampDate(initialValue ?? new Date(), minimumDate, maximumDate);
      setStartValue(start);

      // The iOS picker reports changes only, so its preselected day could not be confirmed.
      if (process.env.EXPO_OS === 'ios') {
        onChange(start);
      }
    }
    setOpen(!open);
  }

  return (
    <>
      <SelectField
        {...fieldProps}
        value={value ? valueText : undefined}
        placeholder={placeholder}
        expanded={open}
        disabled={disabled}
        onPress={toggle}
      />
      {open && (
        <NativeDatePicker
          label={fieldProps.label}
          mode={mode}
          value={value ?? startValue}
          onChange={onChange}
          onClose={() => setOpen(false)}
          minimumDate={minimumDate}
          maximumDate={maximumDate}
          confirmLabel={confirmLabel}
          cancelLabel={cancelLabel}
        />
      )}
    </>
  );
}

export function DateField(props: DateFieldProps) {
  return <PickerField {...props} mode="date" />;
}

export type TimeFieldProps = Omit<DateFieldProps, 'minimumDate' | 'maximumDate'>;

export function TimeField(props: TimeFieldProps) {
  return <PickerField {...props} mode="time" />;
}
