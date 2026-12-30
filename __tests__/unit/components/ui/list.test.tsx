import { render } from '@testing-library/react-native';
import { useEffect } from 'react';

import { List } from '@/components/ui/list';

jest.mock('react-native-reanimated', () => require('react-native-reanimated/mock'));

function Row({ name, onUnmount }: { name: string; onUnmount: (name: string) => void }) {
  useEffect(() => () => onUnmount(name), [name, onUnmount]);

  return null;
}

describe('List', () => {
  it('unmounts only the removed row', async () => {
    const onUnmount = jest.fn();
    const list = (names: string[]) => (
      <List>
        {names.map((name) => (
          <Row key={name} name={name} onUnmount={onUnmount} />
        ))}
      </List>
    );
    const { rerender } = await render(list(['Netflix', 'Spotify', 'iCloud']));

    await rerender(list(['Spotify', 'iCloud']));

    expect(onUnmount.mock.calls).toEqual([['Netflix']]);
  });
});
