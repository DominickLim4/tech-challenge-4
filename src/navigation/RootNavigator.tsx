import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { PublicStack } from './PublicStack';
import { AppTabs } from './AppTabs';
import { colors } from '../theme';

export function RootNavigator() {
  const { state } = useAuth();

  if (state.loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  // If logged in as teacher → full app; if guest/null → public stack (login screen + browse)
  return state.user?.role === 'teacher' ? <AppTabs /> : <PublicStack />;
}
