import * as Speech from 'expo-speech';
import { fireEvent, render, waitFor } from '@testing-library/react-native';

import HomeScreen from '../app/(app)/home';

const mockAuth = { logout: jest.fn(), refreshUser: jest.fn(), user: { id: '123', firstName: 'Dana', balance: 1000 } };

jest.mock('../context/AuthContext', () => ({ useAuth: () => mockAuth }));
jest.mock('../context/LanguageContext', () => ({
  useLanguage: () => ({ language: 'en', locale: 'en-US', setLanguage: jest.fn(), t: (key, values = {}) => `${key}${values.name ? `:${values.name}` : ''}` })
}));

test('shows account data, admin action, and invokes speech', async () => {
  const screen = await render(<HomeScreen />);
  expect(screen.getByText('home.greeting:Dana')).toBeTruthy();
  expect(screen.getByText('home.users')).toBeTruthy();
  await fireEvent.press(screen.getByLabelText('home.speak'));
  expect(Speech.stop).toHaveBeenCalled();
  await waitFor(() => expect(Speech.speak).toHaveBeenCalledWith(expect.stringContaining('home.spoken'), expect.objectContaining({ language: 'en-US' })));
});
