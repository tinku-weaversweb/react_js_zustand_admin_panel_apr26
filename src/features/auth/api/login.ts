import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { LoginFormData } from '../schemas/login.schema';
import { AuthResponse } from '../types';
import { useAuthStore } from '../store/authStore';

export const loginFn = async (data: LoginFormData): Promise<AuthResponse> => {
  return apiClient.post('/auth/login', data);
};

export const useLoginMutation = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  
  return useMutation({
    mutationFn: loginFn,
    onSuccess: (data) => {
      setAuth(data.user, data.token);
    },
  });
};
