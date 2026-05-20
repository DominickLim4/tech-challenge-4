import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PostListScreen } from '../screens/posts/PostListScreen';
import { PostDetailScreen } from '../screens/posts/PostDetailScreen';
import { PostCreateScreen } from '../screens/posts/PostCreateScreen';
import { PostEditScreen } from '../screens/posts/PostEditScreen';

export type PostsStackParamList = {
  PostList: undefined;
  PostDetail: { postId: string };
  PostCreate: undefined;
  PostEdit: { postId: string };
};

const Stack = createNativeStackNavigator<PostsStackParamList>();

export function PostsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PostList" component={PostListScreen} />
      <Stack.Screen name="PostDetail" component={PostDetailScreen} />
      <Stack.Screen name="PostCreate" component={PostCreateScreen} />
      <Stack.Screen name="PostEdit" component={PostEditScreen} />
    </Stack.Navigator>
  );
}
