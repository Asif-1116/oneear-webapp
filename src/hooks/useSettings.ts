import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import type { UserSettings } from '../types/database';

export function useSettings() {
  const { user } = useAuth();
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchSettings = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data } = await supabase.from('settings').select('*').eq('user_id', user.id).single();
    setSettings(data);
    setLoading(false);
  }, [user]);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  async function updateSettings(updates: Partial<UserSettings>) {
    if (!user) return { error: 'Not authenticated' };
    const { error } = await supabase.from('settings').update(updates).eq('user_id', user.id);
    if (!error) setSettings((prev) => (prev ? { ...prev, ...updates } : prev));
    return { error: error?.message ?? null };
  }

  return { settings, loading, updateSettings };
}
