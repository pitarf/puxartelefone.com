import Link from 'next/link';
import { prisma } from '@/lib/prisma';

interface FooterProps {
  logoUrl?: string | null;
}

/**
 * Rodapé institucional do PuxarTelefone com identificação da empresa responsável,
 * links úteis de telefonia/DDD, páginas institucionais e canais reais de atendimento.
 */
export default async function Footer({ logoUrl }: FooterProps) {
  let companyName = 'BRASIL SERVICOS DIGITAIS LTDA';
  let companyCnpj = '51.739.610/0001-42';
  let companyEmail = 'brasiltda2012@gmail.com';
  let supportWhatsapp = '5511997501331';

  try {
    const settings = await prisma.systemSetting.findFirst({
      select: {
        companyName: true,
        companyCnpj: true,
        companyEmail: true,
        supportWhatsapp: true,
      },
    });
    if (settings?.companyName) companyName = settings.companyName;
    if (settings?.companyCnpj) {
      const digits = settings.companyCnpj.replace(/\D/g, '');
      if (digits.length === 14) {
        companyCnpj = digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5');
      } else {
        companyCnpj = settings.companyCnpj;
      }
    }
    if (settings?.companyEmail) companyEmail = settings.companyEmail;
    if (settings?.supportWhatsapp) supportWhatsapp = settings.supportWhatsapp.replace(/\D/g, '');
  } catch {
    // Mantém fallback seguro em caso de erro de leitura
  }

  const safeLogo = logoUrl && !logoUrl.includes('canva.com') ? logoUrl : '/logo.webp';

  return (
    <footer className="bg-slate-50 border-t border-slate-200 text-slate-600">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-200">
          {/* Marca e descrição */}
          <div className="space-y-3 text-left">
            <Link href="/" className="flex items-center gap-2.5">
              <img
                src={safeLogo}
                alt="PuxarTelefone"
                width={28}
                height={28}
                className="w-7 h-7 rounded-lg object-contain"
              />
              <span className="text-lg font-black tracking-tight text-slate-900">
                puxar<span className="text-[#1D4ED8]">telefone</span>
              </span>
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed">
              Plataforma especializada em conferência de números brasileiros, consulta de DDD e modalidades de pesquisa telefônica e cadastral autorizada.
            </p>
          </div>

          {/* Consultas e Ferramentas */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Consultas e DDD
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#consultar-telefone" className="hover:text-[#1D4ED8] transition-colors">
                  Consultar número de telefone
                </Link>
              </li>
              <li>
                <Link href="/#consultar-ddd" className="hover:text-[#1D4ED8] transition-colors">
                  Consultar DDD gratuitamente
                </Link>
              </li>
              <li>
                <Link href="/#precos" className="hover:text-[#1D4ED8] transition-colors">
                  Modalidades e preços
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#1D4ED8] transition-colors">
                  Guias e artigos de telefonia
                </Link>
              </li>
            </ul>
          </div>

          {/* Institucional e LGPD */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Institucional e LGPD
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/sobre" className="hover:text-[#1D4ED8] transition-colors">
                  Sobre o PuxarTelefone
                </Link>
              </li>
              <li>
                <Link href="/termos" className="hover:text-[#1D4ED8] transition-colors">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidade" className="hover:text-[#1D4ED8] transition-colors">
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link href="/protecao-de-dados" className="hover:text-[#1D4ED8] transition-colors">
                  Proteção de Dados (LGPD)
                </Link>
              </li>
              <li>
                <Link href="/politica-de-cookies" className="hover:text-[#1D4ED8] transition-colors">
                  Política de Cookies
                </Link>
              </li>
            </ul>
          </div>

          {/* Atendimento */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Atendimento
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/contato" className="hover:text-[#1D4ED8] transition-colors">
                  Fale Conosco / Suporte
                </Link>
              </li>
              <li>
                <a href={`mailto:${companyEmail}`} className="hover:text-[#1D4ED8] transition-colors break-all">
                  {companyEmail}
                </a>
              </li>
              {supportWhatsapp && (
                <li>
                  <a
                    href={`https://wa.me/${supportWhatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    WhatsApp de suporte
                  </a>
                </li>
              )}
              <li>
                <Link href="/login" className="hover:text-[#1D4ED8] transition-colors">
                  Acessar minha conta
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} PuxarTelefone — {companyName} (CNPJ: {companyCnpj}). Todos os direitos reservados.
          </p>
          <p className="max-w-xl md:text-right">
            As consultas adicionais dependem das fontes acessíveis, da finalidade permitida e das condições de cada modalidade. Não exibimos dados pessoais de usuários em páginas públicas.
          </p>
        </div>
      </div>
    </footer>
  );
}
