globalThis.IS_REACT_ACT_ENVIRONMENT = true;

jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn()
}));

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn()
}));

jest.mock('expo-localization', () => ({
  getLocales: jest.fn(() => [{ languageCode: 'en' }])
}));

jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(() => Promise.resolve())
}));

jest.mock('expo-router', () => {
  const React = require('react');
  return {
    Redirect: ({ href }) => React.createElement('Redirect', { href }),
    Link: ({ children }) => children,
    Stack: Object.assign(({ children }) => children, { Screen: () => null }),
    useFocusEffect: (callback) => React.useEffect(callback, [callback]),
    useRouter: () => ({ back: jest.fn(), push: jest.fn(), replace: jest.fn() })
  };
});
