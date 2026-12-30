import { useState } from 'react';

import preview from '#storybook/preview';

import { Button } from './button';
import { Toast, type ToastProps } from './toast';

const noop = () => {};

function ToastDemo(props: ToastProps) {
  const [shown, setShown] = useState(0);

  return (
    <>
      <Button label="Show again" onPress={() => setShown(Date.now())} />
      {shown >= 0 && <Toast key={shown} {...props} onHide={() => setShown(-1)} />}
    </>
  );
}

const meta = preview.meta({
  title: 'Navigation and feedback/Toast',
  component: Toast,
  args: { text: 'Category saved', onHide: noop },
});

export const Default = meta.story();
export const WithUndo = meta.story({
  args: { text: 'Netflix deleted', action: { label: 'Undo', onPress: noop } },
});
export const LongCzech = meta.story({
  args: {
    text: 'Kategorie byla smazána, její předplatná se přesunula do kategorie Ostatní',
    action: { label: 'Vrátit', onPress: noop },
  },
});
export const HidesAfterTime = meta.story({ render: (args) => <ToastDemo {...args} /> });
