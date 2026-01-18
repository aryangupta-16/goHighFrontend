import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authService } from '@/app/lib/api/services';
import { useAuthStore } from '@/app/lib/store';
import type {
  SignupDto,
  SigninDto,
  ChangePasswordDto,
  UserProfileDto,
} from '@/app/lib/api/types';
import { useRouter } from 'next/navigation';

// Query keys
export const authKeys = {
  all: ['auth'] as const,
  me: () => [...authKeys.all, 'me'] as const,
};

/**
 * Hook to get authenticated user profile
 */
export function useMe() {
  const { isAuthenticated } = useAuthStore();

  return useQuery({
    queryKey: authKeys.me(),
    queryFn: authService.getMe,
    enabled: isAuthenticated, // Only fetch when authenticated
  });
}

/**
 * Hook for traveller signup
 */
export function useSignupTraveller() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: (data: SignupDto) => authService.signupTraveller(data),
    onSuccess: (response) => {
      const { access_token, ...user } = response;
      setAuth(user, access_token);
      router.push('/');
    },
  });
}

/**
 * Hook for operator signup
 */
export function useSignupOperator() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: (data: SignupDto) => authService.signupOperator(data),
    onSuccess: (response) => {
      const { access_token, ...user } = response;
      setAuth(user, access_token);
      router.push('/operator/onboarding');
    },
  });
}

/**
 * Hook for signin
 */
export function useSignin() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: (data: SigninDto) => authService.signin(data),
    onSuccess: (response) => {
      const { access_token, ...user } = response;
      setAuth(user, access_token);
      
      // Redirect based on role
      if (response.role === 'admin') {
        router.push('/admin');
      } else if (response.role === 'operator') {
        router.push('/operator/dashboard');
      } else {
        router.push('/');
      }
    },
  });
}

/**
 * Hook for changing password
 */
export function useChangePassword() {
  return useMutation({
    mutationFn: (data: ChangePasswordDto) => authService.changePassword(data),
  });
}

/**
 * Hook for logout
 */
export function useLogout() {
  const router = useRouter();
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      clearAuth();
      queryClient.clear(); // Clear all cached queries
      router.push('/auth/login');
    },
  });
}

/**
 * Hook to access auth store state and actions
 */
export function useAuth() {
  const { user, isAuthenticated, _hasHydrated, updateUser } = useAuthStore();

  return {
    user,
    isAuthenticated,
    isLoading: !_hasHydrated,
    updateUser,
  };
}
