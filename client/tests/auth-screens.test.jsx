import { fireEvent, render, waitFor } from '@testing-library/react-native';

import LoginScreen from '../app/(auth)/login';
import RegisterScreen from '../app/(auth)/register';

const mockLogin = jest.fn();
const mockRegister = jest.fn();

jest.mock('../context/AuthContext', () => ({
  useAuth: () => ({ login: mockLogin, register: mockRegister, sessionError: null })
}));

jest.mock('../context/LanguageContext', () => ({
  useLanguage: () => ({ t: (key) => key })
}));

describe('authentication screens', () => {
  test('validates login before calling the API', async () => {
    const screen = await render(<LoginScreen />);
    await fireEvent.press(screen.getByLabelText('auth.signIn'));
    await waitFor(() => expect(screen.getByText('auth.enterCredentials')).toBeTruthy());
    expect(mockLogin).not.toHaveBeenCalled();
  });

  test('submits a complete registration', async () => {
    mockRegister.mockResolvedValue({});
    const screen = await render(<RegisterScreen />);
    const values = {
      'auth.firstName': 'Dana', 'auth.lastName': 'Levi', 'auth.id': '1001',
      'auth.email': 'dana@example.com', 'auth.phone': '0500000000', 'auth.password': 'password1'
    };
    for (const [label, value] of Object.entries(values)) {
      await fireEvent.changeText(screen.getByLabelText(label), value);
    }
    await fireEvent.press(screen.getByLabelText('auth.create'));
    await waitFor(() => expect(mockRegister).toHaveBeenCalledWith(expect.objectContaining({ id: '1001', email: 'dana@example.com' })));
  });
});
