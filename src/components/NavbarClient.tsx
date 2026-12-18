'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

interface NavbarClientProps {
  logoUrl?: string | null;
  siteTitle?: string | null;
  menuPages?: { title: string; slug: string }[];
}

/**
 * Cabeçalho principal das páginas públicas do PuxarTelefone.
 * Inclui navegação por âncoras da Home, acesso ao Blog e botões de Entrar / Criar conta.
 */
export default function NavbarClient({ logoUrl }: NavbarClientProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const safeLogo = logoUrl && !logoUrl.includes('canva.com') ? logoUrl : '/logo.webp';

  const navItems = [
    { label: 'Consultar telefone', href: '/#consultar-telefone' },
    { label: 'Consultar DDD', href: '/#consultar-ddd' },
    { label: 'Como funciona', href: '/#como-funciona' },
    { label: 'Preços', href: '/#precos' },
    { label: 'Blog', href: '/blog' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <img
            src={safeLogo}
            alt="PuxarTelefone"
            width={32}
            height={32}
            className="w-8 h-8 rounded-lg object-contain"
          />
          <span className="text-xl font-black tracking-tight text-slate-900">
            puxar<span className="text-[#1D4ED8]">telefone</span>
          </span>
        </Link>

        {/* Navegação Desktop */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Ações Desktop */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <Link
            href="/login"
            className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-[#1D4ED8] transition-colors"
          >
            Entrar
          </Link>
          <Link
            href="/cadastro"
            className="px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold transition-colors shadow-xs"
          >
            Criar conta
          </Link>
        </div>

        {/* Botão Menu Mobile */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            href="/login"
            className="px-3 py-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
          >
            Entrar
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          <nav aria-label="Navegação mobile" className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-base font-medium text-slate-800 hover:bg-slate-50 hover:text-[#1D4ED8]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/cadastro"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3 rounded-xl bg-[#1D4ED8] text-white font-semibold text-sm"
            >
              Criar conta
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
