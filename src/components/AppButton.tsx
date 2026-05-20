import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { colors, radius, fontSize } from '../theme';

type Variant = 'primary' | 'tonal' | 'outline' | 'ghost' | 'danger';

interface AppButtonProps {
  title: string;
  onPress: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  block?: boolean;
}

export function AppButton({
  title, onPress, variant = 'primary', loading, disabled, style, block,
}: AppButtonProps) {
  const bg: Record<Variant, string> = {
    primary: colors.primary,
    tonal:   colors.primarySoft,
    outline: 'transparent',
    ghost:   'transparent',
    danger:  colors.danger,
  };
  const fg: Record<Variant, string> = {
    primary: colors.onPrimary,
    tonal:   colors.primary,
    outline: colors.text,
    ghost:   colors.primary,
    danger:  '#fff',
  };
  const border: Record<Variant, string | undefined> = {
    primary: undefined,
    tonal:   undefined,
    outline: colors.borderStrong,
    ghost:   undefined,
    danger:  undefined,
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bg[variant] },
        border[variant] && { borderWidth: 1, borderColor: border[variant] },
        block && { alignSelf: 'stretch' },
        (disabled || loading) && { opacity: 0.5 },
        pressed && { transform: [{ scale: 0.98 }] },
        style,
      ]}
    >
      {loading
        ? <ActivityIndicator size="small" color={fg[variant]} />
        : <Text style={[styles.label, { color: fg[variant] }]}>{title}</Text>
      }
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: radius.full,
  },
  label: {
    fontSize: fontSize.md,
    fontFamily: 'PlusJakartaSans_700Bold',
  },
});
