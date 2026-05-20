import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '../theme';

function SkelBox({ width, height, borderRadius = 6 }: { width: number | string; height: number; borderRadius?: number }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0, duration: 700, useNativeDriver: true }),
      ]),
    ).start();
  }, []);

  const opacity = anim.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] });

  return (
    <Animated.View style={{ width, height, borderRadius, backgroundColor: colors.surface3, opacity }} />
  );
}

export function SkeletonPostCard() {
  return (
    <View style={styles.card}>
      <SkelBox width={70} height={18} borderRadius={999} />
      <View style={{ marginTop: 10, gap: 6 }}>
        <SkelBox width="90%" height={16} />
        <SkelBox width="70%" height={16} />
      </View>
      <View style={{ marginTop: 10, gap: 6 }}>
        <SkelBox width="100%" height={12} />
        <SkelBox width="85%" height={12} />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 14 }}>
        <SkelBox width={24} height={24} borderRadius={12} />
        <SkelBox width={120} height={12} />
      </View>
    </View>
  );
}

export function SkeletonRow() {
  return (
    <View style={styles.row}>
      <SkelBox width={36} height={36} borderRadius={18} />
      <View style={{ flex: 1, gap: 6 }}>
        <SkelBox width="60%" height={14} />
        <SkelBox width="80%" height={12} />
      </View>
    </View>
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
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
});
