import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize } from '../theme';
import { PostsStack } from './PostsStack';
import { AdminStack } from './AdminStack';
import { useAuth } from '../context/AuthContext';

export type TabParamList = {
  Posts: undefined;
  Admin: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

export function AppTabs() {
  const { state } = useAuth();
  const isTeacher = state.user?.role === 'teacher';

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          paddingTop: 8,
          paddingBottom: 6,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: fontSize.xs,
          fontFamily: 'PlusJakartaSans_600SemiBold',
          marginTop: -2,
        },
        tabBarIcon: ({ color, size }) => {
          const iconName = route.name === 'Posts' ? 'book-outline' : 'shield-outline';
          return <Ionicons name={iconName as any} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Posts" component={PostsStack} options={{ title: 'Posts' }} />
      {isTeacher && (
        <Tab.Screen name="Admin" component={AdminStack} options={{ title: 'Admin' }} />
      )}
    </Tab.Navigator>
  );
}
