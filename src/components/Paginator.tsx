import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';

interface PaginatorProps {
  page: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
}

export function Paginator({ page, totalPages, onPrev, onNext }: PaginatorProps) {
  if (totalPages <= 1) return null;
  return (
    <View style={styles.row}>
      <Pressable
        style={[styles.btn, page <= 1 && styles.disabled]}
        onPress={onPrev}
        disabled={page <= 1}
        accessibilityLabel="Página anterior"
      >
        <Ionicons name="chevron-back" size={18} color={page <= 1 ? colors.textFaint : colors.text} />
      </Pressable>

      <View style={styles.pageTag}>
        <Text style={styles.pageText}>{page} / {totalPages}</Text>
      </View>

      <Pressable
        style={[styles.btn, page >= totalPages && styles.disabled]}
        onPress={onNext}
        disabled={page >= totalPages}
        accessibilityLabel="Próxima página"
      >
        <Ionicons name="chevron-forward" size={18} color={page >= totalPages ? colors.textFaint : colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    padding: spacing.md,
  },
  btn: {
    width: 36, height: 36,
    alignItems: 'center', justifyContent: 'center',
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
  },
  disabled: { opacity: 0.4 },
  pageTag: {
    height: 36,
    paddingHorizontal: 14,
    alignItems: 'center', justifyContent: 'center',
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
  },
  pageText: {
    fontSize: 14,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: colors.primary,
  },
});
