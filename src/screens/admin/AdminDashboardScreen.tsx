import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { getPosts, deletePost } from '../../api/posts';
import { useAuth } from '../../context/AuthContext';
import { useSnackbar } from '../../context/SnackbarContext';
import { TopBar } from '../../components/TopBar';
import { Avatar } from '../../components/Avatar';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { EmptyState } from '../../components/EmptyState';
import { ErrorState } from '../../components/ErrorState';
import { SkeletonRow } from '../../components/SkeletonCard';
import { Paginator } from '../../components/Paginator';
import { colors, spacing, radius, SUBJECTS } from '../../theme';
import { Post } from '../../types';
import type { AdminStackParamList } from '../../navigation/AdminStack';

type Nav = NativeStackNavigationProp<AdminStackParamList, 'AdminDashboard'>;

const PAGE_SIZE = 5;

export function AdminDashboardScreen() {
  const { state, signOut } = useAuth();
  const navigation = useNavigation<Nav>();
  const { showSnack } = useSnackbar();

  const [posts, setPosts] = useState<Post[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [screenState, setScreenState] = useState<'loading' | 'populated' | 'error'>('loading');
  const [deleting, setDeleting] = useState<Post | null>(null);
  const [deletingLoading, setDeletingLoading] = useState(false);

  const load = useCallback(async (pg = 1) => {
    try {
      setScreenState('loading');
      const { data } = await getPosts(undefined, pg, PAGE_SIZE);
      const items = Array.isArray(data) ? data : (data as any).data ?? data;
      const tot = (data as any).total ?? items.length;
      setPosts(items);
      setTotal(tot);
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
      await deletePost(deleting.id);
      setDeleting(null);
      showSnack('Post excluído');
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
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <TopBar title="" />

        <View style={styles.heading}>
          <Text style={styles.displayTitle}>Admin<Text style={{ color: colors.primary }}>.</Text></Text>
          <Text style={styles.sub}>Gerencie posts, professores e alunos.</Text>
        </View>

        {/* Teacher badge */}
        {state.user && (
          <View style={styles.badge}>
            <Avatar name={state.user.name} size={36} />
            <View style={{ flex: 1 }}>
              <Text style={styles.badgeSub}>Logado como</Text>
              <Text style={styles.badgeName}>Prof. {state.user.name}</Text>
            </View>
            <Pressable onPress={signOut} accessibilityLabel="Sair">
              <Ionicons name="log-out-outline" size={22} color={colors.textMuted} />
            </Pressable>
          </View>
        )}

        {/* Quick access cards */}
        <View style={styles.grid}>
          <Pressable style={[styles.gridCard, { backgroundColor: colors.mintSoft }]} onPress={() => navigation.navigate('TeacherList')}>
            <Ionicons name="school-outline" size={26} color={colors.mint} strokeWidth={1.8 as any} />
            <Text style={[styles.gridTitle, { color: colors.mint }]}>Professores</Text>
          </Pressable>
          <Pressable style={[styles.gridCard, { backgroundColor: colors.amberSoft }]} onPress={() => navigation.navigate('StudentList')}>
            <Ionicons name="people-outline" size={26} color={colors.amber} />
            <Text style={[styles.gridTitle, { color: colors.amber }]}>Alunos</Text>
          </Pressable>
        </View>

        {/* Posts list */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Posts cadastrados</Text>
          <Text style={styles.sectionCount}>{total} no total</Text>
        </View>

        <View style={styles.card}>
          {screenState === 'loading' && (
            <><SkeletonRow /><SkeletonRow /><SkeletonRow /></>
          )}
          {screenState === 'error' && (
            <ErrorState onRetry={() => load(1)} />
          )}
          {screenState === 'populated' && posts.length === 0 && (
            <EmptyState icon="book-outline" title="Nenhum post" sub="Crie o primeiro post na aba Posts." />
          )}
          {screenState === 'populated' && posts.map((post, i) => {
            const subj = SUBJECTS[post.subject] ?? SUBJECTS.aviso;
            return (
              <View key={post.id} style={[styles.row, i < posts.length - 1 && styles.rowBorder]}>
                <View style={[styles.rowIcon, { backgroundColor: subj.soft }]}>
                  <Ionicons name="book-outline" size={18} color={subj.color} />
                </View>
                <Pressable style={styles.rowMain} onPress={() => navigation.navigate('AdminPostDetail', { postId: post.id })}>
                  <Text style={styles.rowTitle} numberOfLines={1}>{post.title}</Text>
                  <Text style={styles.rowSub}>{post.author} · {post.date ?? ''}</Text>
                </Pressable>
                <Pressable style={styles.iconBtn} onPress={() => navigation.navigate('AdminPostEdit', { postId: post.id })}>
                  <Ionicons name="create-outline" size={18} color={colors.textMuted} />
                </Pressable>
                <Pressable
                  style={({ pressed }) => [styles.iconBtn, pressed && styles.dangerPressed]}
                  onPress={() => setDeleting(post)}
                >
                  <Ionicons name="trash-outline" size={18} color={colors.textMuted} />
                </Pressable>
              </View>
            );
          })}
        </View>

        <Paginator
          page={page} totalPages={totalPages}
          onPrev={() => load(page - 1)}
          onNext={() => load(page + 1)}
        />

        <View style={{ height: 80 }} />
      </ScrollView>

      <ConfirmDialog
        open={!!deleting}
        title="Excluir post?"
        message={deleting ? `Tem certeza que deseja excluir "${deleting.title}"? Esta ação não pode ser desfeita.` : ''}
        confirmLabel="Excluir"
        danger
        loading={deletingLoading}
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  heading: { padding: spacing.md, paddingTop: 0, paddingBottom: 12 },
  displayTitle: {
    fontSize: 32, fontFamily: 'Fredoka_600SemiBold',
    color: colors.text, lineHeight: 36, letterSpacing: -0.4,
  },
  sub: { fontSize: 14, color: colors.textMuted, fontFamily: 'PlusJakartaSans_400Regular' },
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    padding: 12, marginHorizontal: spacing.md, marginBottom: 12,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.md,
  },
  badgeSub: { fontSize: 13, color: colors.textMuted, fontFamily: 'PlusJakartaSans_400Regular' },
  badgeName: { fontSize: 15, fontFamily: 'PlusJakartaSans_700Bold', color: colors.text },
  grid: { flexDirection: 'row', gap: 10, marginHorizontal: spacing.md, marginBottom: 16 },
  gridCard: {
    flex: 1, padding: 16, borderRadius: 18,
    gap: 8, alignItems: 'flex-start',
  },
  gridTitle: { fontSize: 15, fontFamily: 'PlusJakartaSans_700Bold' },
  sectionHeader: {
    flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between',
    paddingHorizontal: spacing.md, marginBottom: 8,
  },
  sectionTitle: { fontSize: 16, fontFamily: 'PlusJakartaSans_700Bold', color: colors.text },
  sectionCount: { fontSize: 12, color: colors.textFaint, fontFamily: 'PlusJakartaSans_400Regular' },
  card: {
    marginHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    overflow: 'hidden',
    shadowColor: '#28165A', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, paddingHorizontal: 16 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  rowIcon: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  rowMain: { flex: 1, minWidth: 0 },
  rowTitle: { fontSize: 15, fontFamily: 'PlusJakartaSans_600SemiBold', color: colors.text, marginBottom: 2 },
  rowSub: { fontSize: 13, color: colors.textMuted, fontFamily: 'PlusJakartaSans_400Regular' },
  iconBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 999 },
  dangerPressed: { backgroundColor: colors.dangerSoft },
});
