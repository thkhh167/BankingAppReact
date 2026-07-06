import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { Pressable, Text } from 'react-native';

import { LanguageProvider, useLanguage } from '../context/LanguageContext';

function Probe() {
  const { language, setLanguage } = useLanguage();
  return <Pressable accessibilityRole="button" onPress={() => setLanguage('he')}><Text>{language}</Text></Pressable>;
}

test('persists a language change', async () => {
  AsyncStorage.getItem.mockResolvedValue('en');
  const screen = await render(<LanguageProvider><Probe /></LanguageProvider>);
  await waitFor(() => expect(screen.getByText('en')).toBeTruthy());
  await fireEvent.press(screen.getByRole('button'));
  await waitFor(() => expect(screen.getByText('he')).toBeTruthy());
  expect(AsyncStorage.setItem).toHaveBeenCalledWith('banking_app_language', 'he');
});
