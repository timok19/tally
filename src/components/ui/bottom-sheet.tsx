import { BottomSheet as NativeBottomSheet, RNHostView } from '@expo/ui';
import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Space } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const MAX_HEIGHT = 0.82;
// iOS draws the grip over the content; Android and web give it a row of its own.
const TOP_PADDING = process.env.EXPO_OS === 'ios' ? Space[4] : 0;

export type BottomSheetProps = PropsWithChildren<{
  visible: boolean;
  title: string;
  /** Called after a swipe down, a tap outside or the Android back button. */
  onClose: () => void;
}>;

/** The system sheet, as high as its content. Longer content scrolls. */
export function BottomSheet({ visible, title, onClose, children }: BottomSheetProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();

  return (
    <NativeBottomSheet
      isPresented={visible}
      onDismiss={onClose}
      containerColor={theme.bg}
      scrimColor={theme.overlay}
      contentPadding={{ top: TOP_PADDING, bottom: 0, left: 0, right: 0 }}>
      <RNHostView matchContents={{ vertical: true }}>
        <View style={{ maxHeight: height * MAX_HEIGHT }}>
          <ScrollView
            style={styles.scroll}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              styles.content,
              { paddingBottom: Math.max(insets.bottom, Space[4]) },
            ]}>
            <ThemedText role="heading" variant="title3">
              {title}
            </ThemedText>
            {children}
          </ScrollView>
        </View>
      </RNHostView>
    </NativeBottomSheet>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 0 },
  content: { gap: Space[3], paddingTop: Space[2], paddingHorizontal: Space[4] },
});
