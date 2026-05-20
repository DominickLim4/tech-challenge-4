import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppButton } from './AppButton';
import { colors } from '../theme';

interface ErrorStateProps {
  title?: string;
  sub?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Algo deu errado',
  sub = 'Verifique sua conexão e tente novamente.',
  onRetry,
}: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconBox}>
        <Ionicons name="wifi-outline" size={32} color={colors.danger} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.sub}>{sub}</Text>
      {onRetry && (
        <AppButton title="Tentar novamente" onPress={onRetry} variant="tonal" />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: 40, paddingHorizontal: 32, gap: 8 },
  iconBox: {
    width: 72, height: 72, borderRadius: 22,
    backgroundColor: colors.dangerSoft,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 8,
  },
  title: { fontSize: 17, fontFamily: 'PlusJakartaSans_700Bold', color: colors.text, textAlign: 'center' },
  sub: {
    fontSize: 14, color: colors.textMuted, textAlign: 'center',
    lineHeight: 21, marginBottom: 6, fontFamily: 'PlusJakartaSans_400Regular',
  },
});
