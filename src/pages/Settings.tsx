import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { GlassCard } from '../components/ui/GlassCard';
import { Tabs } from '../components/ui/Tabs';
import { Toggle } from '../components/ui/Toggle';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Skeleton } from '../components/ui/Skeleton';
import { useSettings } from '../hooks/useSettings';
import { useToast } from '../context/ToastContext';
import { supabase } from '../lib/supabase';
import type { BridgeMode, TransportPreference } from '../types/database';

function AccountTab() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const { showToast } = useToast();

  async function handlePasswordChange(e: FormEvent) {
    e.preventDefault();
    if (newPassword.length < 8) {
      showToast('New password must be at least 8 characters', 'error');
      return;
    }
    setSaving(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setSaving(false);
    if (error) {
      showToast(error.message, 'error');
      return;
    }
    showToast('Password updated successfully', 'success');
    setCurrentPassword('');
    setNewPassword('');
  }

  return (
    <div className="flex flex-col gap-6">
      <GlassCard>
        <h3 className="font-semibold text-ink">Change password</h3>
        <form onSubmit={handlePasswordChange} className="mt-4 flex flex-col gap-4 max-w-sm">
          <Input
            label="Current password"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            autoComplete="current-password"
          />
          <Input
            label="New password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            autoComplete="new-password"
            hint="At least 8 characters"
          />
          <Button type="submit" loading={saving} className="self-start">
            Update Password
          </Button>
        </form>
      </GlassCard>

      <GlassCard className="border-red-100">
        <h3 className="font-semibold text-red-500">Delete account</h3>
        <p className="mt-1.5 text-sm text-slate">
          This permanently deletes your account and all associated data. This
          action cannot be undone.
        </p>
        {!showDeleteConfirm ? (
          <Button variant="secondary" className="mt-4 !text-red-500" onClick={() => setShowDeleteConfirm(true)}>
            Delete My Account
          </Button>
        ) : (
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <Button
              className="!bg-red-500 !bg-none"
              onClick={() => {
                showToast('Account deletion requires a server-side function with the service role key — contact support to complete this.', 'info');
                setShowDeleteConfirm(false);
              }}
            >
              Yes, delete permanently
            </Button>
            <Button variant="ghost" onClick={() => setShowDeleteConfirm(false)}>
              Cancel
            </Button>
          </div>
        )}
      </GlassCard>
    </div>
  );
}

function AudioPreferencesTab() {
  const { settings, loading, updateSettings } = useSettings();
  const { showToast } = useToast();

  if (loading || !settings) {
    return (
      <GlassCard>
        <Skeleton className="h-8 w-full mb-4" />
        <Skeleton className="h-8 w-full" />
      </GlassCard>
    );
  }

  async function handleBridgeModeChange(mode: BridgeMode) {
    const { error } = await updateSettings({ bridge_mode: mode });
    showToast(error ?? 'Bridge mode updated', error ? 'error' : 'success');
  }

  async function handleTransportChange(pref: TransportPreference) {
    const { error } = await updateSettings({ transport_preference: pref });
    showToast(error ?? 'Transport preference updated', error ? 'error' : 'success');
  }

  return (
    <GlassCard>
      <h3 className="font-semibold text-ink mb-1">Default bridge mode</h3>
      <p className="text-sm text-slate mb-4">Choose what OneEar bridges by default when it connects.</p>
      <div className="flex flex-col sm:flex-row gap-3">
        {(['media_only', 'media_and_calls'] as BridgeMode[]).map((mode) => (
          <button
            key={mode}
            onClick={() => handleBridgeModeChange(mode)}
            className={`flex-1 rounded-2xl border-2 px-4 py-3 text-left transition-colors ${
              settings.bridge_mode === mode ? 'border-violet bg-violet-50' : 'border-ink/10 bg-white/40'
            }`}
          >
            <p className="text-sm font-semibold text-ink">
              {mode === 'media_only' ? 'Media only' : 'Media + Calls'}
            </p>
            <p className="text-xs text-slate mt-0.5">
              {mode === 'media_only' ? 'Music and video only' : 'Includes call routing'}
            </p>
          </button>
        ))}
      </div>

      <h3 className="font-semibold text-ink mb-1 mt-8">Preferred transport</h3>
      <p className="text-sm text-slate mb-4">USB gives lower, more consistent latency.</p>
      <div className="flex flex-col sm:flex-row gap-3">
        {(['wifi', 'usb'] as TransportPreference[]).map((pref) => (
          <button
            key={pref}
            onClick={() => handleTransportChange(pref)}
            className={`flex-1 rounded-2xl border-2 px-4 py-3 text-left uppercase transition-colors ${
              settings.transport_preference === pref ? 'border-violet bg-violet-50' : 'border-ink/10 bg-white/40'
            }`}
          >
            <p className="text-sm font-semibold text-ink">{pref}</p>
          </button>
        ))}
      </div>
    </GlassCard>
  );
}

function NotificationsTab() {
  const { settings, loading, updateSettings } = useSettings();
  const { showToast } = useToast();

  if (loading || !settings) {
    return (
      <GlassCard>
        <Skeleton className="h-8 w-full mb-4" />
        <Skeleton className="h-8 w-full" />
      </GlassCard>
    );
  }

  return (
    <GlassCard className="divide-y divide-ink/5">
      <Toggle
        label="Email alerts"
        description="Product updates and account notices"
        checked={settings.email_alerts}
        onChange={async (checked) => {
          const { error } = await updateSettings({ email_alerts: checked });
          if (error) showToast(error, 'error');
        }}
      />
      <Toggle
        label="Connection-drop alerts"
        description="Notify me if the bridge disconnects unexpectedly"
        checked={settings.connection_alerts}
        onChange={async (checked) => {
          const { error } = await updateSettings({ connection_alerts: checked });
          if (error) showToast(error, 'error');
        }}
      />
    </GlassCard>
  );
}

function PrivacyTab() {
  const { showToast } = useToast();

  async function handleSignOutAll() {
    await supabase.auth.signOut({ scope: 'global' });
    showToast('Signed out of all devices', 'success');
  }

  return (
    <GlassCard>
      <h3 className="font-semibold text-ink">Active sessions</h3>
      <p className="mt-1.5 text-sm text-slate">
        If you notice unfamiliar activity, sign out everywhere and change your
        password immediately.
      </p>
      <Button variant="secondary" className="mt-4" onClick={handleSignOutAll}>
        Sign Out of All Devices
      </Button>
    </GlassCard>
  );
}

export default function Settings() {
  return (
    <DashboardLayout title="Settings" subtitle="Manage your account and preferences">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Tabs
          tabs={[
            { id: 'account', label: 'Account', content: <AccountTab /> },
            { id: 'audio', label: 'Audio Preferences', content: <AudioPreferencesTab /> },
            { id: 'notifications', label: 'Notifications', content: <NotificationsTab /> },
            { id: 'privacy', label: 'Privacy & Security', content: <PrivacyTab /> },
          ]}
        />
      </motion.div>
    </DashboardLayout>
  );
}
