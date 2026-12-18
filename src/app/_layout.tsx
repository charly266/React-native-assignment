
import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
} from 'expo-router';
import { useColorScheme } from 'react-native';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider
      value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}
    >
      <Stack>
        <Stack.Screen
          name="index"
          options={{ title: 'Assignment Hub' }}
        />

        <Stack.Screen
          name="assignment1"
          options={{ title: 'Personal Introduction' }}
        />

        <Stack.Screen
          name="students"
          options={{ title: 'Student Directory' }}
        />

        <Stack.Screen
          name="assignment3"
          options={{ title: 'Expense Calculator' }}
        />

        <Stack.Screen
          name="explore"
          options={{ title: 'Explore' }}
        />
      </Stack>
    </ThemeProvider>
  );
}
