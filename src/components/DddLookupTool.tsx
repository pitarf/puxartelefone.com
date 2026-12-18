'use client';

import React, { useState } from 'react';
import { MapPin, Search, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { DDD_DATABASE, DddInfo, validateBrazilianPhone, ANATEL_DDD_SOURCE } from '@/data/ddd-anatel';

function trackDddEvent(ddd: string) {
  if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
    (window as any).gtag('event', 'ddd_check_complete', { ddd_code: ddd });
  }
}

/**
 * Ferramenta gratuita de consulta de DDD e região de numeração (Bloco 3).
 * Compartilha a base oficial da Anatel e a lógica de normalização com o formulário principal.
 */
export default function DddLookupTool() {
  const [input, setInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DddInfo | null>(DDD_DATABASE['11']);
  const [showAllCities, setShowAllCities] = useState(false);

  const runLookup = (raw: string) => {
    const trimmed = raw.trim();
    const digits = trimmed.replace(/\D/g, '');
    setError(null);
    setShowAllCities(false);

    if (!digits) {
      setError('Informe os dois dígitos do DDD ou um telefone completo com DDD.');
      return;
    }

    // Caso 1: usuário digitou apenas 2 dígitos do DDD
    if (digits.length === 2) {
      const info = DDD_DATABASE[digits];
      if (!info) {
        setError('Confira os dois primeiros dígitos do número.');
        return;
      }
      setResult(info);
      trackDddEvent(digits);
      return;
    }

    // Caso 2: usuário digitou um telefone completo (usa mesma lógica de validação)
    const validation = validateBrazilianPhone(trimmed);
    if (!validation.valid || !validation.dddInfo) {
      setError(validation.errorMessage || 'Informe os dois dígitos do DDD ou um telefone completo.');
      return;
    }

    setResult(validation.dddInfo);
    trackDddEvent(validation.dddInfo.ddd);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runLookup(input);
  };

  const handleChipClick = (code: string) => {
    setInput(code);
    runLookup(code);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 shadow-sm">
      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <label
          htmlFor="ddd-lookup-input"
          className="block text-sm font-semibold text-slate-800 text-left"
        >
          DDD ou telefone com DDD
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="ddd-lookup-input"
            type="tel"
            inputMode="tel"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Ex.: 11 ou (11) 99999-9999"
            className="flex-1 h-12 px-4 rounded-xl border border-slate-300 bg-white text-slate-900 text-base placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-[#1D4ED8]"
          />
          <button
            type="submit"
            className="h-12 px-6 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Consultar DDD</span>
          </button>
        </div>

        {/* Chips de consulta rápida */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-medium text-slate-500">Exemplos rápidos:</span>
          {['11', '21', '31', '61'].map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => handleChipClick(code)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                result?.ddd === code
                  ? 'bg-blue-50 border-[#1D4ED8] text-[#1D4ED8]'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
              }`}
            >
              DDD {code}
            </button>
          ))}
        </div>

        <div aria-live="polite" className="min-h-[20px]">
          {error && (
            <p className="text-sm font-medium text-red-600 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </p>
          )}
        </div>
      </form>

      {result && (
        <div
          aria-live="polite"
          className="mt-5 pt-5 border-t border-slate-200/80 text-left space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#1D4ED8] shrink-0" />
              <span className="text-lg font-bold text-slate-900">DDD {result.ddd}</span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1D4ED8]">
                {result.ufs.join(' / ')}
              </span>
            </div>
            <span className="text-xs text-slate-500">
              Fonte: {ANATEL_DDD_SOURCE}
            </span>
          </div>

          <p className="text-sm sm:text-base text-slate-800">
            <strong className="font-semibold">Região de numeração:</strong> {result.regiao}.
          </p>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Principais municípios da área
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              {showAllCities
                ? result.municipios.join(', ')
                : result.municipios.slice(0, 5).join(', ')}
              {!showAllCities && result.municipios.length > 5 && ' e região.'}
            </p>
            {result.municipios.length > 5 && (
              <button
                type="button"
                onClick={() => setShowAllCities(!showAllCities)}
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
              >
                {showAllCities ? (
                  <>
                    <span>Mostrar menos</span>
                    <ChevronUp className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    <span>Ver todos os {result.municipios.length} municípios listados</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            )}
          </div>

          <p className="text-xs text-slate-500 bg-slate-50 border border-slate-200/70 rounded-xl p-3 leading-relaxed">
            O DDD indica uma área de numeração. A localização atual de uma pessoa, a operadora atual e a origem efetiva de uma chamada não podem ser confirmadas por esse código.
          </p>
        </div>
      )}
    </div>
  );
}
