import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { getStudents, deleteStudent } from '../../../api/students';
import { useSnackbar } from '../../../context/SnackbarContext';
import { TopBar } from '../../../components/TopBar';
import { PersonRow } from '../../../components/PersonRow';
import { ConfirmDialog } from '../../../components/ConfirmDialog';
import { EmptyState } from '../../../components/EmptyState';
import { ErrorState } from '../../../components/ErrorState';
import { SkeletonRow } from '../../../components/SkeletonCard';
import { Paginator } from '../../../components/Paginator';
import { colors, radius, shadow, spacing } from '../../../theme';
import { Student } from '../../../types';
import type { AdminStackParamList } from '../../../navigation/AdminStack';

type Nav = NativeStackNavigationProp<AdminStackParamList, 'StudentList'>;
const PAGE_SIZE = 6;

export function StudentListScreen() {
  const navigation = useNavigation<Nav>();
  const { showSnack } = useSnackbar();

  const [students, setStudents] = useState<Student[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [screenState, setScreenState] = useState<'loading' | 'populated' | 'error'>('loading');
  const [deleting, setDeleting] = useState<Student | null>(null);
  const [deletingLoading, setDeletingLoading] = useState(false);

  const load = useCallback(async (pg = 1) => {
    try {
      setScreenState('loading');
      const { data } = await getStudents(pg, PAGE_SIZE);
      const items = Array.isArray(data) ? data : (data as any).data ?? data;
      setStudents(items);
      setTotal((data as any).total ?? items.length);
      setPage(pg);
      setScreenState('populated');
    } catch {
      setScreenState('error');
    }
  }, []);

  useEffect(() => { load(); }, []);

  const confirmDelete = async () => {
    if (!deleting) return;
    setDeletingLoading(true);
    try {
      await deleteStudent(deleting.id);
      setDeleting(null);
      showSnack('Aluno excluído');
      load(1);
    } catch {
      showSnack('Erro ao excluir.');
    } finally {
      setDeletingLoading(false);
    }
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <View style={styles.screen}>
      <TopBar title="Alunos" onBack={navigation.goBack} />

      <View style={styles.heading}>
        <Text style={styles.displayTitle}>Alunos</Text>
        <Text style={styles.sub}>{total} cadastrado{total !== 1 ? 's' : ''}</Text>
      </View>

      {screenState === 'loading' && (
        <View style={styles.card}>
          <SkeletonRow /><SkeletonRow /><SkeletonRow /><SkeletonRow />
        </View>
      )}

      {screenState === 'error' && <ErrorState onRetry={() => load(1)} />}

      {screenState === 'populated' && students.length === 0 && (
        <EmptyState icon="people-outline" title="Nenhum aluno cadastrado" sub="Adicione o primeiro usando o botão abaixo." />
      )}

      {screenState === 'populated' && students.length > 0 && (
        <>
          <FlatList
            data={students}
            keyExtractor={(s) => s.id}
            style={styles.card}
            renderItem={({ item, index }) => (
              <PersonRow
                name={item.name}
                email={item.email}
                extra={item.grade}
                onEdit={() => navigation.navigate('StudentEdit', { id: item.id })}
                onDelete={() => setDeleting(item)}
                isLast={index === students.length - 1}
              />
            )}
          />
          <Paginator page={page} totalPages={totalPages} onPrev={() => load(page - 1)} onNext={() => load(page + 1)} />
        </>
      )}

      <Pressable
        style={({ pressed }) => [styles.fab, pressed && { transform: [{ scale: 0.96 }] }]}
        onPress={() => navigation.navigate('StudentCreate')}
      >
        <Ionicons name="add" size={22} color="#fff" />
        <Text style={styles.fabLabel}>Novo aluno</Text>
      </Pressable>

      <ConfirmDialog
        open={!!deleting}
        title="Excluir aluno?"
        message={deleting ? `Excluir o aluno "${deleting.name}"? Esta ação não pode ser desfeita.` : ''}
        confirmLabel="Excluir" danger
        loading={deletingLoading}
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  heading: { padding: spacing.md, paddingTop: 0 },
  displayTitle: { fontSize: 28, fontFamily: 'Fredoka_600SemiBold', color: colors.text },
  sub: { fontSize: 13, color: colors.textMuted, fontFamily: 'PlusJakartaSans_400Regular', marginTop: 2 },
  card: { marginHorizontal: spacing.md, backgroundColor: colors.surface, borderRadius: radius.md, ...shadow.sm },
  fab: {
    position: 'absolute', right: spacing.md, bottom: spacing.lg,
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: colors.primary, paddingHorizontal: 20, paddingVertical: 14, borderRadius: 20, ...shadow.fab,
  },
  fabLabel: { color: '#fff', fontFamily: 'PlusJakartaSans_700Bold', fontSize: 15 },
});
