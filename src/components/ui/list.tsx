import {
  Children,
  createContext,
  isValidElement,
  type PropsWithChildren,
  type ReactNode,
  use,
} from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Size, Space } from '@/constants/theme';
import { useShadows, useTheme } from '@/hooks/use-theme';

import { Icon } from './icon';
import { Skeleton } from './skeleton';

const IsFirstRowContext = createContext(true);

/** Groups rows on one surface. Rows after the first draw the separator above themselves. */
export function List({ children }: PropsWithChildren) {
  const theme = useTheme();
  const shadows = useShadows();

  return (
    <View style={[styles.list, { backgroundColor: theme.surface, boxShadow: shadows.card }]}>
      {Children.toArray(children).map((row, index) => (
        <IsFirstRowContext key={isValidElement(row) ? row.key : index} value={index === 0}>
          {row}
        </IsFirstRowContext>
      ))}
    </View>
  );
}

export type ListRowProps = {
  title: ReactNode;
  subtitle?: string;
  /** Small text above the title, for rows that name a value. */
  overline?: string;
  /** A `Logo` or a `CategoryDot`. */
  leading?: ReactNode;
  value?: string;
  /** A `Switch`, a `Skeleton` or other content at the end of the row. */
  trailing?: ReactNode;
  accessory?: 'chevron' | 'check';
  tone?: 'default' | 'danger';
  /** A row without it is static. */
  onPress?: () => void;
  /** Marks the row as one choice of a list, for screen readers. */
  selected?: boolean;
};

export function ListRow({
  title,
  subtitle,
  overline,
  leading,
  value,
  trailing,
  accessory,
  tone = 'default',
  onPress,
  selected,
}: ListRowProps) {
  const theme = useTheme();
  const isFirst = use(IsFirstRowContext);

  const content = (
    <>
      {leading}
      <View style={styles.body}>
        {!isFirst && <View style={[styles.separator, { backgroundColor: theme.border }]} />}
        <View style={styles.texts}>
          {overline && (
            <ThemedText variant="footnote" themeColor="textMuted">
              {overline}
            </ThemedText>
          )}
          {typeof title === 'string' ? (
            <ThemedText variant="rowTitle" themeColor={tone === 'danger' ? 'danger' : 'text'}>
              {title}
            </ThemedText>
          ) : (
            title
          )}
          {subtitle && (
            <ThemedText variant="footnote" themeColor="textMuted">
              {subtitle}
            </ThemedText>
          )}
        </View>
        {value && (
          <ThemedText variant="callout" themeColor="textMuted" style={styles.value}>
            {value}
          </ThemedText>
        )}
        {trailing}
        {accessory === 'chevron' && <Icon name="chevron" size={18} themeColor="textMuted" />}
        {accessory === 'check' && <Icon name="check" themeColor="accent" />}
      </View>
    </>
  );

  if (!onPress) {
    return <View style={styles.row}>{content}</View>;
  }

  return (
    <Pressable
      role={selected === undefined ? 'button' : 'radio'}
      aria-checked={selected}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: theme.surface2 }]}>
      {content}
    </Pressable>
  );
}

type Percent = `${number}%`;

export type ListRowSkeletonProps = { titleWidth: Percent; subtitleWidth: Percent };

/** Stands in for a row with a logo while the list loads. */
export function ListRowSkeleton({ titleWidth, subtitleWidth }: ListRowSkeletonProps) {
  return (
    <ListRow
      leading={<Skeleton width={Size.logo} height={Size.logo} />}
      title={
        <View style={styles.skeleton}>
          <Skeleton width={titleWidth} height={12} />
          <Skeleton width={subtitleWidth} height={10} />
        </View>
      }
    />
  );
}

export type CategoryDotProps = { color: string };

/** Decorative: the category name stands next to it. */
export function CategoryDot({ color }: CategoryDotProps) {
  return (
    <View aria-hidden style={styles.dotBox}>
      <View style={[styles.dot, { backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  list: { borderRadius: Radius.md, overflow: 'hidden' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space[3],
    minHeight: Size.row,
    paddingHorizontal: Space[4],
  },
  body: {
    flex: 1,
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space[3],
    paddingVertical: 10,
  },
  // Starts under the title, after the logo or dot, and runs to the edge of the list.
  separator: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: -Space[4],
    height: StyleSheet.hairlineWidth,
  },
  texts: { flex: 1, gap: 1 },
  value: { flexShrink: 1, textAlign: 'right', fontVariant: ['tabular-nums'] },
  skeleton: { minHeight: Size.logo, justifyContent: 'center', gap: Space[2] },
  dotBox: { width: 24, alignItems: 'center' },
  dot: { width: 12, height: 12, borderRadius: Radius.full },
});
