import React, { useState } from 'react';
import type { Register } from '@/domain/usecases/Register';
import type { Validation } from '@/presentation/protocols/validation';
import TextInput from '@/presentation/components/TextInput';
import { Link } from 'react-router-dom';

type Props = { register: Register; validation: Validation };

export function RegisterPage({ register, validation }: Props) {
  const [form, setForm] = useState({ name: '', email: '', password: '', passwordConfirmation: '' });
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handle = (field: keyof typeof form, value: string) => {
    const next = { ...form, [field]: value };
    setForm(next);
    setErrors((p) => ({ ...p, [field]: validation.validate(field as string, next) }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fieldErrors: Record<string, string | null> = {};
    (Object.keys(form) as (keyof typeof form)[]).forEach(
      (f) => (fieldErrors[f] = validation.validate(f as string, form))
    );
    setErrors(fieldErrors);
    if (Object.values(fieldErrors).some(Boolean)) return;

    try {
      setLoading(true);
      await register.create({ name: form.name, email: form.email, password: form.password });
      setDone(true);
    } catch (err: any) {
      setErrors((p) => ({ ...p, submit: err?.message ?? 'Erro ao registrar' }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-2xl font-semibold text-slate-800 text-center mb-6">Criar conta</h1>

        {done ? (
          <div className="text-center space-y-4">
            <p className="text-green-700">Conta criada com sucesso! Você já pode fazer login.</p>
            <Link className="text-slate-900 underline" to="/login">Ir para Login</Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <TextInput label="Nome" value={form.name} onChange={(v) => handle('name', v)} error={errors.name ?? undefined} />
            <TextInput label="E-mail" type="email" value={form.email} onChange={(v) => handle('email', v)} error={errors.email ?? undefined} />
            <TextInput label="Senha" type="password" value={form.password} onChange={(v) => handle('password', v)} error={errors.password ?? undefined} />
            <TextInput label="Confirmar senha" type="password" value={form.passwordConfirmation} onChange={(v) => handle('passwordConfirmation', v)} error={errors.passwordConfirmation ?? undefined} />

            {errors.submit && <div className="text-sm text-red-600 mt-2">{errors.submit}</div>}

            <button type="submit" disabled={loading} className="w-full rounded-xl py-3 font-medium bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-60 transition">
              {loading ? 'Enviando…' : 'Registrar'}
            </button>
          </form>
        )}

        <p className="text-xs text-slate-500 text-center mt-6">
          Já possui conta? <Link to="/login" className="text-slate-900 underline">Entrar</Link>
        </p>
      </div>
    </div>
  );
}
