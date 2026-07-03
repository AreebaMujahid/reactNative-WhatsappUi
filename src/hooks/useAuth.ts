import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { logout as logoutAction } from '@/store/slices/authSlice';
import { secureStorage } from '@/utils/storage';
import { STORAGE_KEYS } from '@/constants';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, tokens, isAuthenticated, isLoading } = useAppSelector(
    state => state.auth,
  );

  const logout = useCallback(async () => {
    await secureStorage.remove(STORAGE_KEYS.AUTH_TOKENS);
    dispatch(logoutAction());
  }, [dispatch]);

  return {
    user,
    tokens,
    isAuthenticated,
    isLoading,
    logout,
  };
};
