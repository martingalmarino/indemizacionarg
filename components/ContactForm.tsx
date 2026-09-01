'use client';

import { useState, FormEvent } from 'react';
import { Button } from './Button';
import { Input } from './FormFields';
import { SITE_EMAIL } from '@/lib/guides';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Consulta desde calculadoralaboral.com.ar — ${name}`);
    const body = encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${SITE_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 border border-ink-100 rounded-card p-6 shadow-card bg-white">
      <Input label="Nombre" type="text" required value={name} onChange={(e) => setName(e.target.value)} />
      <Input
        label="Tu email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <div>
        <label className="block text-sm font-semibold text-ink-800 mb-1.5" htmlFor="mensaje">
          Mensaje
        </label>
        <textarea
          id="mensaje"
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-btn border border-ink-200 px-3 py-2.5 text-ink-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
      </div>
      <Button type="submit" size="lg">
        Enviar por email
      </Button>
      <p className="text-xs text-ink-400">
        Se abre tu cliente de correo hacia {SITE_EMAIL}. No almacenamos el mensaje en un servidor propio.
      </p>
    </form>
  );
}
