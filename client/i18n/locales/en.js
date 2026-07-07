export default {
  common: {
    back: 'Back', tryAgain: 'Try again', loading: 'Loading', cancel: 'Cancel',
    networkError: 'Unable to reach the server. Check your network and API URL.',
    unauthorized: 'Your session is invalid or has expired. Please sign in again.',
    forbidden: 'You do not have permission to perform this action.',
    notFound: 'The requested information was not found.', conflict: 'That account information is already in use.',
    requestFailed: 'The request could not be completed. Please try again.'
  },
  notFound: { title: 'Not found', message: 'This screen does not exist.', return: 'Return to the application' },
  auth: {
    welcome: 'Welcome back', signInSubtitle: 'Sign in to your bank account', id: 'ID number', password: 'Password',
    signIn: 'Sign in', noAccount: 'No account?', register: 'Register', enterCredentials: 'Enter your ID and password.',
    create: 'Create account', createSubtitle: 'New accounts begin with a balance of 1,000.', firstName: 'First name',
    lastName: 'Last name', email: 'Email', phone: 'Phone', alreadyRegistered: 'Already registered?', completeAll: 'Complete every field.',
    validEmail: 'Enter a valid email address.', passwordLength: 'Password must contain at least 8 characters.'
  },
  home: {
    greeting: 'Hello, %{name}', logout: 'Log out', balance: 'Current balance', transfers: 'Transfers', refresh: 'Refresh account',
    users: 'Registered users', languageSpeech: 'Language and speech', languageSpeechHint: 'Choose the interface language or listen to your account summary.',
    english: 'English', hebrew: 'עברית', speak: 'Speak greeting and balance', speechError: 'Speech is unavailable on this device.',
    spoken: 'Hello %{name}. Your current balance is %{balance}.'
  },
  transfers: {
    title: 'Transfers', subtitle: 'Your incoming and outgoing activity', make: 'Make a transfer', recipientId: 'Recipient ID', amount: 'Amount',
    review: 'Review transfer', history: 'History', empty: 'No transfers yet.', sentTo: 'Sent to', receivedFrom: 'Received from', id: 'ID',
    recipientRequired: 'Enter the recipient ID.', self: 'You cannot transfer money to yourself.', invalidAmount: 'Enter an amount greater than zero with up to two decimal places.',
    confirmTitle: 'Confirm transfer', confirmMessage: 'Transfer %{amount} to ID %{id}?', confirm: 'Transfer', successTitle: 'Transfer complete',
    successMessage: 'The balance and transfer history have been refreshed.'
  },
  admin: {
    title: 'Registered users', subtitle: 'Non-sensitive account information', empty: 'No registered users.', id: 'ID', email: 'Email', phone: 'Phone',
    balance: 'Balance', registered: 'Registered'
  }
};
