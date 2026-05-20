import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AdminDashboardScreen } from '../screens/admin/AdminDashboardScreen';
import { PostEditScreen } from '../screens/posts/PostEditScreen';
import { PostDetailScreen } from '../screens/posts/PostDetailScreen';
import { TeacherListScreen } from '../screens/admin/teachers/TeacherListScreen';
import { TeacherCreateScreen } from '../screens/admin/teachers/TeacherCreateScreen';
import { TeacherEditScreen } from '../screens/admin/teachers/TeacherEditScreen';
import { StudentListScreen } from '../screens/admin/students/StudentListScreen';
import { StudentCreateScreen } from '../screens/admin/students/StudentCreateScreen';
import { StudentEditScreen } from '../screens/admin/students/StudentEditScreen';

export type AdminStackParamList = {
  AdminDashboard: undefined;
  AdminPostDetail: { postId: string };
  AdminPostEdit: { postId: string };
  TeacherList: undefined;
  TeacherCreate: undefined;
  TeacherEdit: { id: string };
  StudentList: undefined;
  StudentCreate: undefined;
  StudentEdit: { id: string };
};

const Stack = createNativeStackNavigator<AdminStackParamList>();

export function AdminStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
      <Stack.Screen name="AdminPostDetail" component={PostDetailScreen} />
      <Stack.Screen name="AdminPostEdit" component={PostEditScreen} />
      <Stack.Screen name="TeacherList" component={TeacherListScreen} />
      <Stack.Screen name="TeacherCreate" component={TeacherCreateScreen} />
      <Stack.Screen name="TeacherEdit" component={TeacherEditScreen} />
      <Stack.Screen name="StudentList" component={StudentListScreen} />
      <Stack.Screen name="StudentCreate" component={StudentCreateScreen} />
      <Stack.Screen name="StudentEdit" component={StudentEditScreen} />
    </Stack.Navigator>
  );
}
