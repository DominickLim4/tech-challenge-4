import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from './Avatar';
import { colors } from '../theme';

interface PersonRowProps {
  name: string;
  email: string;
  extra?: string;
  onEdit: () => void;
  onDelete: () => void;
  isLast?: boolean;
}

export function PersonRow({ name, email, extra, onEdit, onDelete, isLast }: PersonRowProps) {
  return (
    <View style={[styles.row, !isLast && styles.border]}>
      <Avatar name={name} size={40} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{name}</Text>
        <Text style={styles.email} numberOfLines={1}>{email}</Text>
      </View>
      {extra && (
        <View style={styles.tag}>
          <Text style={styles.tagText}>{extra}</Text>
        </View>
      )}
      <Pressable style={styles.iconBtn} onPress={onEdit} accessibilityLabel="Editar">
        <Ionicons name="create-outline" size={20} color={colors.textMuted} />
      </Pressable>
      <Pressable
        style={({ pressed }) => [styles.iconBtn, pressed && styles.dangerPressed]}
        onPress={onDelete}
        accessibilityLabel="Excluir"
      >
        <Ionicons name="trash-outline" size={20} color={colors.textMuted} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    paddingHorizontal: 16,
  },
  border: { borderBottomWidth: 1, borderBottomColor: colors.border },
  info: { flex: 1, minWidth: 0 },
  name: {
    fontSize: 15,
    fontFamily: 'PlusJakartaSans_600SemiBold',
    color: colors.text,
    marginBottom: 2,
  },
  email: { fontSize: 13, color: colors.textMuted, fontFamily: 'PlusJakartaSans_400Regular' },
  tag: {
    backgroundColor: colors.surface2,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  tagText: { fontSize: 10, fontFamily: 'PlusJakartaSans_700Bold', color: colors.textMuted },
  iconBtn: {
    width: 36, height: 36,
    alignItems: 'center', justifyContent: 'center',
    borderRadius: 999,
  },
  dangerPressed: { backgroundColor: colors.dangerSoft },
});
