import React, { useCallback, useEffect, useState } from 'react';
import {
  FlatList, Pressable, RefreshControl, StyleSheet, Text, View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { getPosts } from '../../api/posts';
import { useAuth } from '../../context/AuthContext';
import { PostCard } from '../../components/PostCard';
import { SearchBar } from '../../components/SearchBar';
import { Paginator } from '../../components/Paginator';
import { EmptyState } from '../../components/EmptyState';
import { ErrorState } from '../../components/ErrorState';
import { SkeletonPostCard } from '../../components/SkeletonCard';
import { colors, spacing, fontSize, SUBJECTS } from '../../theme';
import { Post, SubjectKey } from '../../types';
import type { PostsStackParamList } from '../../navigation/PostsStack';

type Nav = NativeStackNavigationProp<PostsStackParamList, 'PostList'>;

const PAGE_SIZE = 6;

export function PostListScreen() {
  const { state } = useAuth();
  const navigation = useNavigation<Nav>();
  const isTeacher = state.user?.role === 'teacher';

  const [posts, setPosts] = useState<Post[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [activeSubject, setActiveSubject] = useState<SubjectKey | 'all'>('all');
  const [screenState, setScreenState] = useState<'loading' | 'populated' | 'error'>('loading');
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (pg = 1, q = search) => {
    try {
      setScreenState(pg === 1 ? 'loading' : 'populated');
      const { data } = await getPosts(q || undefined, pg, PAGE_SIZE);
      // Support both {data, total} and plain array responses
      const items = Array.isArray(data) ? data : (data as any).data ?? data;
      const tot = (data as any).total ?? items.length;
      setPosts(items);
      setTotal(tot);
      setPage(pg);
      setScreenState('populated');
    } catch {
      setScreenState('error');
    }
  }, [search]);

  useEffect(() => { load(1, search); }, [search]);

  const onRefresh = async () => {
    setRefreshing(true);
    await load(1, search);
    setRefreshing(false);
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const filteredPosts = activeSubject === 'all'
    ? posts
    : posts.filter(p => p.subject === activeSubject);

  const subjects: Array<SubjectKey | 'all'> = ['all', ...Object.keys(SUBJECTS) as SubjectKey[]];

  const CategoryStrip = (
    <View style={styles.catStrip}>
      {subjects.map((key) => {
        const active = activeSubject === key;
        const meta = key !== 'all' ? SUBJECTS[key] : null;
        return (
          <Pressable
            key={key}
            style={[
              styles.catChip,
              active && !meta && { backgroundColor: colors.primary, borderColor: colors.primary },
              active && meta && { backgroundColor: meta.soft, borderColor: meta.color },
            ]}
            onPress={() => setActiveSubject(key)}
          >
            {meta && <View style={[styles.catDot, { backgroundColor: meta.color }]} />}
            <Text style={[
              styles.catLabel,
              active && !meta && { color: '#fff' },
              active && meta && { color: meta.color },
            ]}>
              {key === 'all' ? 'Tudo' : meta!.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );

  const ListHeader = (
    <View>
      <View style={styles.header}>
        <View>
          <Text style={styles.displayTitle}>Posts<Text style={{ color: colors.coral }}>.</Text></Text>
          <Text style={styles.subtitle}>Tudo o que os professores publicaram.</Text>
        </View>
      </View>
      <SearchBar value={search} onChangeText={(t) => { setSearch(t); }} placeholder="Buscar por título, autor..." />
      {CategoryStrip}
    </View>
  );

  return (
    <View style={styles.screen}>
      {screenState === 'loading' && (
        <FlatList
          data={[1, 2, 3]}
          keyExtractor={String}
          ListHeaderComponent={ListHeader}
          renderItem={() => <SkeletonPostCard />}
        />
      )}

      {screenState === 'error' && (
        <FlatList
          data={[]}
          renderItem={null}
          ListHeaderComponent={ListHeader}
          ListEmptyComponent={<ErrorState onRetry={() => load(1, search)} />}
        />
      )}

      {screenState === 'populated' && (
        <FlatList
          data={filteredPosts}
          keyExtractor={(p) => p.id}
          ListHeaderComponent={ListHeader}
          renderItem={({ item }) => (
            <PostCard
              post={item}
              onPress={() => navigation.navigate('PostDetail', { postId: item.id })}
            />
          )}
          ListEmptyComponent={
            <EmptyState
              icon="albums-outline"
              title={search ? 'Nada encontrado' : 'Nenhum post ainda'}
              sub={search ? `Não encontramos posts para "${search}".` : 'Quando professores publicarem, aparecerão aqui.'}
              action={search ? (
                <Pressable onPress={() => setSearch('')}>
                  <Text style={styles.clearLink}>Limpar busca</Text>
                </Pressable>
              ) : undefined}
            />
          }
          ListFooterComponent={
            <Paginator
              page={page}
              totalPages={totalPages}
              onPrev={() => load(page - 1, search)}
              onNext={() => load(page + 1, search)}
            />
          }
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      )}

      {isTeacher && (
        <Pressable
          style={({ pressed }) => [styles.fab, pressed && { transform: [{ scale: 0.96 }] }]}
          onPress={() => navigation.navigate('PostCreate')}
          accessibilityLabel="Criar post"
        >
          <Ionicons name="add" size={22} color="#fff" />
          <Text style={styles.fabLabel}>Novo post</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { padding: spacing.md, paddingTop: 20, paddingBottom: 12 },
  displayTitle: {
    fontSize: 38,
    fontFamily: 'Fredoka_600SemiBold',
    color: colors.text,
    lineHeight: 42,
    letterSpacing: -0.4,
  },
  subtitle: { fontSize: 14, color: colors.textMuted, fontFamily: 'PlusJakartaSans_400Regular', marginTop: 2 },
  catStrip: { flexDirection: 'row', gap: 8, paddingHorizontal: spacing.md, paddingBottom: spacing.md, overflow: 'scroll' as any },
  catChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    height: 34, paddingHorizontal: 14,
    borderRadius: 999, borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  catDot: { width: 8, height: 8, borderRadius: 4 },
  catLabel: { fontSize: 13, fontFamily: 'PlusJakartaSans_600SemiBold', color: colors.textMuted },
  clearLink: { color: colors.primary, fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 14 },
  fab: {
    position: 'absolute', right: spacing.md, bottom: spacing.lg,
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: colors.primary,
    paddingHorizontal: 20, paddingVertical: 14,
    borderRadius: 20,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 8,
  },
  fabLabel: { color: '#fff', fontFamily: 'PlusJakartaSans_700Bold', fontSize: 15 },
});
