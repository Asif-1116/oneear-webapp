import { useEffect, useRef, useState, type FormEvent, type ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import { Camera, Loader2 } from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { GlassCard } from '../components/ui/GlassCard';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Skeleton } from '../components/ui/Skeleton';
import { useProfile } from '../hooks/useProfile';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const PLAN_LABELS: Record<string, string> = { free: 'Free', pro: 'Pro', team: 'Team' };

export default function Profile() {
  const { user } = useAuth();
  const { profile, loading, updateProfile, uploadAvatar } = useProfile();
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState('');
  const [bio, setBio] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name ?? '');
      setBio(profile.bio ?? '');
    }
  }, [profile]);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    const { error } = await updateProfile({ full_name: fullName.trim(), bio: bio.trim() });
    setSaving(false);
    showToast(error ?? 'Profile updated', error ? 'error' : 'success');
  }

  async function handleAvatarChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const { error } = await uploadAvatar(file);
    setUploading(false);
    showToast(error ?? 'Avatar updated', error ? 'error' : 'success');
  }

  const initials = fullName
    ? fullName.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
    : user?.email?.[0].toUpperCase() ?? 'U';

  return (
    <DashboardLayout title="Profile" subtitle="Manage your personal information">
      <div className="mx-auto max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <GlassCard padding="lg">
            <div className="flex items-center gap-5">
              <div className="relative">
                {profile?.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt="Your avatar"
                    className="h-20 w-20 rounded-full object-cover shadow-glass"
                  />
                ) : (
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-gradient text-xl font-semibold text-white shadow-glass">
                    {initials}
                  </span>
                )}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-glass border border-ink/10 text-slate hover:text-violet transition-colors"
                  aria-label="Change avatar"
                >
                  {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleAvatarChange}
                />
              </div>
              <div>
                {loading ? (
                  <Skeleton className="h-6 w-32" />
                ) : (
                  <p className="font-display font-semibold text-lg text-ink">{fullName || 'Your name'}</p>
                )}
                <p className="text-sm text-slate">{user?.email}</p>
                <div className="mt-2">
                  <Badge>{PLAN_LABELS[profile?.plan ?? 'free']} plan</Badge>
                </div>
              </div>
            </div>

            <form onSubmit={handleSave} className="mt-8 flex flex-col gap-5">
              {loading ? (
                <>
                  <Skeleton className="h-11 w-full" />
                  <Skeleton className="h-24 w-full" />
                </>
              ) : (
                <>
                  <Input label="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="bio" className="text-sm font-medium text-ink">
                      Bio
                    </label>
                    <textarea
                      id="bio"
                      rows={4}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="Tell us a little about how you use OneEar"
                      className="input-field resize-none"
                    />
                  </div>
                </>
              )}
              <Button type="submit" loading={saving} className="self-start">
                Save Changes
              </Button>
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
