import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { createPost } from '../../api/posts';
import { useAuth } from '../../context/AuthContext';
import { useSnackbar } from '../../context/SnackbarContext';
import { TopBar } from '../../components/TopBar';
import { FormInput } from '../../components/FormInput';
import { AppButton } from '../../components/AppButton';
import { SubjectPicker } from '../../components/SubjectPicker';
import { colors, spacing } from '../../theme';
import { SubjectKey } from '../../types';
import type { PostsStackParamList } from '../../navigation/PostsStack';

type Nav = NativeStackNavigationProp<PostsStackParamList, 'PostCreate'>;

const schema = yup.object({
  title:   yup.string().min(3, 'Mínimo de 3 caracteres').required('Campo obrigatório'),
  author:  yup.string().required('Campo obrigatório'),
  content: yup.string().min(20, 'Mínimo de 20 caracteres').required('Campo obrigatório'),
});

export function PostCreateScreen() {
  const navigation = useNavigation<Nav>();
  const { state } = useAuth();
  const { showSnack } = useSnackbar();
  const [subject, setSubject] = useState<SubjectKey>('matematica');
  const [saving, setSaving] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: '',
      author: state.user ? `Prof. ${state.user.name}` : '',
      content: '',
    },
  });

  const onSubmit = async (values: { title: string; author: string; content: string }) => {
    setSaving(true);
    try {
      await createPost({ ...values, subject });
      navigation.goBack();
      showSnack('Post publicado! 🎉');
    } catch {
      showSnack('Erro ao publicar. Tente novamente.');
    } finally {
      setSaving(false);
    }
  };

  const SaveBtn = (
    <AppButton
      title="Publicar"
      onPress={handleSubmit(onSubmit)}
      loading={saving}
      style={styles.headerSaveBtn}
    />
  );

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.screen}>
        <TopBar title="Novo post" onBack={navigation.goBack} right={SaveBtn} />

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.form}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <SubjectPicker value={subject} onChange={setSubject} />

          <Controller
            control={control}
            name="title"
            render={({ field }) => (
              <FormInput
                label="Título"
                value={field.value}
                onChangeText={field.onChange}
                placeholder="Um título claro e direto"
                error={errors.title?.message}
                help={!errors.title && field.value ? `${field.value.length} caracteres` : undefined}
              />
            )}
          />

          <Controller
            control={control}
            name="author"
            render={({ field }) => (
              <FormInput
                label="Autor"
                value={field.value}
                onChangeText={field.onChange}
                placeholder="Seu nome"
                error={errors.author?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="content"
            render={({ field }) => (
              <FormInput
                label="Conteúdo"
                value={field.value}
                onChangeText={field.onChange}
                placeholder="Escreva seu post aqui..."
                error={errors.content?.message}
                help={!errors.content && field.value ? `${field.value.split(/\s+/).filter(Boolean).length} palavras` : 'Mínimo de 20 caracteres'}
                multiline
              />
            )}
          />

          <View style={styles.actions}>
            <AppButton title="Cancelar" onPress={navigation.goBack} variant="outline" style={{ flex: 1 }} disabled={saving} />
            <AppButton title="Publicar post" onPress={handleSubmit(onSubmit)} loading={saving} style={{ flex: 1 }} />
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  form: { padding: spacing.md, gap: spacing.md, paddingBottom: 60 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 8 },
  headerSaveBtn: { paddingVertical: 8, paddingHorizontal: 16, fontSize: 14, marginRight: 8 },
});
