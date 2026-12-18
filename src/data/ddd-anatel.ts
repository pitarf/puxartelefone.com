/**
 * Base oficial de Códigos Nacionais (DDD) no Brasil — Fonte: Anatel (Plano de Numeração Brasileiro).
 * Contém todos os 67 códigos DDD vigentes, suas Unidades Federativas (UFs),
 * descrição regional e principais municípios de abrangência.
 * Última revisão da base: Dezembro de 2026.
 */

export interface DddInfo {
  ddd: string;
  ufs: string[];
  regiao: string;
  municipios: string[];
}

export const ANATEL_DDD_REVISION = 'Dezembro de 2026';
export const ANATEL_DDD_SOURCE = 'Anatel — Plano Geral de Códigos Nacionais (PGCN)';

export const DDD_DATABASE: Record<string, DddInfo> = {
  '11': { ddd: '11', ufs: ['SP'], regiao: 'São Paulo e municípios da Região Metropolitana e arredores', municipios: ['São Paulo', 'Guarulhos', 'São Bernardo do Campo', 'Santo André', 'Osasco', 'Jundiaí', 'Barueri', 'Mogi das Cruzes', 'Diadema', 'Mauá', 'Cotia', 'Suzano', 'Itu', 'Atibaia', 'Bragança Paulista'] },
  '12': { ddd: '12', ufs: ['SP'], regiao: 'Vale do Paraíba e Litoral Norte de São Paulo', municipios: ['São José dos Campos', 'Taubaté', 'Jacareí', 'Pindamonhangaba', 'Guaratinguetá', 'Caraguatatuba', 'Ubatuba', 'São Sebastião', 'Cruzeiro', 'Lorena'] },
  '13': { ddd: '13', ufs: ['SP'], regiao: 'Baixada Santista e Vale do Ribeira (SP)', municipios: ['Santos', 'São Vicente', 'Guarujá', 'Praia Grande', 'Cubatão', 'Itanhaém', 'Peruíbe', 'Registro', 'Bertioga'] },
  '14': { ddd: '14', ufs: ['SP'], regiao: 'Centro-Oeste Paulista (Bauru, Marília, Botucatu e região)', municipios: ['Bauru', 'Marília', 'Botucatu', 'Jaú', 'Assis', 'Ourinhos', 'Avaré', 'Lençóis Paulista', 'Lins'] },
  '15': { ddd: '15', ufs: ['SP'], regiao: 'Região de Sorocaba e Itapetininga (SP)', municipios: ['Sorocaba', 'Itapetininga', 'Votorantim', 'Tatuí', 'Itapeva', 'Boituva', 'Porto Feliz'] },
  '16': { ddd: '16', ufs: ['SP'], regiao: 'Região de Ribeirão Preto, São Carlos e Araraquara (SP)', municipios: ['Ribeirão Preto', 'São Carlos', 'Araraquara', 'Franca', 'Sertãozinho', 'Jaboticabal', 'Matão'] },
  '17': { ddd: '17', ufs: ['SP'], regiao: 'Noroeste Paulista (São José do Rio Preto e região)', municipios: ['São José do Rio Preto', 'Barretos', 'Catanduva', 'Votuporanga', 'Fernandópolis', 'Bebedouro', 'Olímpia'] },
  '18': { ddd: '18', ufs: ['SP'], regiao: 'Oeste Paulista (Presidente Prudente, Araçatuba e região)', municipios: ['Presidente Prudente', 'Araçatuba', 'Birigui', 'Andradina', 'Tupã', 'Dracena', 'Adamantina'] },
  '19': { ddd: '19', ufs: ['SP'], regiao: 'Região Metropolitana de Campinas e Piracicaba (SP)', municipios: ['Campinas', 'Piracicaba', 'Limeira', 'Americana', 'Sumaré', 'Indaiatuba', 'Rio Claro', 'Hortolândia', 'Paulínia', 'Valinhos'] },
  '21': { ddd: '21', ufs: ['RJ'], regiao: 'Rio de Janeiro e Região Metropolitana (RJ)', municipios: ['Rio de Janeiro', 'São Gonçalo', 'Duque de Caxias', 'Nova Iguaçu', 'Niterói', 'Belford Roxo', 'São João de Meriti', 'Magé', 'Itaboraí', 'Teresópolis'] },
  '22': { ddd: '22', ufs: ['RJ'], regiao: 'Norte Fluminense, Região dos Lagos e Serrana (RJ)', municipios: ['Campos dos Goytacazes', 'Macaé', 'Cabo Frio', 'Nova Friburgo', 'Rio das Ostras', 'Araruama', 'Itaperuna', 'São Pedro da Aldeia'] },
  '24': { ddd: '24', ufs: ['RJ'], regiao: 'Sul Fluminense e Região Serrana (RJ)', municipios: ['Petrópolis', 'Volta Redonda', 'Barra Mansa', 'Angra dos Reis', 'Resende', 'Três Rios', 'Valença'] },
  '27': { ddd: '27', ufs: ['ES'], regiao: 'Vitória, Região Metropolitana e Norte do Espírito Santo', municipios: ['Vitória', 'Vila Velha', 'Serra', 'Cariacica', 'Linhares', 'Colatina', 'Guarapari', 'Aracruz', 'São Mateus'] },
  '28': { ddd: '28', ufs: ['ES'], regiao: 'Sul do Espírito Santo', municipios: ['Cachoeiro de Itapemirim', 'Itapemirim', 'Castelo', 'Alegre', 'Marataízes', 'Venda Nova do Imigrante'] },
  '31': { ddd: '31', ufs: ['MG'], regiao: 'Belo Horizonte, Região Metropolitana e Vale do Aço (MG)', municipios: ['Belo Horizonte', 'Contagem', 'Betim', 'Ribeirão das Neves', 'Ipatinga', 'Sete Lagoas', 'Santa Luzia', 'Ibirité', 'Coronel Fabriciano', 'Ouro Preto'] },
  '32': { ddd: '32', ufs: ['MG'], regiao: 'Zona da Mata e Campo das Vertentes (MG)', municipios: ['Juiz de Fora', 'Barbacena', 'Ubá', 'Muriaé', 'São João del-Rei', 'Viçosa', 'Cataguases', 'Leopoldina'] },
  '33': { ddd: '33', ufs: ['MG'], regiao: 'Vales do Rio Doce, Mucuri e Jequitinhonha (MG)', municipios: ['Governador Valadares', 'Teófilo Otoni', 'Caratinga', 'Manhuaçu', 'Almenara', 'Nanuque'] },
  '34': { ddd: '34', ufs: ['MG'], regiao: 'Triângulo Mineiro e Alto Paranaíba (MG)', municipios: ['Uberlândia', 'Uberaba', 'Patos de Minas', 'Araguari', 'Ituiutaba', 'Araxá', 'Patrocínio'] },
  '35': { ddd: '35', ufs: ['MG'], regiao: 'Sul e Sudoeste de Minas Gerais', municipios: ['Poços de Caldas', 'Pouso Alegre', 'Varginha', 'Passos', 'Lavras', 'Itajubá', 'Alfenas', 'Três Corações', 'Extrema'] },
  '37': { ddd: '37', ufs: ['MG'], regiao: 'Centro-Oeste de Minas Gerais', municipios: ['Divinópolis', 'Itaúna', 'Pará de Minas', 'Nova Serrana', 'Formiga', 'Bom Despacho', 'Lagoa da Prata'] },
  '38': { ddd: '38', ufs: ['MG'], regiao: 'Norte e Noroeste de Minas Gerais', municipios: ['Montes Claros', 'Diamantina', 'Unaí', 'Januária', 'Pirapora', 'Curvelo', 'Paracatu'] },
  '41': { ddd: '41', ufs: ['PR'], regiao: 'Curitiba, Região Metropolitana e Litoral do Paraná', municipios: ['Curitiba', 'São José dos Pinhais', 'Colombo', 'Araucária', 'Pinhais', 'Paranaguá', 'Fazenda Rio Grande', 'Campo Largo'] },
  '42': { ddd: '42', ufs: ['PR'], regiao: 'Campos Gerais e Centro-Sul do Paraná', municipios: ['Ponta Grossa', 'Guarapuava', 'Telêmaco Borba', 'Castro', 'União da Vitória', 'Irati'] },
  '43': { ddd: '43', ufs: ['PR'], regiao: 'Norte do Paraná (Londrina e região)', municipios: ['Londrina', 'Apucarana', 'Arapongas', 'Cambé', 'Rolândia', 'Cornélio Procópio', 'Santo Antônio da Platina'] },
  '44': { ddd: '44', ufs: ['PR'], regiao: 'Noroeste do Paraná (Maringá e região)', municipios: ['Maringá', 'Umuarama', 'Campo Mourão', 'Paranavaí', 'Cianorte', 'Sarandi'] },
  '45': { ddd: '45', ufs: ['PR'], regiao: 'Oeste do Paraná (Cascavel, Foz do Iguaçu e região)', municipios: ['Cascavel', 'Foz do Iguaçu', 'Toledo', 'Marechal Cândido Rondon', 'Medianeira'] },
  '46': { ddd: '46', ufs: ['PR'], regiao: 'Sudoeste do Paraná', municipios: ['Francisco Beltrão', 'Pato Branco', 'Palmas', 'Dois Vizinhos', 'Coronel Vivida'] },
  '47': { ddd: '47', ufs: ['SC'], regiao: 'Norte Catarinense e Vale do Itajaí (SC)', municipios: ['Joinville', 'Blumenau', 'Itajaí', 'Balneário Camboriú', 'Jaraguá do Sul', 'Brusque', 'Rio do Sul', 'Navegantes'] },
  '48': { ddd: '48', ufs: ['SC'], regiao: 'Grande Florianópolis e Sul Catarinense (SC)', municipios: ['Florianópolis', 'São José', 'Palhoça', 'Criciúma', 'Tubarão', 'Biguaçu', 'Araranguá'] },
  '49': { ddd: '49', ufs: ['SC'], regiao: 'Oeste e Serra Catarinense (SC)', municipios: ['Chapecó', 'Lages', 'Caçador', 'Concórdia', 'Videira', 'Xanxerê', 'Joaçaba'] },
  '51': { ddd: '51', ufs: ['RS'], regiao: 'Porto Alegre, Região Metropolitana e Litoral Norte (RS)', municipios: ['Porto Alegre', 'Canoas', 'Novo Hamburgo', 'São Leopoldo', 'Gravataí', 'Viamão', 'Alvorada', 'Santa Cruz do Sul', 'Lajeado'] },
  '53': { ddd: '53', ufs: ['RS'], regiao: 'Sul do Rio Grande do Sul (Pelotas, Rio Grande e região)', municipios: ['Pelotas', 'Rio Grande', 'Bagé', 'Santana do Livramento', 'Camaquã'] },
  '54': { ddd: '54', ufs: ['RS'], regiao: 'Serra Gaúcha e Norte do Rio Grande do Sul', municipios: ['Caxias do Sul', 'Passo Fundo', 'Bento Gonçalves', 'Erechim', 'Farroupilha', 'Vacaria', 'Gramado'] },
  '55': { ddd: '55', ufs: ['RS'], regiao: 'Centro-Oeste e Missões do Rio Grande do Sul', municipios: ['Santa Maria', 'Uruguaiana', 'Santo Ângelo', 'Ijuí', 'Cruz Alta', 'Alegrete', 'Santa Rosa'] },
  '61': { ddd: '61', ufs: ['DF', 'GO'], regiao: 'Distrito Federal e municípios do Entorno em Goiás', municipios: ['Brasília', 'Taguatinga', 'Ceilândia', 'Águas Lindas de Goiás', 'Valparaíso de Goiás', 'Luziânia', 'Formosa', 'Novo Gama'] },
  '62': { ddd: '62', ufs: ['GO'], regiao: 'Goiânia, Região Metropolitana e Centro-Norte de Goiás', municipios: ['Goiânia', 'Aparecida de Goiânia', 'Anápolis', 'Senador Canedo', 'Trindade', 'Goianésia', 'Uruaçu'] },
  '63': { ddd: '63', ufs: ['TO'], regiao: 'Todo o estado do Tocantins', municipios: ['Palmas', 'Araguaína', 'Gurupi', 'Porto Nacional', 'Paraíso do Tocantins', 'Colinas do Tocantins'] },
  '64': { ddd: '64', ufs: ['GO'], regiao: 'Sul e Sudoeste de Goiás', municipios: ['Rio Verde', 'Itumbiara', 'Jataí', 'Catalão', 'Caldas Novas', 'Mineiros'] },
  '65': { ddd: '65', ufs: ['MT'], regiao: 'Cuiabá, Várzea Grande e Centro-Sul de Mato Grosso', municipios: ['Cuiabá', 'Várzea Grande', 'Cáceres', 'Tangará da Serra', 'Diamantino'] },
  '66': { ddd: '66', ufs: ['MT'], regiao: 'Norte, Leste e Sul de Mato Grosso', municipios: ['Rondonópolis', 'Sinop', 'Sorriso', 'Lucas do Rio Verde', 'Barra do Garças', 'Primavera do Leste'] },
  '67': { ddd: '67', ufs: ['MS'], regiao: 'Todo o estado de Mato Grosso do Sul', municipios: ['Campo Grande', 'Dourados', 'Três Lagoas', 'Corumbá', 'Ponta Porã', 'Naviraí'] },
  '68': { ddd: '68', ufs: ['AC'], regiao: 'Todo o estado do Acre', municipios: ['Rio Branco', 'Cruzeiro do Sul', 'Sena Madureira', 'Tarauacá', 'Feijó'] },
  '69': { ddd: '69', ufs: ['RO'], regiao: 'Todo o estado de Rondônia', municipios: ['Porto Velho', 'Ji-Paraná', 'Ariquemes', 'Vilhena', 'Cacoal', 'Jaru'] },
  '71': { ddd: '71', ufs: ['BA'], regiao: 'Salvador e Região Metropolitana (BA)', municipios: ['Salvador', 'Camaçari', 'Lauro de Freitas', 'Simões Filho', 'Candeias', 'Dias d’Ávila'] },
  '73': { ddd: '73', ufs: ['BA'], regiao: 'Sul e Extremo Sul da Bahia', municipios: ['Itabuna', 'Ilhéus', 'Teixeira de Freitas', 'Porto Seguro', 'Eunápolis', 'Jequié'] },
  '74': { ddd: '74', ufs: ['BA'], regiao: 'Norte e Centro-Norte da Bahia', municipios: ['Juazeiro', 'Jacobina', 'Irecê', 'Senhor do Bonfim', 'Campo Formoso'] },
  '75': { ddd: '75', ufs: ['BA'], regiao: 'Recôncavo, Feira de Santana e Nordeste da Bahia', municipios: ['Feira de Santana', 'Alagoinhas', 'Paulo Afonso', 'Santo Antônio de Jesus', 'Serrinha'] },
  '77': { ddd: '77', ufs: ['BA'], regiao: 'Oeste e Sudoeste da Bahia', municipios: ['Vitória da Conquista', 'Barreiras', 'Luís Eduardo Magalhães', 'Guanambi', 'Brumado'] },
  '79': { ddd: '79', ufs: ['SE'], regiao: 'Todo o estado de Sergipe', municipios: ['Aracaju', 'Nossa Senhora do Socorro', 'Lagarto', 'Itabaiana', 'São Cristóvão', 'Estância'] },
  '81': { ddd: '81', ufs: ['PE'], regiao: 'Recife, Região Metropolitana e Agreste/Zona da Mata (PE)', municipios: ['Recife', 'Jaboatão dos Guararapes', 'Olinda', 'Caruaru', 'Paulista', 'Cabo de Santo Agostinho', 'Vitória de Santo Antão'] },
  '82': { ddd: '82', ufs: ['AL'], regiao: 'Todo o estado de Alagoas', municipios: ['Maceió', 'Arapiraca', 'Rio Largo', 'Palmeira dos Índios', 'Marechal Deodoro', 'Penedo'] },
  '83': { ddd: '83', ufs: ['PB'], regiao: 'Todo o estado da Paraíba', municipios: ['João Pessoa', 'Campina Grande', 'Santa Rita', 'Patos', 'Bayeux', 'Sousa', 'Cajazeiras'] },
  '84': { ddd: '84', ufs: ['RN'], regiao: 'Todo o estado do Rio Grande do Norte', municipios: ['Natal', 'Mossoró', 'Parnamirim', 'São Gonçalo do Amarante', 'Macaíba', 'Caicó'] },
  '85': { ddd: '85', ufs: ['CE'], regiao: 'Fortaleza e Região Metropolitana (CE)', municipios: ['Fortaleza', 'Caucaia', 'Maracanaú', 'Maranguape', 'Aquiraz', 'Pacatuba'] },
  '86': { ddd: '86', ufs: ['PI'], regiao: 'Teresina e Norte do Piauí', municipios: ['Teresina', 'Parnaíba', 'Piripiri', 'Campo Maior', 'Barras'] },
  '87': { ddd: '87', ufs: ['PE'], regiao: 'Sertão de Pernambuco (Petrolina, Garanhuns e região)', municipios: ['Petrolina', 'Garanhuns', 'Serra Talhada', 'Arcoverde', 'Salgueiro', 'Ouricuri'] },
  '88': { ddd: '88', ufs: ['CE'], regiao: 'Interior do Ceará (Cariri, Região Norte e Sertão Central)', municipios: ['Juazeiro do Norte', 'Sobral', 'Crato', 'Itapipoca', 'Iguatu', 'Quixadá'] },
  '89': { ddd: '89', ufs: ['PI'], regiao: 'Centro-Sul do Piauí', municipios: ['Picos', 'Floriano', 'São Raimundo Nonato', 'Oeiras', 'Uruçuí'] },
  '91': { ddd: '91', ufs: ['PA'], regiao: 'Belém, Região Metropolitana e Nordeste do Pará', municipios: ['Belém', 'Ananindeua', 'Castanhal', 'Abaetetuba', 'Bragança', 'Barcarena'] },
  '92': { ddd: '92', ufs: ['AM'], regiao: 'Manaus, Região Metropolitana e Leste do Amazonas', municipios: ['Manaus', 'Itacoatiara', 'Parintins', 'Manacapuru', 'Iranduba'] },
  '93': { ddd: '93', ufs: ['PA'], regiao: 'Oeste e Sudoeste do Pará (Santarém, Altamira e região)', municipios: ['Santarém', 'Altamira', 'Itaituba', 'Oriximiná', 'Alenquer'] },
  '94': { ddd: '94', ufs: ['PA'], regiao: 'Sul e Sudeste do Pará (Marabá, Parauapebas e região)', municipios: ['Marabá', 'Parauapebas', 'Tucuruí', 'Redenção', 'Canaã dos Carajás'] },
  '95': { ddd: '95', ufs: ['RR'], regiao: 'Todo o estado de Roraima', municipios: ['Boa Vista', 'Rorainópolis', 'Caracaraí', 'Alto Alegre'] },
  '96': { ddd: '96', ufs: ['AP'], regiao: 'Todo o estado do Amapá', municipios: ['Macapá', 'Santana', 'Laranjal do Jari', 'Oiapoque'] },
  '97': { ddd: '97', ufs: ['AM'], regiao: 'Interior do Amazonas (Coari, Tefé, Tabatinga e região)', municipios: ['Coari', 'Tefé', 'Tabatinga', 'Humaitá', 'Maués', 'Lábrea'] },
  '98': { ddd: '98', ufs: ['MA'], regiao: 'São Luís, Região Metropolitana e Norte do Maranhão', municipios: ['São Luís', 'São José de Ribamar', 'Paço do Lumiar', 'Pinheiro', 'Chapadinha'] },
  '99': { ddd: '99', ufs: ['MA'], regiao: 'Centro, Sul e Leste do Maranhão', municipios: ['Imperatriz', 'Caxias', 'Timon', 'Codó', 'Açailândia', 'Bacabal', 'Balsas'] },
};

export interface PhoneValidationResult {
  valid: boolean;
  errorType?: 'incomplete' | 'ddd_invalid' | 'international';
  errorMessage?: string;
  normalizedDigits?: string;
  formatted?: string;
  ddd?: string;
  dddInfo?: DddInfo;
  lineType?: 'Celular' | 'Telefone fixo';
}

/**
 * Normaliza e valida um número de telefone brasileiro com DDD.
 * Regras:
 * - Suporta 10 dígitos (fixo) e 11 dígitos (celular).
 * - Trata +55 / DDI 55 quando explicitamente presente ou quando 12/13 dígitos começarem por 55,
 *   sem remover o DDD 55 de números nacionais com 10 ou 11 dígitos.
 */
export function validateBrazilianPhone(rawInput: string): PhoneValidationResult {
  const trimmed = rawInput.trim();
  const hasPlus = trimmed.startsWith('+');
  const digitsOnly = trimmed.replace(/\D/g, '');

  if (!digitsOnly) {
    return {
      valid: false,
      errorType: 'incomplete',
      errorMessage: 'Informe o DDD e o telefone completo.',
    };
  }

  // Se começou com + e não é +55 -> número internacional
  if (hasPlus && !digitsOnly.startsWith('55')) {
    return {
      valid: false,
      errorType: 'international',
      errorMessage: 'No momento, a ferramenta aceita somente números brasileiros com DDD.',
    };
  }

  let nationalDigits = digitsOnly;

  // Remove DDI 55 apenas se veio com +55 ou se tiver 12/13 dígitos iniciando em 55
  if ((hasPlus && digitsOnly.startsWith('55')) || ((digitsOnly.length === 12 || digitsOnly.length === 13) && digitsOnly.startsWith('55'))) {
    nationalDigits = digitsOnly.substring(2);
  } else if (digitsOnly.length > 13) {
    return {
      valid: false,
      errorType: 'international',
      errorMessage: 'No momento, a ferramenta aceita somente números brasileiros com DDD.',
    };
  }

  if (nationalDigits.length < 10) {
    return {
      valid: false,
      errorType: 'incomplete',
      errorMessage: 'Informe o DDD e o telefone completo.',
    };
  }

  if (nationalDigits.length > 11) {
    return {
      valid: false,
      errorType: 'incomplete',
      errorMessage: 'Informe o DDD e o telefone completo.',
    };
  }

  const ddd = nationalDigits.substring(0, 2);
  const dddInfo = DDD_DATABASE[ddd];

  if (!dddInfo) {
    return {
      valid: false,
      errorType: 'ddd_invalid',
      errorMessage: 'Confira os dois primeiros dígitos do número.',
    };
  }

  const subscriber = nationalDigits.substring(2);
  const isCelular = nationalDigits.length === 11;

  if (isCelular && !subscriber.startsWith('9')) {
    return {
      valid: false,
      errorType: 'incomplete',
      errorMessage: 'Informe o DDD e o telefone completo.',
    };
  }

  const formatted = isCelular
    ? `(${ddd}) ${subscriber.substring(0, 5)}-${subscriber.substring(5)}`
    : `(${ddd}) ${subscriber.substring(0, 4)}-${subscriber.substring(4)}`;

  return {
    valid: true,
    normalizedDigits: nationalDigits,
    formatted,
    ddd,
    dddInfo,
    lineType: isCelular ? 'Celular' : 'Telefone fixo',
  };
}

/**
 * Aplica máscara progressiva de telefone brasileiro (10 ou 11 dígitos).
 */
export function formatPhoneMask(rawValue: string): string {
  const trimmed = rawValue.trim();
  const hasPlus55 = trimmed.startsWith('+55');
  let digits = trimmed.replace(/\D/g, '');

  if (hasPlus55 || ((digits.length === 12 || digits.length === 13) && digits.startsWith('55'))) {
    digits = digits.substring(2);
  }

  digits = digits.slice(0, 11);

  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}
