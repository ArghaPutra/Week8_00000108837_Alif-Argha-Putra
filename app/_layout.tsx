import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: '#000000' },
      headerTintColor: '#FFFFFF',
      headerShadowVisible: false,
      headerTitleStyle: { fontWeight: '900', color: '#FFFFFF', fontStyle: 'italic' },
      contentStyle: { backgroundColor: '#F3F4F6' },
      animation: 'slide_from_right'
    }}>
      <Stack.Screen name="index" options={{ title: 'F1 News Center' }} />
      <Stack.Screen name="postDetail" options={{ title: 'Article Detail', headerBackTitle: 'Back' }} />
      <Stack.Screen name="addPost" options={{ title: 'New Report', presentation: 'modal' }} />
    </Stack>
  );
}
