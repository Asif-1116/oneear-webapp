import { motion } from 'framer-motion';
import { Smartphone, Laptop, Gauge, Radio, Clock } from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { GlassCard } from '../components/ui/GlassCard';
import { Skeleton } from '../components/ui/Skeleton';
import { Badge } from '../components/ui/Badge';
import { useAuth } from '../context/AuthContext';
import { useDevices } from '../hooks/useDevices';
import { useActivity } from '../hooks/useActivity';

function timeAgo(dateString: string): string {
  const diffMs = Date.now() - new Date(dateString).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default function Dashboard() {
  const { user } = useAuth();
  const { devices, loading: devicesLoading } = useDevices();
  const { activity, loading: activityLoading } = useActivity(8);

  const connectedCount = devices.filter((d) => d.status === 'connected').length;
  const firstName = (user?.user_metadata?.full_name as string | undefined)?.split(' ')[0];

  const overviewCards = [
    {
      icon: Smartphone,
      label: 'Connected Devices',
      value: devicesLoading ? null : `${connectedCount}/${devices.length || 0}`,
    },
    { icon: Gauge, label: 'Current Latency', value: connectedCount > 0 ? '48ms' : '—' },
    {
      icon: Radio,
      label: 'Bridge Status',
      value: connectedCount > 0 ? 'Active' : 'Idle',
    },
    { icon: Clock, label: "This Week's Streaming", value: '6.2 hrs' },
  ];

  return (
    <DashboardLayout title={firstName ? `Welcome back, ${firstName}` : 'Overview'} subtitle="Here's your bridge status at a glance">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {overviewCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            <GlassCard>
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                <card.icon className="h-5 w-5" />
              </span>
              {card.value === null ? (
                <Skeleton className="mt-4 h-7 w-16" />
              ) : (
                <p className="mt-4 font-display text-2xl font-bold text-ink">{card.value}</p>
              )}
              <p className="mt-1 text-sm text-slate">{card.label}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
          <GlassCard padding="lg">
            <h2 className="font-display font-semibold text-lg text-ink">Your devices</h2>
            <div className="mt-5 flex flex-col gap-3">
              {devicesLoading &&
                [1, 2].map((i) => <Skeleton key={i} className="h-16 w-full" />)}

              {!devicesLoading && devices.length === 0 && (
                <div className="rounded-2xl border border-dashed border-ink/15 p-8 text-center">
                  <p className="text-sm text-slate">
                    No devices paired yet. Install the OneEar app on your phone to
                    get started.
                  </p>
                </div>
              )}

              {!devicesLoading &&
                devices.map((device) => (
                  <div
                    key={device.id}
                    className="flex items-center justify-between rounded-2xl bg-white/50 px-4 py-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
                        {device.device_type === 'phone' ? (
                          <Smartphone className="h-5 w-5 text-violet" />
                        ) : (
                          <Laptop className="h-5 w-5 text-teal-600" />
                        )}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-ink">{device.device_name}</p>
                        <p className="text-xs text-slate capitalize">{device.device_type}</p>
                      </div>
                    </div>
                    <Badge variant={device.status === 'connected' ? 'success' : 'muted'}>
                      {device.status}
                    </Badge>
                  </div>
                ))}
            </div>
          </GlassCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.28 }}>
          <GlassCard padding="lg" className="h-full">
            <h2 className="font-display font-semibold text-lg text-ink">Recent activity</h2>
            <div className="mt-5 flex flex-col gap-4">
              {activityLoading &&
                [1, 2, 3].map((i) => <Skeleton key={i} className="h-10 w-full" />)}

              {!activityLoading && activity.length === 0 && (
                <p className="text-sm text-slate">No activity yet.</p>
              )}

              {!activityLoading &&
                activity.map((entry) => (
                  <div key={entry.id} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal" />
                    <div className="flex-1">
                      <p className="text-sm text-ink">{entry.description}</p>
                      <p className="text-xs text-slate mt-0.5">{timeAgo(entry.created_at)}</p>
                    </div>
                  </div>
                ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
