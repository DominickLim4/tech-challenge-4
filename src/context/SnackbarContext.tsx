import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme';

interface SnackbarContextValue {
  showSnack: (message: string) => void;
}

const SnackbarContext = createContext<SnackbarContextValue>({ showSnack: () => {} });

export function SnackbarProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState('');
  const opacity = useRef(new Animated.Value(0)).current;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showSnack = useCallback((msg: string) => {
    if (timer.current) clearTimeout(timer.current);
    setMessage(msg);
    Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }).start();
    timer.current = setTimeout(() => {
      Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }).start();
    }, 2400);
  }, [opacity]);

  return (
    <SnackbarContext.Provider value={{ showSnack }}>
      {children}
      <Animated.View style={[styles.snack, { opacity }]} pointerEvents="none">
        <Text style={styles.text}>{message}</Text>
      </Animated.View>
    </SnackbarContext.Provider>
  );
}

export const useSnackbar = () => useContext(SnackbarContext);

const styles = StyleSheet.create({
  snack: {
    position: 'absolute',
    bottom: 100,
    left: spacing.md,
    right: spacing.md,
    backgroundColor: '#221F35',
    borderRadius: radius.sm,
    paddingHorizontal: 18,
    paddingVertical: 14,
    zIndex: 999,
    elevation: 10,
  },
  text: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'PlusJakartaSans_600SemiBold',
  },
});
