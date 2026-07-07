import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { render, waitFor } from '@testing-library/react-native';

import RootLayout from '../app/_layout';

test('mounts providers in an order that supports the initial loading screens', async () => {
  AsyncStorage.getItem.mockResolvedValue(null);
  SecureStore.getItemAsync.mockResolvedValue(null);
  const screen = await render(<RootLayout />);
  await waitFor(() => expect(screen.toJSON()).toBeTruthy());
});
