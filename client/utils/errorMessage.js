export const getErrorMessage = (error, t) => {
  if (!error) return '';
  if (typeof error === 'string') return error;
  if (error.status === 0) return t('common.networkError');
  if (error.status === 401) return t('common.unauthorized');
  if (error.status === 403) return t('common.forbidden');
  if (error.status === 404) return t('common.notFound');
  if (error.status === 409) return t('common.conflict');
  return t('common.requestFailed');
};
