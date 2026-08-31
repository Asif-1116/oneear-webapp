import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Logo } from '../components/icons/Logo';
import { GlassCard } from '../components/ui/GlassCard';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

interface FormState {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const initialState: FormState = { fullName: '', email: '', password: '', confirmPassword: '' };

export default function Register() {
  const [form, setForm] = useState<FormState>(initialState);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState | 'agreed', string>>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { signUp } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  function validate(): boolean {
    const newErrors: typeof errors = {};
    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (form.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    if (form.password !== form.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!agreed) newErrors.agreed = 'You must agree to the terms to continue';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function updateField(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    const { error } = await signUp(form.email.trim(), form.password, form.fullName.trim());
    setLoading(false);

    if (error) {
      showToast(error, 'error');
      return;
    }

    setSubmitted(true);
    showToast('Account created — check your email to verify.', 'success');
  }

  if (submitted) {
    return (
      <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center px-5 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md text-center">
          <GlassCard padding="lg">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-gradient text-white text-2xl">
              ✓
            </div>
            <h1 className="font-display text-xl font-bold text-ink">Check your inbox</h1>
            <p className="mt-2 text-sm text-slate leading-relaxed">
              We sent a verification link to <strong>{form.email}</strong>. Confirm
              your email, then log in to reach your dashboard.
            </p>
            <Button fullWidth className="mt-6" onClick={() => navigate('/login')}>
              Go to Login
            </Button>
          </GlassCard>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center px-5 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="flex justify-center mb-8">
          <Link to="/">
            <Logo className="h-11 w-11" />
          </Link>
        </div>

        <GlassCard padding="lg">
          <h1 className="font-display text-2xl font-bold text-ink text-center">Create your account</h1>
          <p className="mt-1.5 text-sm text-slate text-center">Start bridging your audio in minutes</p>

          <form onSubmit={handleSubmit} noValidate className="mt-7 flex flex-col gap-5">
            <Input
              label="Full name"
              autoComplete="name"
              value={form.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              error={errors.fullName}
            />
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              error={errors.email}
            />
            <Input
              label="Password"
              type="password"
              autoComplete="new-password"
              value={form.password}
              onChange={(e) => updateField('password', e.target.value)}
              error={errors.password}
              hint="At least 8 characters"
            />
            <Input
              label="Confirm password"
              type="password"
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={(e) => updateField('confirmPassword', e.target.value)}
              error={errors.confirmPassword}
            />

            <div>
              <label className="flex items-start gap-2.5 text-sm text-slate">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => {
                    setAgreed(e.target.checked);
                    if (errors.agreed) setErrors((prev) => ({ ...prev, agreed: undefined }));
                  }}
                  className="mt-0.5 h-4 w-4 rounded border-ink/20 text-violet focus:ring-violet/30"
                />
                <span>
                  I agree to the{' '}
                  <Link to="/terms" className="font-medium text-violet hover:underline">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy" className="font-medium text-violet hover:underline">
                    Privacy Policy
                  </Link>
                </span>
              </label>
              {errors.agreed && (
                <p className="mt-1.5 text-xs font-medium text-red-500" role="alert">
                  {errors.agreed}
                </p>
              )}
            </div>

            <Button type="submit" loading={loading} fullWidth>
              Create Account
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-slate">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-violet hover:underline">
              Log in
            </Link>
          </p>
        </GlassCard>
      </motion.div>
    </div>
  );
}
