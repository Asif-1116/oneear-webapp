import { GlassCard } from '../components/ui/GlassCard';

interface LegalPageProps {
  title: string;
  updatedAt: string;
  children: React.ReactNode;
}

export function LegalPage({ title, updatedAt, children }: LegalPageProps) {
  return (
    <div className="px-5 sm:px-8 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-ink">{title}</h1>
        <p className="mt-2 text-sm text-slate">Last updated: {updatedAt}</p>
        <GlassCard padding="lg" className="mt-8">
          <div className="prose prose-sm max-w-none text-slate leading-relaxed [&>h2]:font-display [&>h2]:text-ink [&>h2]:font-semibold [&>h2]:mt-6 [&>h2]:mb-2 [&>p]:mb-4">
            {children}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updatedAt="August 2026">
      <p>
        This is placeholder legal content. Replace this page with your actual
        Privacy Policy, ideally drafted or reviewed by counsel, before you
        launch — it should cover what data OneEar collects (account info,
        device pairing metadata, activity logs), how it's stored (Supabase,
        with row-level security scoping every user to their own data), and
        that call audio itself is never captured or stored by OneEar.
      </p>
    </LegalPage>
  );
}

export function TermsOfService() {
  return (
    <LegalPage title="Terms of Service" updatedAt="August 2026">
      <p>
        This is placeholder legal content. Replace this page with your actual
        Terms of Service before launch, covering acceptable use, subscription
        billing terms for Pro/Team plans, and liability limitations.
      </p>
    </LegalPage>
  );
}

export function ForgotPassword() {
  return (
    <LegalPage title="Reset your password" updatedAt="">
      <p>
        Password reset flow placeholder — wire this to
        `supabase.auth.resetPasswordForEmail(email)` with a form matching the
        Login page's style once you're ready to enable it.
      </p>
    </LegalPage>
  );
}
