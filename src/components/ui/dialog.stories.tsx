import { useState } from 'react';

import preview from '#storybook/preview';

import { Button } from './button';
import { DateField } from './date-field';
import { Dialog, type DialogProps } from './dialog';
import { TextField } from './text-field';

const noop = () => {};

function StatefulDialog(props: DialogProps) {
  const [visible, setVisible] = useState(props.visible);
  const close = () => setVisible(false);

  return (
    <>
      <Button label="Open" onPress={() => setVisible(true)} />
      <Dialog {...props} visible={visible} onConfirm={close} onClose={close} />
    </>
  );
}

function DeleteAccountDialog() {
  const [text, setText] = useState('');

  return (
    <StatefulDialog
      visible
      destructive
      title="Delete account?"
      text="We’ll delete your account and all data. This can’t be undone. Type DELETE to confirm."
      confirmLabel="Delete account"
      confirmDisabled={text !== 'DELETE'}
      onConfirm={noop}
      cancelLabel="Cancel"
      onClose={noop}>
      <TextField
        filled
        label="Type DELETE"
        placeholder="DELETE"
        autoCapitalize="characters"
        value={text}
        onChangeText={setText}
      />
    </StatefulDialog>
  );
}

function CancelledSinceDialog() {
  const [date, setDate] = useState(new Date(2026, 11, 10));

  return (
    <StatefulDialog
      visible
      title="Cancelled since when?"
      confirmLabel="Mark as cancelled"
      onConfirm={noop}
      cancelLabel="Back"
      onClose={noop}>
      <DateField
        filled
        label="Cancellation date"
        placeholder="Choose a date"
        value={date}
        valueText={date.toLocaleDateString('en-US', { dateStyle: 'medium' })}
        onChange={setDate}
        confirmLabel="OK"
        cancelLabel="Cancel"
      />
    </StatefulDialog>
  );
}

const meta = preview.meta({
  title: 'Navigation and feedback/Dialog',
  component: Dialog,
  render: (args) => <StatefulDialog {...args} />,
  args: {
    visible: true,
    title: 'Log out?',
    text: 'Reminders on this phone will stop until you log in again.',
    confirmLabel: 'Log out',
    onConfirm: noop,
    cancelLabel: 'Stay logged in',
    onClose: noop,
  },
});

export const Confirmation = meta.story();
export const Destructive = meta.story({
  args: {
    destructive: true,
    title: 'Delete permanently?',
    text: 'The subscription and its history will be deleted. If you just don’t want to pay for it, mark it as cancelled.',
    confirmLabel: 'Delete',
    cancelLabel: 'Keep',
  },
});
export const WithTextField = meta.story({ render: () => <DeleteAccountDialog /> });
export const WithDate = meta.story({ render: () => <CancelledSinceDialog /> });
export const LongCzech = meta.story({
  args: {
    destructive: true,
    title: 'Opravdu chcete zahodit všechny neuložené změny?',
    text: 'Údaje, které jste u předplatného vyplnili a ještě neuložili, se ztratí a nepůjde je obnovit.',
    confirmLabel: 'Zahodit neuložené změny',
    cancelLabel: 'Pokračovat v úpravách',
  },
});
