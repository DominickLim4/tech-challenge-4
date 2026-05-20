import React, { useState } from 'react';
import {
  KeyboardAvoidingView, Platform, Pressable, ScrollView,
  StyleSheet, Text, View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../../context/AuthContext';
import { FormInput } from '../../components/FormInput';
import { AppButton } from '../../components/AppButton';
import { colors, radius, spacing } from '../../theme';
import type { PublicStackParamList } from '../../navigation/PublicStack';

type Nav = NativeStackNavigationProp<PublicStackParamList, 'Login'>;

export function LoginScreen() {
  const { signIn, skipAsGuest } = useAuth();
  const navigation = useNavigation<Nav>();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<'invalid' | 'network' | null>(null);

  const submit = async () => {
    if (!email.trim() || !password) return;
    setError(null);
    setLoading(true);
    try {
      await signIn(email.trim(), password);
      // RootNavigator will redirect to AppTabs automatically
    } catch (e: any) {
      const status = e?.response?.status;
      setError(status === 401 ? 'invalid' : 'network');
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = () => {
    skipAsGuest();
    navigation.navigate('PostList');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.heroOrb1} /><View style={styles.heroOrb2} />
          <View style={styles.logoBox}>
            <Ionicons name="book-outline" size={28} color="#fff" />
          </View>
          <Text style={styles.appName}>BlogApp<Text style={styles.dot}>.</Text></Text>
          <Text style={styles.tagline}>Diário pedagógico da nossa escola</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Text style={styles.heading}>Entrar como professor</Text>
          <Text style={styles.sub}>
            Alunos podem ler posts sem login.{' '}
            <Text style={styles.link} onPress={handleGuest}>Continuar como aluno →</Text>
          </Text>

          <FormInput
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            placeholder="seu.email@escola.edu.br"
            error={error === 'invalid' ? 'E-mail ou senha incorretos' : undefined}
            autoFocus
          />
          <FormInput
            label="Senha"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="••••••••"
            error={error === 'invalid' ? ' ' : undefined}
            onSubmitEditing={submit}
          />

          {error === 'network' && (
            <View style={styles.networkError}>
              <Ionicons name="wifi-outline" size={18} color={colors.danger} />
              <Text style={styles.networkErrorText}>Sem conexão com o servidor. Tente novamente.</Text>
            </View>
          )}

          <AppButton
            title="Entrar"
            onPress={submit}
            loading={loading}
            disabled={!email || !password}
            block
            style={{ marginTop: 8 }}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1 },
  hero: {
    padding: 28,
    paddingTop: 56,
    paddingBottom: 32,
    backgroundColor: colors.primary,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
    position: 'relative',
  },
  heroOrb1: {
    position: 'absolute', right: -40, top: -40,
    width: 160, height: 160, borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  heroOrb2: {
    position: 'absolute', right: 60, bottom: -30,
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  logoBox: {
    width: 56, height: 56, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 20,
  },
  appName: {
    fontSize: 42,
    fontFamily: 'Fredoka_600SemiBold',
    color: '#fff',
    lineHeight: 48,
    marginBottom: 8,
  },
  dot: { color: '#F5D478' },
  tagline: { fontSize: 15, color: 'rgba(255,255,255,0.85)', fontFamily: 'PlusJakartaSans_500Medium' },
  form: {
    flex: 1,
    padding: spacing.lg,
    paddingTop: 32,
    gap: spacing.md,
  },
  heading: {
    fontSize: 24,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: colors.text,
    letterSpacing: -0.4,
  },
  sub: { fontSize: 14, color: colors.textMuted, fontFamily: 'PlusJakartaSans_400Regular', marginTop: -4 },
  link: { color: colors.primary, fontFamily: 'PlusJakartaSans_600SemiBold' },
  networkError: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    padding: 14,
    backgroundColor: colors.dangerSoft,
    borderRadius: radius.sm,
  },
  networkErrorText: { flex: 1, fontSize: 13, color: colors.danger, fontFamily: 'PlusJakartaSans_500Medium' },
});
