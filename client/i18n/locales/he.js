export default {
  common: {
    back: 'חזרה', tryAgain: 'נסו שוב', loading: 'טוען', cancel: 'ביטול',
    networkError: 'לא ניתן להתחבר לשרת. בדקו את הרשת ואת כתובת ה־API.',
    unauthorized: 'ההתחברות אינה תקינה או שפג תוקפה. התחברו מחדש.',
    forbidden: 'אין לכם הרשאה לבצע פעולה זו.', notFound: 'המידע המבוקש לא נמצא.',
    conflict: 'פרטי החשבון האלה כבר נמצאים בשימוש.', requestFailed: 'לא ניתן להשלים את הבקשה. נסו שוב.'
  },
  notFound: { title: 'העמוד לא נמצא', message: 'המסך הזה אינו קיים.', return: 'חזרה לאפליקציה' },
  auth: {
    welcome: 'ברוכים השבים', signInSubtitle: 'התחברו לחשבון הבנק', id: 'מספר תעודת זהות', password: 'סיסמה',
    signIn: 'התחברות', noAccount: 'אין לכם חשבון?', register: 'הרשמה', enterCredentials: 'הזינו תעודת זהות וסיסמה.',
    create: 'יצירת חשבון', createSubtitle: 'כל חשבון חדש מתחיל ביתרה של 1,000.', firstName: 'שם פרטי',
    lastName: 'שם משפחה', email: 'דוא״ל', phone: 'טלפון', alreadyRegistered: 'כבר נרשמתם?', completeAll: 'יש למלא את כל השדות.',
    validEmail: 'הזינו כתובת דוא״ל תקינה.', passwordLength: 'הסיסמה חייבת להכיל לפחות 8 תווים.'
  },
  home: {
    greeting: 'שלום, %{name}', logout: 'התנתקות', balance: 'יתרה נוכחית', transfers: 'העברות', refresh: 'רענון החשבון',
    users: 'משתמשים רשומים', languageSpeech: 'שפה והקראה', languageSpeechHint: 'בחרו את שפת הממשק או האזינו לסיכום החשבון.',
    english: 'English', hebrew: 'עברית', speak: 'הקראת ברכה ויתרה', speechError: 'ההקראה אינה זמינה במכשיר זה.',
    spoken: 'שלום %{name}. היתרה הנוכחית שלך היא %{balance}.'
  },
  transfers: {
    title: 'העברות', subtitle: 'פעילות נכנסת ויוצאת', make: 'ביצוע העברה', recipientId: 'תעודת זהות של הנמען', amount: 'סכום',
    review: 'בדיקת ההעברה', history: 'היסטוריה', empty: 'אין העברות עדיין.', sentTo: 'נשלח אל', receivedFrom: 'התקבל מאת', id: 'ת״ז',
    recipientRequired: 'הזינו את תעודת הזהות של הנמען.', self: 'לא ניתן להעביר כסף לעצמכם.', invalidAmount: 'הזינו סכום גדול מאפס ועד שתי ספרות עשרוניות.',
    confirmTitle: 'אישור העברה', confirmMessage: 'להעביר %{amount} לתעודת זהות %{id}?', confirm: 'העברה', successTitle: 'ההעברה הושלמה',
    successMessage: 'היתרה והיסטוריית ההעברות עודכנו.'
  },
  admin: {
    title: 'משתמשים רשומים', subtitle: 'פרטי חשבון שאינם רגישים', empty: 'אין משתמשים רשומים.', id: 'ת״ז', email: 'דוא״ל', phone: 'טלפון',
    balance: 'יתרה', registered: 'תאריך הרשמה'
  }
};
