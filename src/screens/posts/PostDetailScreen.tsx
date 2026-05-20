import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { getPost } from '../../api/posts';
import { useAuth } from '../../context/AuthContext';
import { TopBar } from '../../components/TopBar';
import { LoadingOverlay } from '../../components/LoadingOverlay';
import { ErrorState } from '../../components/ErrorState';
import { SubjectChip } from '../../components/SubjectChip';
import { Avatar } from '../../components/Avatar';
import { colors, spacing, SUBJECTS } from '../../theme';
import { Post } from '../../types';
import type { PostsStackParamList } from '../../navigation/PostsStack';

type Nav = NativeStackNavigationProp<PostsStackParamList, 'PostDetail'>;
type Route = RouteProp<PostsStackParamList, 'PostDetail'>;

export function PostDetailScreen() {
  const { state } = useAuth();
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { postId } = route.params;
  const isTeacher = state.user?.role === 'teacher';

  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await getPost(postId);
        setPost(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, [postId]);

  const EditButton = isTeacher && post ? (
    <Pressable
      style={styles.editBtn}
      onPress={() => navigation.navigate('PostEdit', { postId: post.id })}
    >
      <Ionicons name="create-outline" size={20} color={colors.text} />
    </Pressable>
  ) : null;

  if (loading) return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <TopBar onBack={navigation.goBack} />
      <LoadingOverlay label="Carregando post..." />
    </View>
  );

  if (error || !post) return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <TopBar onBack={navigation.goBack} />
      <ErrorState title="Post não encontrado" onRetry={navigation.goBack} />
    </View>
  );

  const subj = SUBJECTS[post.subject] ?? SUBJECTS.aviso;
  const readMin = Math.max(2, Math.round(post.content.length / 800));

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <TopBar onBack={navigation.goBack} right={EditButton} />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <SubjectChip subjectKey={post.subject} />

        <Text style={styles.title}>{post.title}</Text>

        <View style={styles.authorRow}>
          <Avatar name={post.author} size={42} />
          <View>
            <Text style={styles.authorName}>{post.author}</Text>
            <Text style={styles.meta}>
              {post.date ?? post.createdAt ?? ''} · {readMin} min de leitura
            </Text>
          </View>
        </View>

        <Text style={styles.body}>{post.content}</Text>

        <View style={[styles.continueBanner, { backgroundColor: subj.soft }]}>
          <Text style={[styles.continueText, { color: subj.color }]}>
            Continue lendo — veja mais posts de <Text style={{ fontFamily: 'PlusJakartaSans_700Bold' }}>{subj.label}</Text>.
          </Text>
          <Pressable
            style={[styles.continueBtn, { backgroundColor: 'rgba(255,255,255,0.5)' }]}
            onPress={navigation.goBack}
          >
            <Ionicons name="chevron-forward" size={20} color={subj.color} />
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.lg, paddingBottom: 60, gap: 0 },
  title: {
    fontSize: 32,
    fontFamily: 'Fredoka_600SemiBold',
    color: colors.text,
    lineHeight: 38,
    letterSpacing: -0.4,
    marginTop: 14,
    marginBottom: 18,
  },
  authorRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingBottom: 18, marginBottom: 24,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  authorName: { fontSize: 14, fontFamily: 'PlusJakartaSans_700Bold', color: colors.text },
  meta: { fontSize: 12, color: colors.textMuted, fontFamily: 'PlusJakartaSans_400Regular', marginTop: 2 },
  body: {
    fontSize: 16,
    lineHeight: 26,
    color: colors.text,
    fontFamily: 'PlusJakartaSans_400Regular',
    marginBottom: 32,
  },
  continueBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    padding: 18, borderRadius: 16,
  },
  continueText: { flex: 1, fontSize: 13, lineHeight: 20, fontFamily: 'PlusJakartaSans_400Regular' },
  continueBtn: {
    width: 36, height: 36, borderRadius: 18,
    alignItems: 'center', justifyContent: 'center',
  },
  editBtn: {
    width: 44, height: 44,
    alignItems: 'center', justifyContent: 'center',
    borderRadius: 999,
  },
});
