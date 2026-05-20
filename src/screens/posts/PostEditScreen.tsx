import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { getPost, updatePost } from '../../api/posts';
import { useSnackbar } from '../../context/SnackbarContext';
import { TopBar } from '../../components/TopBar';
import { FormInput } from '../../components/FormInput';
import { AppButton } from '../../components/AppButton';
import { SubjectPicker } from '../../components/SubjectPicker';
import { LoadingOverlay } from '../../components/LoadingOverlay';
import { colors, spacing } from '../../theme';
import { SubjectKey } from '../../types';
import type { PostsStackParamList } from '../../navigation/PostsStack';

type Nav = NativeStackNavigationProp<PostsStackParamList, 'PostEdit'>;
type Route = RouteProp<PostsStackParamList, 'PostEdit'>;

const schema = yup.object({
  title:   yup.string().min(3, 'Mínimo de 3 caracteres').required('Campo obrigatório'),
  author:  yup.string().required('Campo obrigatório'),
  content: yup.string().min(20, 'Mínimo de 20 caracteres').required('Campo obrigatório'),
});

export function PostEditScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { postId } = route.params;
  const { showSnack } = useSnackbar();

  const [subject, setSubject] = useState<SubjectKey>('matematica');
  const [loadingPost, setLoadingPost] = useState(true);
  const [saving, setSaving] = useState(false);

  const { control, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { title: '', author: '', content: '' },
  });

  useEffect(() => {
    (async () => {
      try {
        const { data } = await getPost(postId);
        setSubject(data.subject);
        reset({ title: data.title, author: data.author, content: data.content });
      } catch {
        showSnack('Erro ao carregar post.');
        navigation.goBack();
      } finally {
        setLoadingPost(false);
      }
    })();
  }, [postId]);

  const onSubmit = async (values: { title: string; author: string; content: string }) => {
    setSaving(true);
    try {
      await updatePost(postId, { ...values, subject });
      navigation.goBack();
      showSnack('Alterações salvas');
    } catch {
      showSnack('Erro ao salvar. Tente novamente.');
    } finally {
      setSaving(false);
    }
  };

  if (loadingPost) return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <TopBar title="Editar post" onBack={navigation.goBack} />
      <LoadingOverlay label="Carregando post..." />
    </View>
  );

  const SaveBtn = (
    <AppButton
      title="Salvar"
      onPress={handleSubmit(onSubmit)}
      loading={saving}
      style={{ paddingVertical: 8, paddingHorizontal: 16, marginRight: 8 }}
    />
  );

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.screen}>
        <TopBar title="Editar post" onBack={navigation.goBack} right={SaveBtn} />
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.form}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <SubjectPicker value={subject} onChange={setSubject} />

          <Controller control={control} name="title" render={({ field }) => (
            <FormInput label="Título" value={field.value} onChangeText={field.onChange}
              placeholder="Título do post" error={errors.title?.message} />
          )} />

          <Controller control={control} name="author" render={({ field }) => (
            <FormInput label="Autor" value={field.value} onChangeText={field.onChange}
              placeholder="Nome do autor" error={errors.author?.message} />
          )} />

          <Controller control={control} name="content" render={({ field }) => (
            <FormInput label="Conteúdo" value={field.value} onChangeText={field.onChange}
              placeholder="Conteúdo do post..." error={errors.content?.message} multiline />
          )} />

          <View style={styles.actions}>
            <AppButton title="Cancelar" onPress={navigation.goBack} variant="outline" style={{ flex: 1 }} disabled={saving} />
            <AppButton title="Salvar alterações" onPress={handleSubmit(onSubmit)} loading={saving} style={{ flex: 1 }} />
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
});
