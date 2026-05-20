import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Post } from '../types';
import { colors, radius, shadow, spacing } from '../theme';
import { SubjectChip } from './SubjectChip';
import { Avatar } from './Avatar';

interface PostCardProps {
  post: Post;
  onPress: () => void;
}

export function PostCard({ post, onPress }: PostCardProps) {
  const excerpt = post.excerpt ?? post.content.slice(0, 150).trimEnd() + '…';
  const readMin = Math.max(2, Math.round(post.content.length / 800));

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && { transform: [{ scale: 0.99 }] }]}
      onPress={onPress}
    >
      <View style={styles.meta}>
        <SubjectChip subjectKey={post.subject} />
        {post.date && <Text style={styles.date}>{post.date}</Text>}
      </View>

      <Text style={styles.title} numberOfLines={2}>{post.title}</Text>
      <Text style={styles.excerpt} numberOfLines={3}>{excerpt}</Text>

      <View style={styles.footer}>
        <Avatar name={post.author} size={26} />
        <Text style={styles.author} numberOfLines={1}>
          {post.author.replace(/^(Prof\.|Coord\.)\s*/, '')}
        </Text>
        <Text style={styles.readTime}>{readMin} min</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.md,
    marginVertical: 6,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.sm,
  },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' },
  date: { fontSize: 12, color: colors.textFaint, fontFamily: 'PlusJakartaSans_400Regular' },
  title: {
    fontSize: 19,
    fontFamily: 'Fredoka_600SemiBold',
    color: colors.text,
    lineHeight: 24,
    marginBottom: 6,
    letterSpacing: -0.2,
  },
  excerpt: {
    fontSize: 14,
    color: colors.textMuted,
    lineHeight: 21,
    marginBottom: 12,
    fontFamily: 'PlusJakartaSans_400Regular',
  },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  author: {
    flex: 1,
    fontSize: 13,
    color: colors.text,
    fontFamily: 'PlusJakartaSans_600SemiBold',
  },
  readTime: { fontSize: 13, color: colors.textFaint, fontFamily: 'PlusJakartaSans_400Regular' },
});
