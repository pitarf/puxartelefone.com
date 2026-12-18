'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, CheckCircle2, AlertCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { formatPhoneMask, validateBrazilianPhone, PhoneValidationResult } from '@/data/ddd-anatel';

/**
 * Dispara evento de analytics sem enviar dados pessoais (telefone, CPF, etc.).
 */
function trackEvent(eventName: string, params?: Record<string, string>) {
  if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
    (window as any).gtag('event', eventName, params || {});
  }
}

/**
 * Formulário principal da primeira dobra para conferência gratuita de formato
 * e encaminhamento seguro para as modalidades de consulta na plataforma.
 */
export default function HomeSearchBox() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const [phoneInput, setPhoneInput] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<PhoneValidationResult | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!hasStarted) {
      setHasStarted(true);
      trackEvent('phone_form_start');
    }
    const masked = formatPhoneMask(e.target.value);
    setPhoneInput(masked);
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const validation = validateBrazilianPhone(phoneInput);

      if (!validation.valid) {
        setResult(null);
        setErrorMsg(validation.errorMessage || 'Informe o DDD e o telefone completo.');
        trackEvent('phone_form_error', { error_category: validation.errorType || 'invalid' });
        return;
      }

      setResult(validation);
      trackEvent('phone_format_validated', {
        line_type: validation.lineType === 'Celular' ? 'mobile' : 'landline',
      });
    } catch {
      setErrorMsg('Não foi possível concluir a verificação agora. Tente novamente.');
      trackEvent('phone_form_error', { error_category: 'unexpected' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContinueToPlatform = () => {
    if (result?.normalizedDigits && typeof window !== 'undefined') {
      try {
        sessionStorage.setItem('puxartelefone_pending_phone', result.normalizedDigits);
      } catch {
        // Ignora erro de storage em modo privado restrito
      }
    }
    trackEvent('consultation_options_click');
    router.push('/cadastro');
  };

  const handleReset = () => {
    setResult(null);
    setErrorMsg(null);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {!result ? (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm"
        >
          <label
            htmlFor="home-phone-input"
            className="block text-sm font-semibold text-slate-800 mb-2 text-left"
          >
            Número de telefone com DDD
          </label>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              ref={inputRef}
              id="home-phone-input"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              value={phoneInput}
              onChange={handleInputChange}
              placeholder="(11) 99999-9999"
              aria-describedby={errorMsg ? 'home-phone-error' : undefined}
              className="flex-1 h-13 px-4 rounded-xl border border-slate-300 bg-white text-slate-900 text-base font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-[#1D4ED8]"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="h-13 px-6 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-base transition-colors flex items-center justify-center gap-2 shrink-0 disabled:opacity-60 cursor-pointer"
            >
              <Search className="w-5 h-5" />
              <span>Consultar número</span>
            </button>
          </div>

          <div aria-live="polite" className="min-h-[20px] mt-2 text-left">
            {errorMsg && (
              <p
                id="home-phone-error"
                className="text-sm font-medium text-red-600 flex items-center gap-1.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </p>
            )}
          </div>

          <p className="mt-1 text-sm text-slate-600 text-left">
            Confira o formato gratuitamente. Consultas pagas a partir de R$ 1,90 por módulo.
          </p>
        </form>
      ) : (
        <div
          aria-live="polite"
          className="bg-white border border-blue-200 rounded-2xl p-5 sm:p-6 shadow-sm text-left space-y-4"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-6 h-6 text-[#1D4ED8] shrink-0" />
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Número pronto para consulta
                </h2>
                <p className="text-sm text-slate-600">
                  Formato compatível com a numeração brasileira.
                </p>
              </div>
            </div>
            <span className="text-sm font-mono font-semibold text-slate-800 bg-slate-100 px-3 py-1 rounded-lg shrink-0">
              {result.formatted}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 border border-slate-200/80 rounded-xl p-4">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                DDD
              </span>
              <span className="text-sm font-bold text-slate-900">
                {result.ddd} ({result.dddInfo?.ufs.join('/')})
              </span>
            </div>
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Região de numeração
              </span>
              <span className="text-sm font-bold text-slate-900">
                {result.dddInfo?.regiao}
              </span>
            </div>
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Tipo de numeração
              </span>
              <span className="text-sm font-bold text-slate-900">
                {result.lineType}
              </span>
            </div>
          </div>

          <p className="text-sm text-slate-700">
            Para conhecer as modalidades de consulta e seus preços, continue para a plataforma.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleContinueToPlatform}
              className="w-full sm:w-auto h-12 px-6 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Ver opções de consulta</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="w-full sm:w-auto h-12 px-4 rounded-xl text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Alterar número</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
