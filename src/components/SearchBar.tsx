import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  debounceMs?: number;
}

export function SearchBar({ value, onChangeText, placeholder = 'Buscar...', debounceMs = 400 }: SearchBarProps) {
  const [local, setLocal] = useState(value);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (local === value) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => onChangeText(local), debounceMs);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [local]);

  // Sync external clear
  useEffect(() => { if (value === '') setLocal(''); }, [value]);

  return (
    <View style={styles.bar}>
      <Ionicons name="search-outline" size={18} color={colors.textFaint} />
      <TextInput
        style={styles.input}
        value={local}
        onChangeText={setLocal}
        placeholder={placeholder}
        placeholderTextColor={colors.textFaint}
        returnKeyType="search"
        autoCorrect={false}
      />
      {local.length > 0 && (
        <Pressable onPress={() => { setLocal(''); onChangeText(''); }}>
          <Ionicons name="close-circle" size={18} color={colors.textFaint} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surface2,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    marginHorizontal: spacing.md,
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    fontFamily: 'PlusJakartaSans_400Regular',
    padding: 0,
  },
});
