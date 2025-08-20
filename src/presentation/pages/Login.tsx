import React, { useState } from 'react';
import type { Authentication } from '@/domain/usecases/Authentication';
import type { Validation } from '@/presentation/protocols/validation';
import TextInput from '@/presentation/components/TextInput';
import { Link } from 'react-router-dom';
import LoadingIndicator from '../components/LoadingIndicator';

type Props = {
  authentication: Authentication;
  validation: Validation;
};

export function Login({ authentication, validation }: Props) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [loading, setLoading] = useState(false);
  const [welcome, setWelcome] = useState<string | null>(null);

  const handleChange = (field: 'email' | 'password', value: string) => {
    const next = { ...form, [field]: value };
    setForm(next);
    setErrors((prev) => ({ ...prev, [field]: validation.validate(field, next) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailError = validation.validate('email', form);
    const passwordError = validation.validate('password', form);
    setErrors({ email: emailError, password: passwordError });
    if (emailError || passwordError) return;

    try {
      setLoading(true);
      const account = await authentication.auth(form);
      setWelcome(`Bem-vindo, ${account.name}!`);
      setErrors({});
    } catch (err: any) {
      setWelcome(null);
      setErrors((prev) => ({ ...prev, submit: err?.message ?? 'Falha no login' }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-2xl font-semibold text-slate-800 text-center mb-6">Acesso</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <TextInput
            label="E-mail"
            type="email"
            value={form.email}
            onChange={(v) => handleChange('email', v)}
            placeholder="voce@exemplo.com"
            error={errors.email ?? undefined}
            disabled={loading}
            autoFocus
          />

          <TextInput
            label="Senha"
            type="password"
            value={form.password}
            onChange={(v) => handleChange('password', v)}
            placeholder="••••••"
            error={errors.password ?? undefined}
            disabled={loading}
          />

          {errors.submit && <div className="text-sm text-red-600 mt-2">{errors.submit}</div>}
          {welcome && <div className="text-sm text-green-700 mt-2">{welcome}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl py-3 font-medium bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed transition"
          >
            {loading ? 'Entrando…' : 'Entrar'}
          </button>
        </form>

        <p className="text-xs text-slate-500 text-center mt-6">
          Não tem conta? <Link to="/register" className="text-slate-900 underline">Registre-se</Link>
        </p>
        {loading && <LoadingIndicator/>}

      </div>
    </div>
  );
}