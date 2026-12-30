import { fireEvent, render, screen } from '@testing-library/react-native';

import { DateField, type DateFieldProps } from '@/components/ui/date-field';
import { NativeDatePicker } from '@/components/ui/native-date-picker';

jest.mock('@/components/ui/native-date-picker', () => ({ NativeDatePicker: jest.fn(() => null) }));

const now = new Date(2027, 0, 31, 9);
const mockedPicker = jest.mocked(NativeDatePicker);

async function openField(props: Partial<DateFieldProps>) {
  const onChange = jest.fn();
  const field = (extra: Partial<DateFieldProps> = {}) => (
    <DateField
      label="Next payment"
      placeholder="Choose a date"
      value={null}
      onChange={onChange}
      confirmLabel="OK"
      cancelLabel="Cancel"
      {...props}
      {...extra}
    />
  );
  const { rerender } = await render(field());

  return {
    onChange,
    rerender: (extra: Partial<DateFieldProps>) => rerender(field(extra)),
    press: () => fireEvent.press(screen.getByRole('button')),
  };
}

// jest-expo runs these as iOS, where opening an empty field selects a date.
describe('DateField', () => {
  beforeEach(() => {
    jest.useFakeTimers({ now });
    mockedPicker.mockClear();
  });
  afterEach(() => {
    jest.useRealTimers();
  });

  const earlier = new Date(2020, 0, 1);
  const later = new Date(2099, 0, 1);

  it.each([
    ['today without limits', {}, now],
    ['the initial value', { initialValue: later }, later],
    ['the minimum when today is before it', { minimumDate: later }, later],
    ['the maximum when today is after it', { maximumDate: earlier }, earlier],
    ['the minimum when the initial value is before it', { initialValue: earlier, minimumDate: now }, now],
  ])('selects %s when an empty field opens', async (_name, props, expected) => {
    const { onChange, press } = await openField(props);

    await press();

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(expected);
    expect(mockedPicker.mock.lastCall?.[0].value).toEqual(expected);
  });

  it('respects a minimum that moved after the field was mounted', async () => {
    const { onChange, press, rerender } = await openField({ minimumDate: now });
    const moved = new Date(now.getTime() + 60_000);

    await rerender({ minimumDate: moved });
    await press();

    expect(onChange).toHaveBeenCalledWith(moved);
  });

  it('keeps a filled value when it opens', async () => {
    const { onChange, press } = await openField({ value: earlier, valueText: '1 Jan 2020' });

    await press();

    expect(onChange).not.toHaveBeenCalled();
    expect(mockedPicker.mock.lastCall?.[0].value).toBe(earlier);
  });
});
