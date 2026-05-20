import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { getTeacher, updateTeacher } from '../../../api/teachers';
import { useSnackbar } from '../../../context/SnackbarContext';
import { TopBar } from '../../../components/TopBar';
import { FormInput } from '../../../components/FormInput';
import { AppButton } from '../../../components/AppButton';
import { Avatar } from '../../../components/Avatar';
import { LoadingOverlay } from '../../../components/LoadingOverlay';
import { colors, spacing } from '../../../theme';
import type { AdminStackParamList } from '../../../navigation/AdminStack';

type Nav = NativeStackNavigationProp<AdminStackParamList, 'TeacherEdit'>;
type Route = RouteProp<AdminStackParamList, 'TeacherEdit'>;

const schema = yup.object({
  name:     yup.string().min(3, 'Mínimo de 3 caracteres').required('Campo obrigatório'),
  email:    yup.string().email('E-mail inválido').required('Campo obrigatório'),
  password: yup.string().test('min', 'Mínimo de 6 caracteres', (v) => !v || v.length >= 6),
  subject:  yup.string(),
});

export function TeacherEditScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { id } = route.params;
  const { showSnack } = useSnackbar();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const { control, handleSubmit, watch, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { name: '', email: '', password: '', subject: '' },
  });
  const watchedName = watch('name');

  useEffect(() => {
    (async () => {
      try {
        const { data } = await getTeacher(id);
        reset({ name: data.name, email: data.email, password: '', subject: data.subject ?? '' });
      } catch {
        showSnack('Erro ao carregar dados.');
        navigation.goBack();
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const onSubmit = async (values: { name: string; email: string; password?: string; subject?: string }) => {
    setSaving(true);
    try {
      const payload = { ...values };
      if (!payload.password) delete payload.password;
      await updateTeacher(id, payload);
      navigation.goBack();
      showSnack('Alterações salvas');
    } catch {
      showSnack('Erro ao salvar. Tente novamente.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <TopBar title="Editar professor" onBack={navigation.goBack} />
      <LoadingOverlay label="Carregando dados..." />
    </View>
  );

  const SaveBtn = (
    <AppButton title="Salvar" onPress={handleSubmit(onSubmit)} loading={saving}
      style={{ paddingVertical: 8, paddingHorizontal: 16, marginRight: 8 }} />
  );

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <TopBar title="Editar professor" onBack={navigation.goBack} right={SaveBtn} />
        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
          <View style={styles.avatarPreview}>
            <Avatar name={watchedName || 'P'} size={64} />
          </View>

          <Controller control={control} name="name" render={({ field }) => (
            <FormInput label="Nome completo" value={field.value} onChangeText={field.onChange}
              placeholder="Ex: Maria Silva" error={errors.name?.message} />
          )} />
          <Controller control={control} name="email" render={({ field }) => (
            <FormInput label="E-mail" value={field.value} onChangeText={field.onChange}
              keyboardType="email-address" placeholder="exemplo@escola.edu.br" error={errors.email?.message} />
          )} />
          <Controller control={control} name="password" render={({ field }) => (
            <FormInput label="Senha" value={field.value ?? ''} onChangeText={field.onChange}
              secureTextEntry placeholder="Deixe em branco para manter"
              help="Se deixado em branco, a senha atual não será alterada."
              error={errors.password?.message} optional />
          )} />
          <Controller control={control} name="subject" render={({ field }) => (
            <FormInput label="Matéria" value={field.value ?? ''} onChangeText={field.onChange}
              placeholder="Ex: Matemática" optional />
          )} />

          <View style={styles.actions}>
            <AppButton title="Cancelar" onPress={navigation.goBack} variant="outline" style={{ flex: 1 }} disabled={saving} />
            <AppButton title="Salvar" onPress={handleSubmit(onSubmit)} loading={saving} style={{ flex: 1 }} />
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  form: { padding: spacing.md, gap: spacing.md, paddingBottom: 60 },
  avatarPreview: { alignItems: 'center', paddingVertical: 8 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 8 },
});
