import { ScrollView, StyleSheet, Text, Pressable } from 'react-native';
import { theme } from '../theme';
import type { SoundCategory } from '../data/sounds';

export type CategoryOption = 'All' | SoundCategory;

interface Props {
  options: readonly CategoryOption[];
  selected: CategoryOption;
  onSelect: (option: CategoryOption) => void;
}

export function CategoryFilter({ options, selected, onSelect }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.row}
    >
      {options.map((option) => {
        const isActive = option === selected;
        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            onPress={() => onSelect(option)}
            style={[styles.chip, isActive && styles.chipActive]}
          >
            <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
              {option}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
    flexShrink: 0,
  },
  row: {
    alignItems: 'center',
    gap: theme.spacing(2),
    paddingHorizontal: theme.spacing(5),
    paddingVertical: theme.spacing(3),
  },
  chip: {
    height: 36,
    justifyContent: 'center',
    paddingHorizontal: theme.spacing(4),
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surfaceAlt,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  chipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  chipText: {
    color: theme.colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
  },
  chipTextActive: {
    color: theme.colors.background,
  },
});
