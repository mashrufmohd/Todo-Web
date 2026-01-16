import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api';

interface UserProfile {
  userId?: string;
  _id?: string;
  name: string;
  email: string;
  updatedAt?: string;
}

const DEFAULT_USER_ID = 'default-user';

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    email: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const userId = DEFAULT_USER_ID;

  // Load profile from API on mount
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await apiClient.getProfile(userId);
      setProfile(data);
    } catch (err) {
      console.error('Error fetching profile:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
      // Fallback to localStorage
      const storedName = localStorage.getItem('taskflow-name') || '';
      const storedEmail = localStorage.getItem('taskflow-email') || '';
      setProfile({
        name: storedName,
        email: storedEmail,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfile = useCallback(async (updates: Partial<UserProfile>) => {
    try {
      const updatedProfile = await apiClient.updateProfile(userId, updates);
      setProfile(updatedProfile);
      
      // Also save to localStorage as backup
      if (updates.name) localStorage.setItem('taskflow-name', updates.name);
      if (updates.email) localStorage.setItem('taskflow-email', updates.email);
      
      return updatedProfile;
    } catch (err) {
      console.error('Error updating profile:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
      // Fallback: update locally
      const updated = { ...profile, ...updates };
      setProfile(updated);
      if (updates.name) localStorage.setItem('taskflow-name', updates.name);
      if (updates.email) localStorage.setItem('taskflow-email', updates.email);
      return updated;
    }
  }, [profile, userId]);

  return {
    profile,
    isLoading,
    error,
    updateProfile,
    refetch: fetchProfile,
  };
}
