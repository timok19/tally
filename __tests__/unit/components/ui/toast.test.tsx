import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { Toast } from '@/components/ui/toast';

jest.mock('react-native-reanimated', () => require('react-native-reanimated/mock'));

const advance = (ms: number) => act(async () => jest.advanceTimersByTime(ms));

describe('Toast', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });
  afterEach(() => {
    jest.useRealTimers();
  });

  it.each([
    ['3 s', undefined, 3000],
    ['5 s with an action', { label: 'Undo', onPress: () => {} }, 5000],
  ])('hides after %s', async (_name, action, duration) => {
    const onHide = jest.fn();
    await render(<Toast text="Deleted" action={action} onHide={onHide} />);

    await advance(duration - 1);
    expect(onHide).not.toHaveBeenCalled();

    await advance(1);
    expect(onHide).toHaveBeenCalledTimes(1);
  });

  it('keeps the time running across renders and calls the latest onHide', async () => {
    const first = jest.fn();
    const latest = jest.fn();
    const { rerender } = await render(<Toast text="Deleted" onHide={first} />);

    await advance(2000);
    await rerender(<Toast text="Deleted" onHide={latest} />);
    await advance(1000);

    expect(first).not.toHaveBeenCalled();
    expect(latest).toHaveBeenCalledTimes(1);
  });

  it('does not call onHide after it is removed', async () => {
    const onHide = jest.fn();
    const { unmount } = await render(<Toast text="Deleted" onHide={onHide} />);

    await unmount();
    await advance(5000);

    expect(onHide).not.toHaveBeenCalled();
  });

  it('runs its action', async () => {
    const onPress = jest.fn();
    await render(<Toast text="Deleted" action={{ label: 'Undo', onPress }} onHide={() => {}} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Undo' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
