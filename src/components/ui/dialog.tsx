import type { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Modal, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Space } from '@/constants/theme';
import { useShadows, useTheme } from '@/hooks/use-theme';

import { Button } from './button';

export type DialogProps = PropsWithChildren<{
  visible: boolean;
  title: string;
  text?: string;
  confirmLabel: string;
  onConfirm: () => void;
  confirmDisabled?: boolean;
  confirmLoading?: boolean;
  destructive?: boolean;
  cancelLabel: string;
  /** Called by the cancel button and the Android back button. */
  onClose: () => void;
}>;

/** Fields inside use `filled`. A tap outside does nothing, so a decision is not lost by accident. */
export function Dialog({
  visible,
  title,
  text,
  confirmLabel,
  onConfirm,
  confirmDisabled,
  confirmLoading,
  destructive = false,
  cancelLabel,
  onClose,
  children,
}: DialogProps) {
  const theme = useTheme();
  const shadows = useShadows();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior="padding"
        style={[styles.overlay, { backgroundColor: theme.overlay }]}>
        <View
          role="alertdialog"
          aria-modal
          aria-label={title}
          style={[
            styles.dialog,
            { backgroundColor: theme.elevated, boxShadow: shadows.floating },
          ]}>
          <ScrollView
            style={styles.scroll}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.content}>
            <ThemedText role="heading" variant="bodyStrong" style={styles.centered}>
              {title}
            </ThemedText>
            {text && (
              <ThemedText variant="footnote" themeColor="textMuted" style={styles.centered}>
                {text}
              </ThemedText>
            )}
            {children}
            <Button
              variant={destructive ? 'destructive' : 'primary'}
              label={confirmLabel}
              onPress={onConfirm}
              disabled={confirmDisabled}
              loading={confirmLoading}
            />
            <Button variant="ghost" label={cancelLabel} onPress={onClose} />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Space[6] },
  dialog: { width: '100%', maxWidth: 400, maxHeight: '100%', borderRadius: Radius.lg },
  scroll: { flexGrow: 0 },
  content: {
    gap: Space[3],
    paddingTop: Space[5],
    paddingHorizontal: Space[4],
    paddingBottom: Space[3],
  },
  centered: { textAlign: 'center' },
});
