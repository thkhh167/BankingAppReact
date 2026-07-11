import AsyncStorage from '@react-native-async-storage/async-storage';

const LANGUAGE_KEY = 'banking_app_language';

export const getStoredLanguage = () => AsyncStorage.getItem(LANGUAGE_KEY);
export const storeLanguage = (language) => AsyncStorage.setItem(LANGUAGE_KEY, language);
