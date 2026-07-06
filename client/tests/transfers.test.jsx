import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { Alert } from 'react-native';

import TransfersScreen from '../app/(app)/transfers';
import { createTransferRequest, getTransfersRequest } from '../services/transferService';

const mockRefreshUser = jest.fn();
jest.mock('../context/AuthContext', () => ({
  useAuth: () => ({ refreshUser: mockRefreshUser, token: 'token', user: { id: '1001' } })
}));
jest.mock('../context/LanguageContext', () => ({
  useLanguage: () => ({ t: (key) => key })
}));
jest.mock('../services/transferService', () => ({
  createTransferRequest: jest.fn(),
  getTransfersRequest: jest.fn()
}));

describe('TransfersScreen', () => {
  test('shows the empty state', async () => {
    getTransfersRequest.mockResolvedValue({ transfers: [] });
    const screen = await render(<TransfersScreen />);
    await waitFor(() => expect(screen.getByText('transfers.empty')).toBeTruthy());
  });

  test('creates a transfer and refreshes account data', async () => {
    getTransfersRequest.mockResolvedValue({ transfers: [] });
    createTransferRequest.mockResolvedValue({ transfer: {} });
    mockRefreshUser.mockResolvedValue({});
    jest.spyOn(Alert, 'alert').mockImplementation((title, message, buttons) => {
      const confirm = buttons?.find((button) => button.text === 'transfers.confirm');
      confirm?.onPress();
    });
    const screen = await render(<TransfersScreen />);
    await waitFor(() => expect(screen.getByText('transfers.empty')).toBeTruthy());
    await fireEvent.changeText(screen.getByLabelText('transfers.recipientId'), '1002');
    await fireEvent.changeText(screen.getByLabelText('transfers.amount'), '25.50');
    await fireEvent.press(screen.getByText('transfers.review'));
    await waitFor(() => expect(createTransferRequest).toHaveBeenCalledWith('token', { recipientId: '1002', amount: 25.5 }));
    expect(mockRefreshUser).toHaveBeenCalled();
  });
});
