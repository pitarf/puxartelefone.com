import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import NavbarClient from '@/components/NavbarClient';
import Footer from '@/components/Footer';
import HomeSearchBox from '@/components/HomeSearchBox';
import DddLookupTool from '@/components/DddLookupTool';
import FaqAccordion, { FaqItem } from '@/components/FaqAccordion';
import { ANATEL_DDD_REVISION, ANATEL_DDD_SOURCE } from '@/data/ddd-anatel';
import {
  CheckCircle2,
  ShieldCheck,
  ExternalLink,
  BookOpen,
  ArrowRight,
  PhoneCall,
} from 'lucide-react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Consultar Número de Telefone e DDD Online | PuxarTelefone';
  const description =
    'Consulte números de celular e telefone fixo com DDD. Verifique o formato, confira a região e conheça as consultas disponíveis a partir de R$ 1,90.';

  return {
    title,
    description,
    alternates: {
      canonical: 'https://puxartelefone.com/',
    },
    robots: 'index, follow, max-image-preview:large',
    openGraph: {
      title,
      description,
      url: 'https://puxartelefone.com/',
      siteName: 'PuxarTelefone',
      type: 'website',
      locale: 'pt_BR',
      images: [
        {
          url: 'https://puxartelefone.com/og-image.png',
          width: 1200,
          height: 630,
          alt: 'Consultar Número de Telefone e DDD Online | PuxarTelefone',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://puxartelefone.com/og-image.png'],
    },
  };
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Como consultar um número de telefone online?',
    answer:
      'Informe o telefone com DDD no campo acima. Você poderá conferir o formato e conhecer as modalidades de pesquisa compatíveis.',
  },
  {
    question: 'Posso consultar um número de telefone gratuitamente?',
    answer:
      'A verificação inicial do formato e a consulta de DDD são gratuitas. As modalidades adicionais têm valores informados antes da contratação.',
  },
  {
    question: 'O que significa consultar ou puxar um número?',
    answer:
      'Essas expressões geralmente se referem a uma pesquisa iniciada a partir do telefone. Ela pode envolver a verificação da numeração, referências empresariais públicas ou outra modalidade devidamente autorizada.',
  },
  {
    question: 'Como saber de qual região é um DDD?',
    answer:
      'Digite os dois dígitos do DDD no conferidor. Você verá a área de numeração correspondente. Essa informação não indica onde uma pessoa está no momento.',
  },
  {
    question: 'É possível consultar um telefone fixo e um celular?',
    answer:
      'Sim, a conferência aceita os formatos comuns de telefonia fixa e móvel brasileira com DDD. Confira as condições de cada modalidade complementar.',
  },
  {
    question: 'A verificação confirma se um número de telefone está ativo?',
    answer:
      'A validação do formato analisa a estrutura da numeração. A situação de uma linha deve ser confirmada por um serviço próprio e autorizado, como o canal da operadora.',
  },
  {
    question: 'A pesquisa de telefone funciona para qualquer número?',
    answer:
      'A conferência se destina aos números brasileiros suportados. A cobertura de pesquisas complementares depende do serviço e de suas fontes.',
  },
  {
    question: 'Como consultar um telefone de empresa?',
    answer:
      'Pesquise referências públicas do contato e confira o número em canais oficiais da empresa. A ferramenta Qual Empresa Me Ligou também pode ajudar quando o número estiver contemplado pela sua base.',
  },
  {
    question: 'Quanto custa uma consulta?',
    answer:
      'A conferência do DDD e do formato é gratuita. Os módulos pagos são contratados individualmente, com valores disponíveis na plataforma antes da confirmação.',
  },
  {
    question: 'Preciso criar uma conta?',
    answer:
      'A conferência gratuita de DDD e formato pode ser utilizada sem cadastro. O acesso às modalidades pagas exige uma conta, conforme as condições do serviço.',
  },
];

export default async function Home() {
  const [settings, pricings, articles] = await Promise.all([
    prisma.systemSetting.findFirst().catch(() => null),
    prisma.modulePricing.findMany().catch(() => []),
    prisma.article
      .findMany({
        where: {
          published: true,
          OR: [{ publishedAt: null }, { publishedAt: { lte: new Date() } }],
        },
        take: 6,
        orderBy: { createdAt: 'desc' },
        select: { title: true, slug: true, metaDescription: true },
      })
      .catch(() => []),
  ]);

  // Preços reais do catálogo
  const priceTelefones = pricings.find((p) => p.id === 'telefones')?.price ?? 1.9;
  const priceDadosBasicos = pricings.find((p) => p.id === 'dados_basicos')?.price ?? 3.9;
  const priceCnpjBasico = pricings.find((p) => p.id === 'cnpj_basico')?.price ?? 3.9;
  const minModulePrice =
    pricings.length > 0 ? Math.min(...pricings.map((p) => p.price)) : 1.9;

  const formatBRL = (val: number) => `R$ ${val.toFixed(2).replace('.', ',')}`;

  const companyName = settings?.companyName || 'BRASIL SERVICOS DIGITAIS LTDA';
  const rawCnpj = settings?.companyCnpj || '51739610000142';
  const formattedCnpj =
    rawCnpj.replace(/\D/g, '').length === 14
      ? rawCnpj.replace(/\D/g, '').replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')
      : rawCnpj;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://puxartelefone.com/#website',
        url: 'https://puxartelefone.com/',
        name: 'PuxarTelefone',
        inLanguage: 'pt-BR',
        publisher: { '@id': 'https://puxartelefone.com/#organization' },
      },
      {
        '@type': 'Organization',
        '@id': 'https://puxartelefone.com/#organization',
        name: 'PuxarTelefone',
        legalName: companyName,
        url: 'https://puxartelefone.com/',
        logo: 'https://puxartelefone.com/logo.png',
      },
      {
        '@type': 'WebPage',
        '@id': 'https://puxartelefone.com/#webpage',
        url: 'https://puxartelefone.com/',
        name: 'Consultar número de telefone online',
        isPartOf: { '@id': 'https://puxartelefone.com/#website' },
        inLanguage: 'pt-BR',
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* BLOCO 1 — CABEÇALHO */}
      <NavbarClient logoUrl={settings?.logoUrl} siteTitle={settings?.siteTitle} />

      <main className="flex-1">
        {/* BLOCO 2 — PRIMEIRA DOBRA / FORMULÁRIO */}
        <section
          id="consultar-telefone"
          className="bg-gradient-to-b from-blue-50/70 to-[#F8FAFC] border-b border-slate-200/70 py-10 sm:py-16"
        >
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 text-center">
            <h1 className="text-[32px] sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight max-w-3xl mx-auto">
              Consultar número de telefone online
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Informe um número de celular ou telefone fixo com DDD para conferir sua numeração e conhecer as opções de consulta disponíveis no PuxarTelefone. Comece pelo número que você já tem.
            </p>

            <div className="mt-8">
              <HomeSearchBox />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#1D4ED8]" />
                Celulares e telefones fixos do Brasil
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#1D4ED8]" />
                Consulta avulsa
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#1D4ED8]" />
                Pagamento via Pix
              </span>
            </div>
          </div>
        </section>

        {/* BLOCO 3 — CONSULTAR DDD GRATUITAMENTE */}
        <section id="consultar-ddd" className="py-12 sm:py-16 border-b border-slate-200/70 bg-white">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Consultar DDD e conferir a região de um telefone
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                O DDD é o código de área de um telefone brasileiro. Ele permite consultar a região associada àquela numeração, uma informação útil para compreender um contato que você não reconhece. O Brasil utiliza 67 códigos DDD, distribuídos entre estados e o Distrito Federal.
              </p>
              <p className="mt-2 text-base text-slate-600 leading-relaxed">
                Digite os dois dígitos do DDD ou um telefone completo para conferir a região. A consulta de DDD é gratuita e dispensa cadastro.
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <DddLookupTool />
            </div>
          </div>
        </section>

        {/* BLOCO 4 — COMO FUNCIONA */}
        <section id="como-funciona" className="py-12 sm:py-16 border-b border-slate-200/70 bg-[#F8FAFC]">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Como consultar um número de telefone pela internet?
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Você pode iniciar uma pesquisa com o telefone completo, incluindo o DDD. O primeiro passo é conferir se ele segue um formato brasileiro. Depois, se precisar de uma consulta adicional, veja o que cada modalidade oferece e escolha apenas o serviço adequado à sua necessidade.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 text-left">
                <h3 className="text-lg font-bold text-slate-900 mb-2">1. Informe o telefone</h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  Digite um número de celular ou telefone fixo com DDD no campo de consulta.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-6 text-left">
                <h3 className="text-lg font-bold text-slate-900 mb-2">2. Confira as informações iniciais</h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  Veja o formato e a região de numeração. Essa etapa ajuda a conferir o número antes de escolher uma consulta.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-6 text-left">
                <h3 className="text-lg font-bold text-slate-900 mb-2">3. Escolha sua consulta</h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  Acesse a plataforma, confira os módulos disponíveis, seus valores e condições e prossiga quando houver finalidade autorizada.
                </p>
              </div>
            </div>

            <div className="mt-8 text-center">
              <a
                href="#consultar-telefone"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-base transition-colors"
              >
                <span>Iniciar consulta</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* BLOCO 5 — MODALIDADES E PREÇOS */}
        <section id="precos" className="py-12 sm:py-16 border-b border-slate-200/70 bg-white">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Quais consultas por telefone estão disponíveis?
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                A informação que você precisa depende do motivo da pesquisa. Use o conferidor gratuito para verificar a numeração e consulte as opções da plataforma quando precisar de uma pesquisa complementar permitida.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between text-left">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Verificação de número e DDD</h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                    Confira a estrutura do telefone, o código de área e a região de numeração.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200">
                  <p className="text-sm font-bold text-emerald-700 mb-3">Gratuito</p>
                  <a
                    href="#consultar-telefone"
                    className="block w-full text-center py-2.5 rounded-xl border border-[#1D4ED8] text-[#1D4ED8] hover:bg-blue-50 font-semibold text-sm transition-colors"
                  >
                    Conferir número
                  </a>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between text-left shadow-xs">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Pesquisa telefônica</h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                    Consulte as categorias de informação e as condições do módulo de pesquisa por telefone disponível no painel. A cobertura depende da modalidade e das fontes utilizadas.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200">
                  <p className="text-sm font-bold text-slate-900 mb-3">
                    A partir de {formatBRL(priceTelefones)}
                  </p>
                  <Link
                    href="/cadastro"
                    className="block w-full text-center py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm transition-colors"
                  >
                    Ver modalidade
                  </Link>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between text-left shadow-xs">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Consulta de referências empresariais</h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                    Pesquise referências de contatos comerciais disponíveis publicamente, quando a modalidade correspondente estiver disponível. Confirme os dados importantes nos canais oficiais da empresa.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200">
                  <p className="text-sm font-bold text-slate-900 mb-3">
                    Módulo básico: {formatBRL(priceCnpjBasico)}
                  </p>
                  <Link
                    href="/cadastro"
                    className="block w-full text-center py-2.5 rounded-xl border border-slate-300 text-slate-800 hover:bg-slate-50 font-semibold text-sm transition-colors"
                  >
                    Ver opções
                  </Link>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between text-left shadow-xs">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Consulta cadastral autorizada</h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                    Conheça as modalidades disponíveis para consultar dados próprios ou realizar verificações devidamente autorizadas. O escopo, o preço e as condições devem ser apresentados antes da contratação.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200">
                  <p className="text-sm font-bold text-slate-900 mb-3">
                    Dados básicos: {formatBRL(priceDadosBasicos)}
                  </p>
                  <Link
                    href="/cadastro"
                    className="block w-full text-center py-2.5 rounded-xl border border-slate-300 text-slate-800 hover:bg-slate-50 font-semibold text-sm transition-colors"
                  >
                    Conhecer consulta
                  </Link>
                </div>
              </div>
            </div>

            {/* Subseção Quanto custa */}
            <div className="mt-12 bg-blue-50/70 border border-blue-200/80 rounded-2xl p-6 sm:p-8 text-center max-w-4xl mx-auto">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Quanto custa consultar um telefone?
              </h2>
              <p className="mt-3 text-base text-slate-700 leading-relaxed">
                No PuxarTelefone, a conferência do formato e do DDD pode ser feita gratuitamente. As pesquisas pagas são contratadas por módulo, com preço informado antes da confirmação. Você escolhe a modalidade que atende à sua necessidade.
              </p>
              <p className="mt-4 text-lg font-bold text-[#1D4ED8]">
                Consultas a partir de {formatBRL(minModulePrice)} por módulo.
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Adicione saldo via Pix e utilize suas consultas conforme a necessidade, com pagamento avulso e sem mensalidade obrigatória. Em caso de ausência de resultado na modalidade, o saldo não é debitado.
              </p>
              <div className="mt-6">
                <Link
                  href="/cadastro"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm transition-colors"
                >
                  <span>Conferir valores e modalidades</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 6 — PESQUISA REVERSA */}
        <section className="py-12 sm:py-16 border-b border-slate-200/70 bg-[#F8FAFC]">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-left">
              O que é uma consulta reversa de telefone?
            </h2>
            <div className="mt-4 space-y-4 text-base text-slate-700 leading-relaxed text-left">
              <p>
                Uma pesquisa reversa começa pelo número de telefone. Ela pode ajudar a encontrar referências públicas associadas à numeração, como um contato comercial divulgado em canais oficiais, ou a conferir informações relacionadas a uma consulta que você está autorizado a realizar.
              </p>
              <p>
                Imagine que uma empresa tenha ligado oferecendo um serviço e você queira confirmar se o contato é legítimo. Você pode começar verificando o DDD, depois pesquisar o telefone em fontes públicas e comparar as informações com o site oficial da organização.
              </p>
              <p>
                Um telefone pode mudar de usuário, ser portado ou aparecer como identificador de uma chamada falsificada. Por isso, a confirmação depende de fontes confiáveis e atualizadas.
              </p>
            </div>

            <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 text-left">
              <h3 className="text-lg font-bold text-slate-900">
                Posso consultar um número de celular ou telefone fixo?
              </h3>
              <p className="mt-2 text-base text-slate-600 leading-relaxed">
                Sim. A ferramenta de conferência trabalha com formatos nacionais de celular e telefone fixo. Informe o DDD e os dígitos completos. A disponibilidade das modalidades complementares depende do tipo de consulta e das informações efetivamente acessíveis.
              </p>
              <div className="mt-4">
                <a
                  href="#consultar-telefone"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:underline"
                >
                  <span>Consultar um número</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 7 — NÚMERO DESCONHECIDO */}
        <section className="py-12 sm:py-16 border-b border-slate-200/70 bg-white">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <div className="max-w-3xl text-left mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Recebeu uma ligação de um número desconhecido?
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Antes de retornar uma chamada que você não reconhece, vale conferir o número. Um contato que aparece no visor pode pertencer a um atendimento comercial, uma ligação legítima ou uma tentativa de fraude. A análise de algumas informações ajuda a decidir como agir.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left">
                <h3 className="text-lg font-bold text-slate-900 mb-2">Confira a numeração</h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  Use o DDD e o formato do telefone para entender a região de numeração e verificar se os dígitos seguem um padrão compatível.
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left">
                <h3 className="text-lg font-bold text-slate-900 mb-2">Verifique contatos empresariais</h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  Se alguém se apresentar como funcionário de uma empresa, procure o telefone nos canais oficiais. O serviço{' '}
                  <a
                    href="https://qualempresameligou.com.br/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1D4ED8] font-medium hover:underline inline-flex items-center gap-1"
                  >
                    Qual Empresa Me Ligou
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  , operado pela ABR Telecom e associado à iniciativa da Anatel, também pode auxiliar na consulta de números registrados em nome de empresas.
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left">
                <h3 className="text-lg font-bold text-slate-900 mb-2">Proteja seus dados</h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  Se uma chamada solicitar senha, código de verificação ou transferência de dinheiro, confirme a solicitação por um canal oficial que você já conhece. O identificador de chamadas pode ser falsificado.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#consultar-telefone"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Pesquisar número</span>
              </a>
              <Link
                href="/blog/numero-desconhecido-ligando-como-verificar-com-seguranca"
                className="text-sm font-semibold text-[#1D4ED8] hover:underline"
              >
                Ler guia: Número desconhecido ligando — como verificar com segurança
              </Link>
            </div>
          </div>
        </section>

        {/* BLOCO 8 — GUIA PRÁTICO DE TELEFONES */}
        <section className="py-12 sm:py-16 border-b border-slate-200/70 bg-[#F8FAFC]">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 max-w-4xl text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Como verificar o formato de um número de telefone brasileiro?
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed">
              A numeração nacional combina o DDD, formado por dois dígitos, com o número do telefone. No formato comum brasileiro, celulares têm nove dígitos após o DDD e os telefones fixos têm oito. O código +55 pode aparecer antes do DDD quando o telefone está no formato internacional.
            </p>

            <div className="mt-6 overflow-x-auto bg-white border border-slate-200 rounded-2xl">
              <table className="w-full text-left text-sm sm:text-base">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                  <tr>
                    <th className="px-4 py-3.5 font-bold">Tipo de telefone</th>
                    <th className="px-4 py-3.5 font-bold">Estrutura</th>
                    <th className="px-4 py-3.5 font-bold">Exemplo de formato mascarado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  <tr>
                    <td className="px-4 py-3.5 font-medium">Celular</td>
                    <td className="px-4 py-3.5">DDD + nove dígitos</td>
                    <td className="px-4 py-3.5 font-mono">(11) 9XXXX-XXXX</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-medium">Fixo</td>
                    <td className="px-4 py-3.5">DDD + oito dígitos</td>
                    <td className="px-4 py-3.5 font-mono">(21) XXXX-XXXX</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-medium">Formato internacional brasileiro</td>
                    <td className="px-4 py-3.5">+55 + DDD + número</td>
                    <td className="px-4 py-3.5 font-mono">+55 (11) 9XXXX-XXXX</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-5 text-base text-slate-700 leading-relaxed">
              A conferência de formato ajuda a detectar erros de digitação. Para confirmar a titularidade de uma linha própria ou sua situação, procure também os canais autorizados da operadora. A estrutura numérica, por si só, informa apenas a compatibilidade com o padrão de numeração.
            </p>

            <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-slate-900">
                Como pesquisar ou puxar um número de telefone?
              </h3>
              <p className="mt-2 text-base text-slate-600 leading-relaxed">
                Quando você tem um telefone completo e deseja pesquisar referências disponíveis, comece pela verificação da numeração. Depois, utilize uma modalidade apropriada à finalidade da consulta. Se a dúvida for somente a região associada ao telefone, o conferidor de DDD já pode ajudar.
              </p>
              <div className="mt-4">
                <a
                  href="#consultar-telefone"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:underline"
                >
                  <span>Verificar telefone</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 9 — CENTRAL DE CONTEÚDOS */}
        <section className="py-12 sm:py-16 border-b border-slate-200/70 bg-white">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <div className="max-w-3xl text-left mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Guias e ferramentas para consultar telefones
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Entenda como identificar a estrutura de um número brasileiro, interpretar códigos DDD, conferir contatos de empresas e agir diante de ligações inesperadas.
              </p>
            </div>

            {articles.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/blog/${article.slug}`}
                    className="group bg-slate-50 hover:bg-white border border-slate-200 hover:border-[#1D4ED8]/50 rounded-2xl p-6 transition-all flex flex-col justify-between text-left"
                  >
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] mb-2">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Guia de telefonia</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-[#1D4ED8] transition-colors">
                        {article.title}
                      </h3>
                      {article.metaDescription && (
                        <p className="mt-2 text-sm text-slate-600 line-clamp-3 leading-relaxed">
                          {article.metaDescription}
                        </p>
                      )}
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#1D4ED8]">
                      Ler guia <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                ))}
              </div>
            )}

            <div className="mt-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 text-slate-800 hover:bg-slate-50 font-semibold text-sm transition-colors"
              >
                <span>Ver todos os guias</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* BLOCO 10 — SOBRE E CONFIANÇA */}
        <section className="py-12 sm:py-16 border-b border-slate-200/70 bg-[#F8FAFC]">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 max-w-4xl text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Sobre o PuxarTelefone
            </h2>
            <div className="mt-4 space-y-4 text-base text-slate-700 leading-relaxed">
              <p>
                O PuxarTelefone reúne ferramentas de conferência de números brasileiros e modalidades de consulta disponíveis na plataforma. A proposta é tornar a pesquisa mais clara: você começa pelo número, confere as informações iniciais e escolhe o serviço adequado, com condições de contratação apresentadas antes do pagamento.
              </p>
              <p>
                A ferramenta de DDD e a validação de formato trabalham com informações de numeração. Consultas adicionais dependem das fontes acessíveis, da finalidade permitida e das condições de cada modalidade.
              </p>
            </div>

            <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-3 text-sm text-slate-700">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-base">
                <ShieldCheck className="w-5 h-5 text-[#1D4ED8]" />
                <span>Transparência e Atendimento</span>
              </div>
              <p>
                <strong>Empresa responsável:</strong> {companyName} — CNPJ {formattedCnpj}
              </p>
              <p>
                <strong>Base de DDD:</strong> {ANATEL_DDD_SOURCE} (revisão: {ANATEL_DDD_REVISION})
              </p>
              <p>
                <strong>Política de cobrança:</strong> Pagamento avulso por módulo escolhido; não há cobrança quando a modalidade não retorna resultado.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 font-semibold text-[#1D4ED8]">
                <Link href="/contato" className="hover:underline">Suporte e Contato</Link>
                <Link href="/termos" className="hover:underline">Termos de Uso</Link>
                <Link href="/politica-de-privacidade" className="hover:underline">Política de Privacidade</Link>
                <Link href="/protecao-de-dados" className="hover:underline">Solicitações LGPD</Link>
              </div>
            </div>

            <p className="mt-5 text-base text-slate-700">
              Precisa de ajuda para escolher uma consulta? Entre em contato com o suporte e confira as condições antes de contratar.
            </p>
          </div>
        </section>

        {/* BLOCO 11 — PERGUNTAS FREQUENTES */}
        <section id="faq" className="py-12 sm:py-16 border-b border-slate-200/70 bg-white">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-left mb-8">
              Perguntas frequentes sobre consulta de telefone
            </h2>
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </section>

        {/* BLOCO 12 — CTA FINAL */}
        <section className="py-14 sm:py-16 bg-blue-50/70">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 text-center max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Comece sua consulta de telefone
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed">
              Tenha em mãos o número com DDD. Confira a numeração e conheça os serviços disponíveis para a sua necessidade.
            </p>
            <div className="mt-6">
              <a
                href="#consultar-telefone"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-base transition-colors"
              >
                <span>Consultar número</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Verificação inicial gratuita • Consultas a partir de {formatBRL(minModulePrice)} por módulo.
            </p>
          </div>
        </section>
      </main>

      <Footer logoUrl={settings?.logoUrl} />
    </div>
  );
}
