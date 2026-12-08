/* ============================================================
   CAIXAPRÁTICA — RUNTIME VANILLA ES2022 + PGLITE LOCAL
   ============================================================ */

const CP_LOCALE = (() => {
  const path = window.location.pathname || '/';
  if (path === '/en' || path.startsWith('/en/')) return 'en';
  if (path === '/es' || path.startsWith('/es/')) return 'es';
  const htmlLang = (document.documentElement.lang || '').toLowerCase();
  if (htmlLang.startsWith('en')) return 'en';
  if (htmlLang.startsWith('es')) return 'es';
  return 'pt';
})();

const CP_INTL = CP_LOCALE === 'en' ? 'en-US' : CP_LOCALE === 'es' ? 'es-419' : 'pt-BR';
const CP_CURRENCY = CP_LOCALE === 'pt' ? 'BRL' : 'USD';

const brlFormatter = new Intl.NumberFormat(CP_INTL, {
  style: 'currency',
  currency: CP_CURRENCY,
});

const numFormatter = new Intl.NumberFormat(CP_INTL, {
  maximumFractionDigits: 2,
});

const CP_I18N = {
  pt: {
    online: 'Online',
    offline: 'Offline',
    langLabel: 'Idioma',
    themeToDark: 'Alternar para tema escuro',
    themeToLight: 'Alternar para tema claro',
    themeActDark: 'Ativar tema escuro',
    themeActLight: 'Ativar tema claro',
    themeDark: 'Escuro',
    themeLight: 'Claro',
    pwaInstalled: 'CaixaPrática instalado!',
    dbInitErr: 'Não foi possível iniciar o armazenamento local.',
    dbUnavailable: 'Armazenamento local indisponível.',
    saved: 'Salvo!',
    saveErr: 'Erro ao salvar no histórico.',
    loadingHistory: 'Carregando histórico...',
    noHistory: 'Nenhum cálculo salvo ainda.',
    peopleWord: 'pessoas',
    compoundWord: 'compostos',
    simpleWord: 'simples',
    bornPrefix: 'Nasc.',
    copyErr: 'Não foi possível acessar a área de transferência.',
    rateio: {
      errTotal: 'Informe um total da conta maior que zero.',
      errPeople: 'O número de pessoas deve ficar entre 2 e 20.',
      labelOthers: 'Valor para as demais pessoas',
      labelEach: 'Valor por pessoa',
    },
    mood: {
      emptyChart: 'Registre seu primeiro dia para visualizar o gráfico.',
      todayPrefix: 'Humor de hoje:',
      todaySuffix: '(toque em outro para alterar)',
      tapPrompt: 'Toque em um emoji para registrar seu dia',
      day1: '1 dia',
      daysN: (n) => `${n} dias`,
      reg1: '1 registro',
      regN: (n) => `${n} registros`,
      loadErr: 'Erro ao carregar registros de humor.',
      recordedToast: (e) => `Registrado hoje: ${e}`,
      saveErr: 'Erro ao salvar humor.',
    },
    lasttime: {
      empty: 'Nenhum item cadastrado. Adicione um acima ou use uma sugestão rápida.',
      doneToday: 'Feito hoje',
      oneDayAgo: 'Há 1 dia',
      daysAgo: (n) => `Há ${n} dias`,
      goalEvery: (n) => `meta: a cada ${n} dias`,
      overdue: 'Passou do intervalo sugerido',
      doneNow: 'Feito agora',
      updated: (item) => `Atualizado: ${item}`,
      del: 'Excluir',
      delAria: (item) => `Excluir ${item}`,
      removed: 'Item removido.',
      loadErr: 'Erro ao carregar lista.',
      emptyName: 'Digite o nome do item.',
      added: 'Item adicionado!',
      addErr: 'Erro ao adicionar item.',
    },
    pct: {
      xOf: 'Porcentagem X (%)',
      yOf: 'Valor Y',
      xIs: 'Parte X',
      yIs: 'Total Y',
      xChange: 'Percentual (%)',
      yChange: 'Valor original',
      errMissing: 'Preencha ambos os valores numéricos.',
      errZeroY: 'O valor total Y não pode ser zero.',
      ofWord: 'de',
      formula: 'Fórmula aplicada:',
      diffWord: 'Diferença',
      upWord: 'acréscimo',
      downWord: 'desconto',
    },
    juros: {
      errCapital: 'Informe um capital inicial maior que zero.',
      errRate: 'Informe uma taxa de juros válida.',
      errMonths: 'O período deve ficar entre 1 e 600 meses.',
      monthLabel: (m) => `Mês ${m}`,
      monthlyUnit: '% a.m.',
    },
    idade: {
      errEmpty: 'Selecione uma data de nascimento.',
      errFuture: 'A data de nascimento não pode ser no futuro.',
      todayBday: 'Hoje! Feliz aniversário!',
      daysSuffix: 'dias',
      exact: (y, m, d) => `${y} anos, ${m} meses e ${d} dias`,
      signs: [
        'Capricórnio', 'Aquário', 'Peixes', 'Áries', 'Touro', 'Gêmeos',
        'Câncer', 'Leão', 'Virgem', 'Libra', 'Escorpião', 'Sagitário', 'Capricórnio',
      ],
    },
    times: {
      lowerWords: new Set(['da', 'de', 'do', 'das', 'dos', 'e']),
      count1: '1 nome adicionado',
      countN: (n) => `${n} nomes adicionados`,
      levelOf: (n) => `Nível de ${n}`,
      levelLabel: (l) => `Nível ${l}`,
      removeAria: (n) => `Remover ${n}`,
      errSingle: 'Digite um nome antes de adicionar.',
      imported: (n) => `${n} ${n === 1 ? 'nome importado' : 'nomes importados'}!`,
      errBatch: 'Nenhum nome válido encontrado nas linhas.',
      teamPrefix: 'Time',
      part1: '1 participante',
      partN: (n) => `${n} participantes`,
      errMin2: 'Adicione pelo menos 2 nomes para sortear os times.',
      errMinTeams: (n) => `Adicione pelo menos ${n} nomes para dividir em ${n} times.`,
      copyFooter: 'Sorteado com CaixaPrática (F2APPS)',
      copied: 'Resultado copiado!',
      imgErr: 'Falha ao gerar imagem dos times.',
      imgFile: 'times-sorteados-caixapratica.png',
      imgSaved: 'Imagem baixada!',
      imgOffline: 'Conecte-se uma vez à internet para baixar o exportador de imagem.',
    },
    orc: {
      prefix: 'ORC',
      simpleTitle: 'Item e valor *',
      completeTitle: '4. Itens do orçamento *',
      addItem: '➕ Adicionar item',
      resetSimple: '🔄 Limpar',
      resetComplete: '🔄 Novo orçamento',
      proActive: (id) => `Versão Pro Ativa (${id}) · Marca personalizada liberada`,
      proStatusActive: 'ATIVO',
      brandProHelp: 'Versão Pro ativa: você pode desmarcar para gerar PDF sem marca F2APPS.',
      freeBadge: 'Versão Grátis · Marca F2APPS inclusa',
      proStatusLocked: 'BLOQUEADO NO GRÁTIS',
      brandFreeHelp: 'Obrigatório na versão grátis (desmarcável na versão Pro).',
      itemSimple: 'Item',
      itemDesc: 'Descrição do item',
      phSimple: 'Ex.: Produto, peça ou serviço',
      phComplete: 'Ex.: Produto, instalação ou entrega',
      valSimple: 'Valor (R$)',
      valUnit: 'Unitário (R$)',
      phMoney: '0,00',
      removeBtn: '🗑️ Remover',
      removeAria: 'Remover item',
      errMin1: 'O orçamento precisa ter pelo menos 1 item.',
      qtyLabel: 'Qtd',
      subtotalLabel: 'Subtotal',
      clearedToast: 'Formulário limpo em memória.',
      imgInvalid: 'Selecione um arquivo de imagem válido (PNG, JPG ou WebP).',
      imgTooBig: 'A logo deve ter no máximo 2 MB.',
      keyInvalid: 'Chave inválida.',
      proUnlocked: 'Versão Pro desbloqueada neste navegador!',
      proDeactivated: 'Licença removida deste dispositivo.',
      errProf: 'Informe o nome do profissional ou empresa.',
      errNoItems: 'Adicione pelo menos 1 item ao orçamento.',
      errSimpleDesc: 'Informe o nome de todos os itens.',
      errCompDesc: 'Preencha a descrição de todos os itens.',
      errQtyUnit: 'Quantidade e valor unitário devem ser maiores que zero.',
      errSimpleVal: 'Informe um valor maior que zero para cada item.',
      pdfProposal: 'Proposta Comercial / Orçamento',
      pdfQuote: 'Orçamento Comercial',
      pdfBrandHeading: 'F2 APPS · Soluções para Negócios',
      pdfBrandSub: 'Micro e macro soluções para o dia a dia  |  CaixaPrática',
      pdfFooterHeading: 'F2 APPS — Soluções para Negócios',
      pdfFooterSub: 'Micro e macro soluções para o dia a dia  ·  f2apps.com  ·  @f2.apps',
      pdfFooterSimpleNote: 'Documento gerado 100% no navegador com CaixaPrática (nenhum dado enviado a servidores)',
      pdfFooterValidNote: (d) => `Orçamento válido até ${d}  ·  Gerado localmente com CaixaPrática`,
      pdfValidUntil: (d) => `Orçamento válido até ${d}`,
      pdfPage: (p, t) => `Página ${p} de ${t}`,
      errCheckFields: 'Verifique os campos obrigatórios destacados.',
      generatingBtn: '⏳ Gerando PDF...',
      pdfDocTitleSimple: 'ORÇAMENTO',
      pdfSimpleSource: 'Documento gerado via CaixaPrática · F2 APPS',
      pdfIssuedOn: (d) => `Emitido em ${d}`,
      pdfColItem: 'Item',
      pdfColValue: 'Valor',
      pdfTotalBox: 'VALOR TOTAL',
      pdfSimpleSlug: 'orcamento-simples',
      pdfNumTitle: (n) => `ORÇAMENTO Nº ${n}`,
      pdfIssueValid: (e, d, u) => `Emissão: ${e}   |   Validade: ${d} dias (até ${u})`,
      pdfTel: 'Tel/WhatsApp:',
      pdfEmail: 'E-mail:',
      pdfCity: 'Cidade:',
      pdfClientFallback: 'Cliente não informado',
      pdfContact: 'Contato:',
      pdfFrom: 'DE (PROFISSIONAL)',
      pdfTo: 'PARA (CLIENTE)',
      pdfColDesc: 'Descrição',
      pdfColQty: 'Qtd',
      pdfColUnit: 'Unit.',
      pdfColSub: 'Subtotal',
      pdfDiscountPct: (v) => `Desconto (${v}%):`,
      pdfDiscountFixed: 'Desconto:',
      pdfTotalColon: 'TOTAL:',
      pdfPayment: 'Forma de pagamento:',
      pdfNotes: 'Observações / condições:',
      pdfCompleteSlug: 'orcamento',
      pdfSuccess: 'PDF gerado! Nenhum dado foi enviado.',
      pdfOfflineErr: 'Conecte-se à internet uma vez para baixar o gerador de PDF.',
    },
    imc: {
      under: 'Abaixo do peso',
      normal: 'Peso normal',
      over: 'Sobrepeso',
      ob1: 'Obesidade Grau I',
      ob2: 'Obesidade Grau II',
      ob3: 'Obesidade Grau III',
      heightCm: 'Altura (cm)',
      heightM: 'Altura (m)',
      phCm: 'Ex.: 175',
      phM: 'Ex.: 1.75',
      errWeight: 'Informe um peso válido em kg (ex.: 72).',
      errCm: 'Informe uma altura válida em centímetros (ex.: 175).',
      errM: 'Informe uma altura válida em metros (ex.: 1.75).',
      noteMinor: 'Para menores de 18 anos, a avaliação ideal usa curvas de percentil pediátricas por idade e sexo.',
      noteSenior: 'Para pessoas com 60 anos ou mais, alguns protocolos clínicos adotam faixa eutrófica entre 22 e 27 kg/m².',
      noteSex: (s) => `Contexto informado: ${s}. O cálculo considera massa total sem diferenciar músculo e gordura.`,
      summary: (bmi, cat, w, h, min, max) =>
        `IMC: ${bmi} (${cat}) | Peso: ${w} kg | Altura: ${h} m | Faixa saudável: ${min} kg a ${max} kg`,
      copied: 'Resultado do IMC copiado!',
    },
    waShareSuffix: 'Calculado grátis no CaixaPrática:',
    rateioShare: (perPerson, total, people, tipPct, extraText, url) =>
      `🤝 *Rateio da Conta*\nTotal com taxa (${tipPct}%): ${total}\nDividido para ${people} pessoas: *${perPerson} por pessoa*${extraText}\n\nCalculado no CaixaPrática: ${url}`,
    rateioShareExtra: (extraVal) => `\n(Quem pediu mais caro: ${extraVal})`,
    timesShare: (teamsText, url) =>
      `${teamsText}\n\nSorteado no CaixaPrática: ${url}`,
    imcShare: (summary, url) =>
      `⚖️ *Meu resultado de IMC*\n${summary}\n\nCalcule o seu grátis: ${url}`,
    wa: {
      errPhone: 'Informe um número de telefone válido com DDD.',
      copied: 'Link do WhatsApp copiado!',
      qrDownloaded: 'QR Code em PNG baixado!',
      qrErr: 'Não foi possível gerar o QR Code agora.',
      qrOffline: 'Conecte-se à internet uma vez para carregar o gerador de QR Code.',
      shareText: (link, url) => `📲 Meu link direto do WhatsApp:\n${link}\n\nCrie o seu grátis em ${url}`,
    },
    recibo: {
      errAmount: 'Informe um valor maior que zero.',
      errPayer: 'Informe o nome de quem está pagando.',
      errPayee: 'Informe o nome de quem está recebendo (emitente).',
      errDesc: 'Descreva o produto, item ou serviço referente ao recibo.',
      docTitle: 'RECIBO DE PAGAMENTO',
      copy1: '1ª VIA — CLIENTE / PAGADOR',
      copy2: '2ª VIA — EMITENTE',
      receivedFrom: 'Recebi(emos) de:',
      docNumPrefix: 'CPF/CNPJ:',
      sumOf: 'A importância de:',
      referentTo: 'Referente a:',
      paymentLabel: 'Forma de pagamento:',
      issuedBy: 'Emitente:',
      signatureLine: 'Assinatura do Emitente',
      generating: '⏳ Gerando Recibo PDF...',
      success: 'Recibo em PDF gerado! Nenhum dado saiu do seu dispositivo.',
      offlineErr: 'Conecte-se à internet uma vez para baixar o gerador de PDF.',
      slug: 'recibo',
      waShare: (num, amount, payee, desc, url) =>
        `🧾 *Recibo Nº ${num}*\nValor: ${amount}\nEmitente: ${payee}\nReferente a: ${desc}\n\nEmita recibos grátis em PDF: ${url}`,
    },
    margem: {
      errCost: 'Informe um custo base maior que zero.',
      errNegative: 'Taxas, comissões e custos extras não podem ser negativos.',
      errMarginLimit: 'A soma de taxas + comissão + margem desejada deve ser menor que 100%.',
      copied: 'Resumo de precificação copiado!',
      shareText: (price, cost, marginPct, profit, mult, url) =>
        `🏷️ *Precificação (CaixaPrática)*\nCusto total: ${cost}\nPreço ideal de venda: *${price}*\nLucro líquido (${marginPct}%): ${profit} (Markup ${mult}x)\n\nCalcule grátis: ${url}`,
    },
    assinatura: {
      errEmpty: 'Desenhe sua assinatura ou digite seu nome antes de baixar.',
      errPhotoType: 'Escolha uma imagem JPG, PNG ou WebP válida.',
      errPhotoSize: 'A foto ou logo deve ter no máximo 5 MB.',
      dlSuccess: 'Assinatura em PNG baixada! Nenhum dado saiu do dispositivo.',
      dlCardSuccess: 'Cartão de assinatura PNG baixado! Nenhum dado saiu do dispositivo.',
      copyImgSuccess: 'Imagem da assinatura copiada!',
      copyImgUnsupported: 'Seu navegador não permite copiar PNG direto; use o botão Baixar PNG.',
      copyEmailSuccess: 'Assinatura formatada copiada! Cole direto no Gmail ou Outlook.',
      copyHtmlSuccess: 'Código HTML da assinatura copiado!',
      photoReady: 'Foto ou logo aplicada localmente na assinatura.',
      photoRemoved: 'Foto removida. Emblema editorial restaurado.',
      defaultName: 'Camila Vasconcelos',
      defaultRole: 'Arquiteta & Urbanista',
      defaultEmail: 'camila@atelierforma.com.br',
      defaultPhone: '(11) 98420-3100',
      defaultSite: 'www.atelierforma.com.br',
      defaultAddress: 'Av. Paulista, 1400 · São Paulo, SP',
      cleared: 'Assinatura restaurada.',
    },
    orcPresets: {
      eletricista: {
        mode: 'completo',
        profHint: 'Carlos Serviços Elétricos',
        notes: 'Inclusa mão de obra qualificada. Materiais de acabamento conforme vistoria. Garantia de 90 dias.',
        items: [
          { desc: 'Troca de disjuntor e revisão do quadro elétrico', qty: '1', unit: '280' },
          { desc: 'Instalação de ponto de tomada 20A com aterramento', qty: '3', unit: '95' },
          { desc: 'Instalação de luminária / painel LED de sobrepor', qty: '4', unit: '70' },
        ],
      },
      designer: {
        mode: 'completo',
        profHint: 'Estúdio Criativo Design',
        notes: '50% na aprovação e 50% na entrega dos arquivos finais em alta resolução (PNG, SVG e PDF). Até 2 rodadas de revisão.',
        items: [
          { desc: 'Criação de identidade visual e manual da marca', qty: '1', unit: '1400' },
          { desc: 'Kit de 6 templates editáveis para redes sociais', qty: '1', unit: '480' },
        ],
      },
      'social-media': {
        mode: 'completo',
        profHint: 'Agência Pulso Digital',
        notes: 'Contrato mensal sem fidelidade obrigatória. Inclui calendário editorial, copies e relatório mensal de métricas.',
        items: [
          { desc: 'Gestão mensal de Instagram e Facebook (12 posts + Reels)', qty: '1', unit: '1500' },
          { desc: 'Configuração e gestão de campanhas de tráfego pago', qty: '1', unit: '650' },
        ],
      },
      prestador: {
        mode: 'simples',
        profHint: 'Soluções & Manutenção Geral',
        notes: 'Orçamento válido por 15 dias. Atendimento agendado após confirmação.',
        items: [
          { desc: 'Mão de obra técnica especializada e deslocamento', qty: '1', unit: '320' },
          { desc: 'Peças de reposição e insumos básicos', qty: '1', unit: '140' },
        ],
      },
    },
  },
  en: {
    online: 'Online',
    offline: 'Offline',
    langLabel: 'Language',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    themeActDark: 'Enable dark theme',
    themeActLight: 'Enable light theme',
    themeDark: 'Dark',
    themeLight: 'Light',
    pwaInstalled: 'CaixaPrática installed!',
    dbInitErr: 'Could not initialize local storage.',
    dbUnavailable: 'Local storage unavailable.',
    saved: 'Saved!',
    saveErr: 'Error saving to history.',
    loadingHistory: 'Loading history...',
    noHistory: 'No saved calculations yet.',
    peopleWord: 'people',
    compoundWord: 'compound',
    simpleWord: 'simple',
    bornPrefix: 'DOB',
    copyErr: 'Could not access the clipboard.',
    rateio: {
      errTotal: 'Enter a bill total greater than zero.',
      errPeople: 'Number of people must be between 2 and 20.',
      labelOthers: 'Amount for everyone else',
      labelEach: 'Amount per person',
    },
    mood: {
      emptyChart: 'Log your first day to view the mood chart.',
      todayPrefix: "Today's mood:",
      todaySuffix: '(tap another to update)',
      tapPrompt: 'Tap an emoji to log your day',
      day1: '1 day',
      daysN: (n) => `${n} days`,
      reg1: '1 entry',
      regN: (n) => `${n} entries`,
      loadErr: 'Error loading mood entries.',
      recordedToast: (e) => `Logged today: ${e}`,
      saveErr: 'Error saving mood.',
    },
    lasttime: {
      empty: 'No items tracked yet. Add one above or pick a quick preset.',
      doneToday: 'Done today',
      oneDayAgo: '1 day ago',
      daysAgo: (n) => `${n} days ago`,
      goalEvery: (n) => `target: every ${n} days`,
      overdue: 'Overdue vs. target interval',
      doneNow: 'Done now',
      updated: (item) => `Updated: ${item}`,
      del: 'Delete',
      delAria: (item) => `Delete ${item}`,
      removed: 'Item removed.',
      loadErr: 'Error loading list.',
      emptyName: 'Enter an item name.',
      added: 'Item added!',
      addErr: 'Error adding item.',
    },
    pct: {
      xOf: 'Percentage X (%)',
      yOf: 'Value Y',
      xIs: 'Part X',
      yIs: 'Total Y',
      xChange: 'Percentage (%)',
      yChange: 'Original value',
      errMissing: 'Fill in both numeric values.',
      errZeroY: 'Total value Y cannot be zero.',
      ofWord: 'of',
      formula: 'Formula applied:',
      diffWord: 'Difference',
      upWord: 'increase',
      downWord: 'discount',
    },
    juros: {
      errCapital: 'Enter an initial principal greater than zero.',
      errRate: 'Enter a valid interest rate.',
      errMonths: 'Period must be between 1 and 600 months.',
      monthLabel: (m) => `Month ${m}`,
      monthlyUnit: '% / mo',
    },
    idade: {
      errEmpty: 'Select a date of birth.',
      errFuture: 'Date of birth cannot be in the future.',
      todayBday: 'Today! Happy birthday!',
      daysSuffix: 'days',
      exact: (y, m, d) => `${y} years, ${m} months, ${d} days`,
      signs: [
        'Capricorn', 'Aquarius', 'Pisces', 'Aries', 'Taurus', 'Gemini',
        'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn',
      ],
    },
    times: {
      lowerWords: new Set(['of', 'the', 'and', 'for']),
      count1: '1 name added',
      countN: (n) => `${n} names added`,
      levelOf: (n) => `Skill level for ${n}`,
      levelLabel: (l) => `Level ${l}`,
      removeAria: (n) => `Remove ${n}`,
      errSingle: 'Type a name before adding.',
      imported: (n) => `${n} ${n === 1 ? 'name imported' : 'names imported'}!`,
      errBatch: 'No valid names found in the lines.',
      teamPrefix: 'Team',
      part1: '1 player',
      partN: (n) => `${n} players`,
      errMin2: 'Add at least 2 names to draw teams.',
      errMinTeams: (n) => `Add at least ${n} names to split into ${n} teams.`,
      copyFooter: 'Drawn with CaixaPrática (F2APPS)',
      copied: 'Result copied!',
      imgErr: 'Failed to generate teams image.',
      imgFile: 'teams-caixapratica.png',
      imgSaved: 'Image downloaded!',
      imgOffline: 'Connect once to download the image exporter.',
    },
    orc: {
      prefix: 'QUO',
      simpleTitle: 'Item & amount *',
      completeTitle: '4. Quote items *',
      addItem: '➕ Add item',
      resetSimple: '🔄 Clear',
      resetComplete: '🔄 New quote',
      proActive: (id) => `Pro Active (${id}) · Custom branding unlocked`,
      proStatusActive: 'ACTIVE',
      brandProHelp: 'Pro active: uncheck to generate a PDF without F2APPS branding.',
      freeBadge: 'Free Plan · F2APPS branding included',
      proStatusLocked: 'LOCKED ON FREE',
      brandFreeHelp: 'Required on the free plan (removable with Pro).',
      itemSimple: 'Item',
      itemDesc: 'Item description',
      phSimple: 'e.g. Product, part or service',
      phComplete: 'e.g. Product, setup or delivery',
      valSimple: 'Amount ($)',
      valUnit: 'Unit ($)',
      phMoney: '0.00',
      removeBtn: '🗑️ Remove',
      removeAria: 'Remove item',
      errMin1: 'The quote needs at least 1 item.',
      qtyLabel: 'Qty',
      subtotalLabel: 'Subtotal',
      clearedToast: 'Form cleared from memory.',
      imgInvalid: 'Select a valid image file (PNG, JPG, or WebP).',
      imgTooBig: 'Logo must be 2 MB or smaller.',
      keyInvalid: 'Invalid license key.',
      proUnlocked: 'Pro unlocked in this browser!',
      proDeactivated: 'License removed from this device.',
      errProf: 'Enter the professional or company name.',
      errNoItems: 'Add at least 1 item to the quote.',
      errSimpleDesc: 'Enter a name for every item.',
      errCompDesc: 'Fill in the description for every item.',
      errQtyUnit: 'Quantity and unit price must be greater than zero.',
      errSimpleVal: 'Enter an amount greater than zero for each item.',
      pdfProposal: 'Commercial Proposal / Quote',
      pdfQuote: 'Commercial Quote',
      pdfBrandHeading: 'F2 APPS · Business Solutions',
      pdfBrandSub: 'Micro and macro solutions for everyday work  |  CaixaPrática',
      pdfFooterHeading: 'F2 APPS — Business Solutions',
      pdfFooterSub: 'Micro and macro solutions for everyday work  ·  f2apps.com  ·  @f2.apps',
      pdfFooterSimpleNote: 'Generated 100% locally in your browser with CaixaPrática (no server uploads)',
      pdfFooterValidNote: (d) => `Valid until ${d}  ·  Generated locally with CaixaPrática`,
      pdfValidUntil: (d) => `Quote valid until ${d}`,
      pdfPage: (p, t) => `Page ${p} of ${t}`,
      errCheckFields: 'Please check the highlighted required fields.',
      generatingBtn: '⏳ Generating PDF...',
      pdfDocTitleSimple: 'QUOTE',
      pdfSimpleSource: 'Generated locally via CaixaPrática · F2 APPS',
      pdfIssuedOn: (d) => `Issued on ${d}`,
      pdfColItem: 'Item',
      pdfColValue: 'Amount',
      pdfTotalBox: 'TOTAL AMOUNT',
      pdfSimpleSlug: 'simple-quote',
      pdfNumTitle: (n) => `QUOTE #${n}`,
      pdfIssueValid: (e, d, u) => `Issued: ${e}   |   Valid for: ${d} days (until ${u})`,
      pdfTel: 'Phone/WhatsApp:',
      pdfEmail: 'Email:',
      pdfCity: 'City:',
      pdfClientFallback: 'Client not specified',
      pdfContact: 'Contact:',
      pdfFrom: 'FROM (PROVIDER)',
      pdfTo: 'TO (CLIENT)',
      pdfColDesc: 'Description',
      pdfColQty: 'Qty',
      pdfColUnit: 'Unit',
      pdfColSub: 'Subtotal',
      pdfDiscountPct: (v) => `Discount (${v}%):`,
      pdfDiscountFixed: 'Discount:',
      pdfTotalColon: 'TOTAL:',
      pdfPayment: 'Payment method:',
      pdfNotes: 'Notes / terms:',
      pdfCompleteSlug: 'quote',
      pdfSuccess: 'PDF generated! No data left your device.',
      pdfOfflineErr: 'Connect to the internet once to cache the PDF generator.',
    },
    imc: {
      under: 'Underweight',
      normal: 'Normal weight',
      over: 'Overweight',
      ob1: 'Obesity Class I',
      ob2: 'Obesity Class II',
      ob3: 'Obesity Class III',
      heightCm: 'Height (cm)',
      heightM: 'Height (m)',
      phCm: 'e.g. 175',
      phM: 'e.g. 1.75',
      errWeight: 'Enter a valid weight in kg (e.g. 72).',
      errCm: 'Enter a valid height in centimeters (e.g. 175).',
      errM: 'Enter a valid height in meters (e.g. 1.75).',
      noteMinor: 'For ages under 18, standard assessment uses pediatric age-and-sex percentile growth charts.',
      noteSenior: 'For adults aged 60+, some clinical guidelines reference a healthy range between 22 and 27 kg/m².',
      noteSex: (s) => `Context selected: ${s}. BMI reflects total body mass without distinguishing muscle from body fat.`,
      summary: (bmi, cat, w, h, min, max) =>
        `BMI: ${bmi} (${cat}) | Weight: ${w} kg | Height: ${h} m | Healthy range: ${min} kg to ${max} kg`,
      copied: 'BMI result copied!',
    },
    waShareSuffix: 'Calculated free on CaixaPrática:',
    rateioShare: (perPerson, total, people, tipPct, extraText, url) =>
      `🤝 *Bill Split Summary*\nTotal with tip (${tipPct}%): ${total}\nSplit across ${people} people: *${perPerson} per person*${extraText}\n\nCalculated on CaixaPrática: ${url}`,
    rateioShareExtra: (extraVal) => `\n(Higher-share person: ${extraVal})`,
    timesShare: (teamsText, url) =>
      `${teamsText}\n\nDrawn with CaixaPrática: ${url}`,
    imcShare: (summary, url) =>
      `⚖️ *My BMI Result*\n${summary}\n\nCalculate yours free: ${url}`,
    wa: {
      errPhone: 'Enter a valid phone number including area code.',
      copied: 'WhatsApp link copied!',
      qrDownloaded: 'QR Code PNG downloaded!',
      qrErr: 'Could not generate QR Code right now.',
      qrOffline: 'Connect to the internet once to cache the QR generator.',
      shareText: (link, url) => `📲 My direct WhatsApp chat link:\n${link}\n\nCreate yours free at ${url}`,
    },
    recibo: {
      errAmount: 'Enter a receipt amount greater than zero.',
      errPayer: 'Enter the payer name.',
      errPayee: 'Enter the recipient / issuer name.',
      errDesc: 'Describe the item, product, or service for this receipt.',
      docTitle: 'PAYMENT RECEIPT',
      copy1: 'COPY 1 — PAYER / CLIENT',
      copy2: 'COPY 2 — ISSUER',
      receivedFrom: 'Received from:',
      docNumPrefix: 'Tax ID / Ref:',
      sumOf: 'The sum of:',
      referentTo: 'For / Description:',
      paymentLabel: 'Payment method:',
      issuedBy: 'Issued by:',
      signatureLine: 'Authorized Signature',
      generating: '⏳ Generating PDF Receipt...',
      success: 'PDF Receipt generated! No data left your device.',
      offlineErr: 'Connect to the internet once to cache the PDF engine.',
      slug: 'receipt',
      waShare: (num, amount, payee, desc, url) =>
        `🧾 *Receipt #${num}*\nAmount: ${amount}\nIssuer: ${payee}\nFor: ${desc}\n\nCreate free PDF receipts: ${url}`,
    },
    margem: {
      errCost: 'Enter a base unit cost greater than zero.',
      errNegative: 'Fees, commissions, and extra costs cannot be negative.',
      errMarginLimit: 'Fees + commission + desired profit margin must be below 100%.',
      copied: 'Pricing breakdown copied!',
      shareText: (price, cost, marginPct, profit, mult, url) =>
        `🏷️ *Pricing Breakdown (CaixaPrática)*\nTotal cost: ${cost}\nIdeal selling price: *${price}*\nNet profit (${marginPct}%): ${profit} (Markup ${mult}x)\n\nCalculate free: ${url}`,
    },
    assinatura: {
      errEmpty: 'Draw your signature or type your name before exporting.',
      errPhotoType: 'Please choose a valid JPG, PNG, or WebP image.',
      errPhotoSize: 'Image must be 5 MB or smaller.',
      dlSuccess: 'Signature PNG downloaded! Nothing left your device.',
      dlCardSuccess: 'Email signature PNG downloaded! Nothing left your device.',
      copyImgSuccess: 'Signature image copied to clipboard!',
      copyImgUnsupported: 'Direct PNG copy is unavailable in this browser; use Download PNG.',
      copyEmailSuccess: 'Formatted email signature copied! Paste directly into Gmail or Outlook.',
      copyHtmlSuccess: 'Email signature HTML code copied!',
      photoReady: 'Photo or logo applied locally to your signature.',
      photoRemoved: 'Photo removed. Default editorial emblem restored.',
      defaultName: 'Claire Bennett',
      defaultRole: 'Creative Director',
      defaultEmail: 'claire@northstarstudio.co',
      defaultPhone: '(415) 890-2410',
      defaultSite: 'www.northstarstudio.co',
      defaultAddress: '450 Sutter St · San Francisco, CA',
      cleared: 'Signature reset.',
    },
    orcPresets: {
      eletricista: {
        mode: 'completo',
        profHint: 'Apex Electrical & Maintenance',
        notes: 'Includes certified labor and standard safety inspection. 90-day workmanship warranty.',
        items: [
          { desc: 'Breaker panel inspection & main breaker replacement', qty: '1', unit: '220' },
          { desc: '20A grounded outlet installation', qty: '3', unit: '75' },
          { desc: 'LED ceiling fixture installation', qty: '4', unit: '55' },
        ],
      },
      designer: {
        mode: 'completo',
        profHint: 'Studio North Brand Design',
        notes: '50% upon approval and 50% on final delivery (SVG, PNG, PDF source files). Includes up to 2 revision rounds.',
        items: [
          { desc: 'Brand identity design & visual guidelines', qty: '1', unit: '950' },
          { desc: 'Editable social media template kit (6 layouts)', qty: '1', unit: '320' },
        ],
      },
      'social-media': {
        mode: 'completo',
        profHint: 'Pulse Digital Growth',
        notes: 'Monthly retainer with no long-term lock-in. Includes content calendar, copywriting, and monthly analytics report.',
        items: [
          { desc: 'Monthly Instagram & LinkedIn management (12 posts + Reels)', qty: '1', unit: '850' },
          { desc: 'Paid ad campaign setup & monthly optimization', qty: '1', unit: '400' },
        ],
      },
      prestador: {
        mode: 'simples',
        profHint: 'ProHome Maintenance Services',
        notes: 'Quote valid for 15 days. Scheduled upon confirmation.',
        items: [
          { desc: 'Specialized technical labor & on-site call', qty: '1', unit: '180' },
          { desc: 'Replacement parts and consumables', qty: '1', unit: '90' },
        ],
      },
    },
  },
  es: {
    online: 'En línea',
    offline: 'Sin conexión',
    langLabel: 'Idioma',
    themeToDark: 'Cambiar a tema oscuro',
    themeToLight: 'Cambiar a tema claro',
    themeActDark: 'Activar tema oscuro',
    themeActLight: 'Activar tema claro',
    themeDark: 'Oscuro',
    themeLight: 'Claro',
    pwaInstalled: '¡CaixaPrática instalado!',
    dbInitErr: 'No se pudo iniciar el almacenamiento local.',
    dbUnavailable: 'Almacenamiento local no disponible.',
    saved: '¡Guardado!',
    saveErr: 'Error al guardar en el historial.',
    loadingHistory: 'Cargando historial...',
    noHistory: 'Aún no hay cálculos guardados.',
    peopleWord: 'personas',
    compoundWord: 'compuesto',
    simpleWord: 'simple',
    bornPrefix: 'Nac.',
    copyErr: 'No se pudo acceder al portapapeles.',
    rateio: {
      errTotal: 'Ingresa un total de la cuenta mayor que cero.',
      errPeople: 'El número de personas debe estar entre 2 y 20.',
      labelOthers: 'Monto para las demás personas',
      labelEach: 'Monto por persona',
    },
    mood: {
      emptyChart: 'Registra tu primer día para ver el gráfico.',
      todayPrefix: 'Ánimo de hoy:',
      todaySuffix: '(toca otro para cambiar)',
      tapPrompt: 'Toca un emoji para registrar tu día',
      day1: '1 día',
      daysN: (n) => `${n} días`,
      reg1: '1 registro',
      regN: (n) => `${n} registros`,
      loadErr: 'Error al cargar registros de ánimo.',
      recordedToast: (e) => `Registrado hoy: ${e}`,
      saveErr: 'Error al guardar estado de ánimo.',
    },
    lasttime: {
      empty: 'No hay tareas registradas. Agrega una arriba o usa una sugerencia rápida.',
      doneToday: 'Hecho hoy',
      oneDayAgo: 'Hace 1 día',
      daysAgo: (n) => `Hace ${n} días`,
      goalEvery: (n) => `meta: cada ${n} días`,
      overdue: 'Superó el intervalo sugerido',
      doneNow: 'Hecho ahora',
      updated: (item) => `Actualizado: ${item}`,
      del: 'Eliminar',
      delAria: (item) => `Eliminar ${item}`,
      removed: 'Elemento eliminado.',
      loadErr: 'Error al cargar la lista.',
      emptyName: 'Escribe el nombre de la tarea.',
      added: '¡Elemento agregado!',
      addErr: 'Error al agregar elemento.',
    },
    pct: {
      xOf: 'Porcentaje X (%)',
      yOf: 'Valor Y',
      xIs: 'Parte X',
      yIs: 'Total Y',
      xChange: 'Porcentaje (%)',
      yChange: 'Valor original',
      errMissing: 'Completa ambos valores numéricos.',
      errZeroY: 'El valor total Y no puede ser cero.',
      ofWord: 'de',
      formula: 'Fórmula aplicada:',
      diffWord: 'Diferencia',
      upWord: 'incremento',
      downWord: 'descuento',
    },
    juros: {
      errCapital: 'Ingresa un capital inicial mayor que cero.',
      errRate: 'Ingresa una tasa de interés válida.',
      errMonths: 'El plazo debe estar entre 1 y 600 meses.',
      monthLabel: (m) => `Mes ${m}`,
      monthlyUnit: '% mensual',
    },
    idade: {
      errEmpty: 'Selecciona una fecha de nacimiento.',
      errFuture: 'La fecha de nacimiento no puede estar en el futuro.',
      todayBday: '¡Hoy! ¡Feliz cumpleaños!',
      daysSuffix: 'días',
      exact: (y, m, d) => `${y} años, ${m} meses y ${d} días`,
      signs: [
        'Capricornio', 'Acuario', 'Piscis', 'Aries', 'Tauro', 'Géminis',
        'Cáncer', 'Leo', 'Virgo', 'Libra', 'Escorpio', 'Sagitario', 'Capricornio',
      ],
    },
    times: {
      lowerWords: new Set(['de', 'del', 'la', 'las', 'el', 'los', 'y']),
      count1: '1 nombre agregado',
      countN: (n) => `${n} nombres agregados`,
      levelOf: (n) => `Nivel de ${n}`,
      levelLabel: (l) => `Nivel ${l}`,
      removeAria: (n) => `Eliminar ${n}`,
      errSingle: 'Escribe un nombre antes de agregar.',
      imported: (n) => `¡${n} ${n === 1 ? 'nombre importado' : 'nombres importados'}!`,
      errBatch: 'No se encontraron nombres válidos en las líneas.',
      teamPrefix: 'Equipo',
      part1: '1 participante',
      partN: (n) => `${n} participantes`,
      errMin2: 'Agrega al menos 2 nombres para sortear los equipos.',
      errMinTeams: (n) => `Agrega al menos ${n} nombres para dividir en ${n} equipos.`,
      copyFooter: 'Sorteado con CaixaPrática (F2APPS)',
      copied: '¡Resultado copiado!',
      imgErr: 'No se pudo generar la imagen de los equipos.',
      imgFile: 'equipos-caixapratica.png',
      imgSaved: '¡Imagen descargada!',
      imgOffline: 'Conéctate una vez a internet para descargar el exportador de imagen.',
    },
    orc: {
      prefix: 'PRES',
      simpleTitle: 'Ítem y valor *',
      completeTitle: '4. Ítems del presupuesto *',
      addItem: '➕ Agregar ítem',
      resetSimple: '🔄 Limpiar',
      resetComplete: '🔄 Nuevo presupuesto',
      proActive: (id) => `Versión Pro Activa (${id}) · Marca personalizada habilitada`,
      proStatusActive: 'ACTIVO',
      brandProHelp: 'Versión Pro activa: puedes desmarcar para generar el PDF sin la marca F2APPS.',
      freeBadge: 'Versión Gratis · Marca F2APPS incluida',
      proStatusLocked: 'BLOQUEADO EN GRATIS',
      brandFreeHelp: 'Obligatorio en versión gratis (opcional en versión Pro).',
      itemSimple: 'Ítem',
      itemDesc: 'Descripción del ítem',
      phSimple: 'Ej.: Producto, pieza o servicio',
      phComplete: 'Ej.: Producto, instalación o entrega',
      valSimple: 'Valor ($)',
      valUnit: 'Unitario ($)',
      phMoney: '0.00',
      removeBtn: '🗑️ Quitar',
      removeAria: 'Quitar ítem',
      errMin1: 'El presupuesto necesita al menos 1 ítem.',
      qtyLabel: 'Cant.',
      subtotalLabel: 'Subtotal',
      clearedToast: 'Formulario limpiado en memoria.',
      imgInvalid: 'Selecciona una imagen válida (PNG, JPG o WebP).',
      imgTooBig: 'El logo debe pesar máximo 2 MB.',
      keyInvalid: 'Clave inválida.',
      proUnlocked: '¡Versión Pro desbloqueada en este navegador!',
      proDeactivated: 'Licencia eliminada de este dispositivo.',
      errProf: 'Ingresa el nombre del profesional o empresa.',
      errNoItems: 'Agrega al menos 1 ítem al presupuesto.',
      errSimpleDesc: 'Ingresa el nombre de todos los ítems.',
      errCompDesc: 'Completa la descripción de todos los ítems.',
      errQtyUnit: 'La cantidad y el valor unitario deben ser mayores que cero.',
      errSimpleVal: 'Ingresa un valor mayor que cero para cada ítem.',
      pdfProposal: 'Propuesta Comercial / Presupuesto',
      pdfQuote: 'Presupuesto Comercial',
      pdfBrandHeading: 'F2 APPS · Soluciones para Negocios',
      pdfBrandSub: 'Micro y macro soluciones para el día a día  |  CaixaPrática',
      pdfFooterHeading: 'F2 APPS — Soluciones para Negocios',
      pdfFooterSub: 'Micro y macro soluciones para el día a día  ·  f2apps.com  ·  @f2.apps',
      pdfFooterSimpleNote: 'Documento generado 100% en tu navegador con CaixaPrática (sin envío a servidores)',
      pdfFooterValidNote: (d) => `Presupuesto válido hasta ${d}  ·  Generado localmente con CaixaPrática`,
      pdfValidUntil: (d) => `Presupuesto válido hasta ${d}`,
      pdfPage: (p, t) => `Página ${p} de ${t}`,
      errCheckFields: 'Revisa los campos obligatorios resaltados.',
      generatingBtn: '⏳ Generando PDF...',
      pdfDocTitleSimple: 'PRESUPUESTO',
      pdfSimpleSource: 'Documento generado vía CaixaPrática · F2 APPS',
      pdfIssuedOn: (d) => `Emitido el ${d}`,
      pdfColItem: 'Ítem',
      pdfColValue: 'Valor',
      pdfTotalBox: 'IMPORTE TOTAL',
      pdfSimpleSlug: 'presupuesto-simple',
      pdfNumTitle: (n) => `PRESUPUESTO Nº ${n}`,
      pdfIssueValid: (e, d, u) => `Emisión: ${e}   |   Validez: ${d} días (hasta ${u})`,
      pdfTel: 'Tel/WhatsApp:',
      pdfEmail: 'Correo:',
      pdfCity: 'Ciudad:',
      pdfClientFallback: 'Cliente no especificado',
      pdfContact: 'Contacto:',
      pdfFrom: 'DE (PROVEEDOR)',
      pdfTo: 'PARA (CLIENTE)',
      pdfColDesc: 'Descripción',
      pdfColQty: 'Cant.',
      pdfColUnit: 'Unit.',
      pdfColSub: 'Subtotal',
      pdfDiscountPct: (v) => `Descuento (${v}%):`,
      pdfDiscountFixed: 'Descuento:',
      pdfTotalColon: 'TOTAL:',
      pdfPayment: 'Forma de pago:',
      pdfNotes: 'Observaciones / condiciones:',
      pdfCompleteSlug: 'presupuesto',
      pdfSuccess: '¡PDF generado! Ningún dato salió de tu dispositivo.',
      pdfOfflineErr: 'Conéctate a internet una vez para descargar el generador de PDF.',
    },
    imc: {
      under: 'Bajo peso',
      normal: 'Peso normal',
      over: 'Sobrepeso',
      ob1: 'Obesidad Grado I',
      ob2: 'Obesidad Grado II',
      ob3: 'Obesidad Grado III',
      heightCm: 'Altura (cm)',
      heightM: 'Altura (m)',
      phCm: 'Ej.: 175',
      phM: 'Ej.: 1.75',
      errWeight: 'Ingresa un peso válido en kg (ej.: 72).',
      errCm: 'Ingresa una altura válida en centímetros (ej.: 175).',
      errM: 'Ingresa una altura válida en metros (ej.: 1.75).',
      noteMinor: 'Para menores de 18 años, la evaluación adecuada utiliza percentiles pediátricos por edad y sexo.',
      noteSenior: 'Para mayores de 60 años, algunas guías clínicas consideran un rango saludable entre 22 y 27 kg/m².',
      noteSex: (s) => `Contexto indicado: ${s}. El cálculo considera la masa total sin distinguir músculo de grasa.`,
      summary: (bmi, cat, w, h, min, max) =>
        `IMC: ${bmi} (${cat}) | Peso: ${w} kg | Altura: ${h} m | Rango saludable: ${min} kg a ${max} kg`,
      copied: '¡Resultado del IMC copiado!',
    },
    waShareSuffix: 'Calculado gratis en CaixaPrática:',
    rateioShare: (perPerson, total, people, tipPct, extraText, url) =>
      `🤝 *División de Cuenta*\nTotal con propina (${tipPct}%): ${total}\nEntre ${people} personas: *${perPerson} por persona*${extraText}\n\nCalculado en CaixaPrática: ${url}`,
    rateioShareExtra: (extraVal) => `\n(Quien pidió más caro: ${extraVal})`,
    timesShare: (teamsText, url) =>
      `${teamsText}\n\nSorteado con CaixaPrática: ${url}`,
    imcShare: (summary, url) =>
      `⚖️ *Mi resultado de IMC*\n${summary}\n\nCalcula el tuyo gratis: ${url}`,
    wa: {
      errPhone: 'Ingresa un número de teléfono válido con código de área.',
      copied: '¡Enlace de WhatsApp copiado!',
      qrDownloaded: '¡Código QR en PNG descargado!',
      qrErr: 'No se pudo generar el código QR ahora.',
      qrOffline: 'Conéctate a internet una vez para cargar el generador de QR.',
      shareText: (link, url) => `📲 Mi enlace directo de WhatsApp:\n${link}\n\nCrea el tuyo gratis en ${url}`,
    },
    recibo: {
      errAmount: 'Ingresa un importe mayor que cero.',
      errPayer: 'Ingresa el nombre de quien realiza el pago.',
      errPayee: 'Ingresa el nombre de quien recibe (emisor).',
      errDesc: 'Describe el producto, ítem o servicio del recibo.',
      docTitle: 'RECIBO DE PAGO',
      copy1: '1ª COPIA — CLIENTE / PAGADOR',
      copy2: '2ª COPIA — EMISOR',
      receivedFrom: 'Recibí(mos) de:',
      docNumPrefix: 'ID / NIF / RFC:',
      sumOf: 'La cantidad de:',
      referentTo: 'En concepto de:',
      paymentLabel: 'Forma de pago:',
      issuedBy: 'Emisor:',
      signatureLine: 'Firma del Emisor',
      generating: '⏳ Generando Recibo PDF...',
      success: '¡Recibo en PDF generado! Ningún dato salió de tu dispositivo.',
      offlineErr: 'Conéctate a internet una vez para descargar el generador de PDF.',
      slug: 'recibo',
      waShare: (num, amount, payee, desc, url) =>
        `🧾 *Recibo Nº ${num}*\nImporte: ${amount}\nEmisor: ${payee}\nConcepto: ${desc}\n\nEmite recibos gratis en PDF: ${url}`,
    },
    margem: {
      errCost: 'Ingresa un costo base mayor que cero.',
      errNegative: 'Comisiones, impuestos y costos extra no pueden ser negativos.',
      errMarginLimit: 'La suma de impuestos + comisión + margen deseado debe ser menor al 100%.',
      copied: '¡Resumen de precios copiado!',
      shareText: (price, cost, marginPct, profit, mult, url) =>
        `🏷️ *Cálculo de Precio (CaixaPrática)*\nCosto total: ${cost}\nPrecio de venta ideal: *${price}*\nGanancia neta (${marginPct}%): ${profit} (Markup ${mult}x)\n\nCalcula gratis: ${url}`,
    },
    assinatura: {
      errEmpty: 'Dibuja tu firma o escribe tu nombre antes de descargar.',
      errPhotoType: 'Elige una imagen JPG, PNG o WebP válida.',
      errPhotoSize: 'La foto o logotipo debe pesar máximo 5 MB.',
      dlSuccess: '¡Firma en PNG descargada! Ningún dato salió de tu dispositivo.',
      dlCardSuccess: '¡Tarjeta de firma PNG descargada! Ningún dato salió de tu dispositivo.',
      copyImgSuccess: '¡Imagen de la firma copiada!',
      copyImgUnsupported: 'Tu navegador no permite copiar PNG directo; usa Descargar PNG.',
      copyEmailSuccess: '¡Firma con formato copiada! Pégala directo en Gmail u Outlook.',
      copyHtmlSuccess: '¡Código HTML de la firma copiado!',
      photoReady: 'Foto o logotipo aplicado localmente en tu firma.',
      photoRemoved: 'Foto eliminada. Emblema editorial restaurado.',
      defaultName: 'Lucía Fernández',
      defaultRole: 'Directora Creativa',
      defaultEmail: 'lucia@estudiotrazo.es',
      defaultPhone: '(91) 542-8190',
      defaultSite: 'www.estudiotrazo.es',
      defaultAddress: 'Calle Alcalá, 210 · Madrid',
      cleared: 'Firma restablecida.',
    },
    orcPresets: {
      eletricista: {
        mode: 'completo',
        profHint: 'Instalaciones Eléctricas Sol',
        notes: 'Incluye mano de obra certificada e inspección de seguridad. Garantía de 90 días en trabajos.',
        items: [
          { desc: 'Cambio de disyuntor y revisión de tablero eléctrico', qty: '1', unit: '180' },
          { desc: 'Instalación de toma de corriente 20A con puesta a tierra', qty: '3', unit: '60' },
          { desc: 'Instalación de luminaria / panel LED', qty: '4', unit: '45' },
        ],
      },
      designer: {
        mode: 'completo',
        profHint: 'Estudio Creativo Visual',
        notes: '50% al aprobar y 50% en la entrega final (SVG, PNG y PDF). Incluye hasta 2 rondas de cambios.',
        items: [
          { desc: 'Diseño de identidad visual y manual de marca', qty: '1', unit: '850' },
          { desc: 'Kit de 6 plantillas editables para redes sociales', qty: '1', unit: '280' },
        ],
      },
      'social-media': {
        mode: 'completo',
        profHint: 'Agencia Pulso Digital',
        notes: 'Servicio mensual sin permanencia obligatoria. Incluye calendario editorial, copys y reporte mensual.',
        items: [
          { desc: 'Gestión mensual de Instagram y Facebook (12 posts + Reels)', qty: '1', unit: '750' },
          { desc: 'Configuración y optimización de campañas publicitarias', qty: '1', unit: '350' },
        ],
      },
      prestador: {
        mode: 'simples',
        profHint: 'Mantenimiento Integral Express',
        notes: 'Presupuesto válido por 15 días. Se agenda tras confirmación.',
        items: [
          { desc: 'Mano de obra técnica especializada y traslado', qty: '1', unit: '160' },
          { desc: 'Repuestos e insumos básicos', qty: '1', unit: '75' },
        ],
      },
    },
  },
};

const M = CP_I18N[CP_LOCALE];

function showToast(message, type = 'success') {
  const stack = document.getElementById('toast-stack');
  if (!stack) return;
  const toast = document.createElement('div');
  toast.className = 'cp-toast';
  toast.dataset.type = type;
  toast.textContent = message;
  stack.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2800);
}

function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function initConnectivityBadge() {
  const badge = document.getElementById('network-status');
  if (!badge) return;
  const update = () => {
    const isOnline = navigator.onLine;
    badge.dataset.online = String(isOnline);
    badge.textContent = isOnline ? M.online : M.offline;
  };
  window.addEventListener('online', update);
  window.addEventListener('offline', update);
  update();
}

function getLocalizedRouteForCurrentPage(targetLocale) {
  let path = window.location.pathname || '/caixa-pratica/';
  path = path.replace(/^\/(en|es)(?=\/|$)/, '');
  if (!path.startsWith('/caixa-pratica')) {
    path = '/caixa-pratica/';
  }
  if (!path.endsWith('/') && !path.endsWith('.html')) {
    path += '/';
  }
  if (targetLocale === 'en') return `/en${path}`;
  if (targetLocale === 'es') return `/es${path}`;
  return path;
}

function initLanguageSwitcher() {
  if (document.getElementById('cp-lang-switch')) return;
  const topbarRight = document.querySelector('.cp-topbar-right');
  if (!topbarRight) return;

  const nav = document.createElement('div');
  nav.id = 'cp-lang-switch';
  nav.className = 'cp-lang-switch';
  nav.setAttribute('role', 'group');
  nav.setAttribute('aria-label', M.langLabel);

  const langs = [
    { code: 'pt', label: 'PT', hreflang: 'pt-BR', title: 'Português' },
    { code: 'en', label: 'EN', hreflang: 'en', title: 'English' },
    { code: 'es', label: 'ES', hreflang: 'es', title: 'Español' },
  ];

  for (const lang of langs) {
    const link = document.createElement('a');
    link.className = 'cp-lang-link';
    link.href = getLocalizedRouteForCurrentPage(lang.code);
    link.hreflang = lang.hreflang;
    link.lang = lang.hreflang;
    link.title = lang.title;
    link.textContent = lang.label;
    if (CP_LOCALE === lang.code) {
      link.setAttribute('aria-current', 'page');
    }
    nav.appendChild(link);
  }

  const themeBtn = document.getElementById('btn-theme-toggle');
  const networkStatus = document.getElementById('network-status');
  if (themeBtn && themeBtn.parentNode === topbarRight) {
    topbarRight.insertBefore(nav, themeBtn);
  } else if (networkStatus && networkStatus.parentNode === topbarRight) {
    topbarRight.insertBefore(nav, networkStatus);
  } else {
    topbarRight.prepend(nav);
  }
}

const THEME_STORAGE_KEY = 'cp-theme';

function getStoredTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  } catch {
    return 'dark';
  }
}

function saveTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore when storage is blocked
  }
}

function applyThemeToDocument(theme) {
  const normalized = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.cpTheme = normalized;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', normalized === 'light' ? '#f8fafc' : '#0f1115');
  }
  return normalized;
}

function initThemeToggle() {
  let currentTheme = applyThemeToDocument(getStoredTheme());
  const topbarRight = document.querySelector('.cp-topbar-right');
  if (!topbarRight) return;

  let toggleBtn = document.getElementById('btn-theme-toggle');
  if (!toggleBtn) {
    toggleBtn = document.createElement('button');
    toggleBtn.id = 'btn-theme-toggle';
    toggleBtn.type = 'button';
    toggleBtn.className = 'cp-theme-btn';
    const networkStatus = document.getElementById('network-status');
    if (networkStatus && networkStatus.parentNode === topbarRight) {
      topbarRight.insertBefore(toggleBtn, networkStatus);
    } else {
      topbarRight.prepend(toggleBtn);
    }
  }

  const sunSvg =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  const moonSvg =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  const renderButton = () => {
    const isLight = currentTheme === 'light';
    toggleBtn.setAttribute('aria-label', isLight ? M.themeToDark : M.themeToLight);
    toggleBtn.setAttribute('aria-pressed', String(isLight));
    toggleBtn.title = isLight ? M.themeActDark : M.themeActLight;
    toggleBtn.innerHTML = `${isLight ? moonSvg : sunSvg}<span class="cp-theme-btn-label">${
      isLight ? M.themeDark : M.themeLight
    }</span>`;
  };

  renderButton();

  toggleBtn.addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyThemeToDocument(currentTheme);
    saveTheme(currentTheme);
    renderButton();
  });

  window.addEventListener('storage', (event) => {
    if (event.key === THEME_STORAGE_KEY && (event.newValue === 'light' || event.newValue === 'dark')) {
      currentTheme = applyThemeToDocument(event.newValue);
      renderButton();
    }
  });
}

function initPWA() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .register('/caixa-pratica/sw.js', { scope: '/caixa-pratica/' })
      .catch((err) => {
        console.warn('Falha ao registrar Service Worker:', err);
      });
  }

  let deferredInstallPrompt = null;
  const installBtn = document.getElementById('btn-install-pwa');
  const iosModal = document.getElementById('ios-install-modal');
  const iosModalClose = document.getElementById('ios-modal-close');
  if (!installBtn) return;

  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

  if (!isStandalone && isIOS) {
    installBtn.hidden = false;
  }

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (!isStandalone) {
      installBtn.hidden = false;
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    installBtn.hidden = true;
    showToast(M.pwaInstalled);
  });

  installBtn.addEventListener('click', async () => {
    if (deferredInstallPrompt) {
      await deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      if (outcome === 'accepted') {
        installBtn.hidden = true;
      }
      deferredInstallPrompt = null;
    } else if (isIOS && iosModal) {
      iosModal.hidden = false;
    }
  });

  if (iosModalClose && iosModal) {
    iosModalClose.addEventListener('click', () => {
      iosModal.hidden = true;
    });
  }
}

/* ------------------------------------------------------------
   BANCO LOCAL PGLITE (INDEXEDDB) — COMPARTILHADO ENTRE SUBPÁGINAS
   ------------------------------------------------------------ */
let db = null;
let dbInitPromise = null;

async function initDatabase() {
  if (db) return db;
  if (dbInitPromise) return dbInitPromise;

  dbInitPromise = (async () => {
    try {
      const { PGlite } = await import(
        'https://cdn.jsdelivr.net/npm/@electric-sql/pglite/dist/index.js'
      );
      db = new PGlite('idb://caixapratica-db');
      if (db.waitReady) {
        await db.waitReady;
      }

      await db.exec(`
        CREATE TABLE IF NOT EXISTS cp_calc_history (
          id          SERIAL PRIMARY KEY,
          app         TEXT NOT NULL,
          input_json  JSONB NOT NULL,
          output_json JSONB NOT NULL,
          created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS cp_mood (
          day        DATE PRIMARY KEY,
          score      SMALLINT NOT NULL CHECK (score BETWEEN 1 AND 5),
          emoji      TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS cp_lasttime (
          id        SERIAL PRIMARY KEY,
          item      TEXT NOT NULL,
          last_done TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          UNIQUE(item)
        );

        ALTER TABLE cp_lasttime ADD COLUMN IF NOT EXISTS interval_days INTEGER;
      `);
    } catch (err) {
      console.error('Erro ao inicializar armazenamento local:', err);
      showToast(M.dbInitErr, 'error');
      dbInitPromise = null;
    }
    return db;
  })();

  return dbInitPromise;
}

async function saveCalcHistory(appName, inputObj, outputObj) {
  if (!db) await initDatabase();
  if (!db) {
    showToast(M.dbUnavailable, 'error');
    return;
  }
  try {
    await db.query(
      'INSERT INTO cp_calc_history (app, input_json, output_json) VALUES ($1, $2::jsonb, $3::jsonb)',
      [appName, JSON.stringify(inputObj), JSON.stringify(outputObj)]
    );
    showToast(M.saved);
    await renderHistoryFor(appName);
  } catch (err) {
    console.error(err);
    showToast(M.saveErr, 'error');
  }
}

async function renderHistoryFor(appName) {
  const containerMap = {
    rateio: 'rateio-history-list',
    porcentagem: 'pct-history-list',
    juros: 'juros-history-list',
    idade: 'idade-history-list',
  };
  const targetEl = document.getElementById(containerMap[appName]);
  if (!targetEl) return;
  if (!db) {
    targetEl.innerHTML = `<div class="cp-history-item">${M.loadingHistory}</div>`;
    await initDatabase();
  }
  if (!db) return;

  try {
    const res = await db.query(
      `SELECT id, input_json, output_json, created_at
       FROM cp_calc_history
       WHERE app = $1
       ORDER BY created_at DESC
       LIMIT 6`,
      [appName]
    );

    if (res.rows.length === 0) {
      targetEl.innerHTML =
        `<div class="cp-history-item" style="color: var(--cp-muted);">${M.noHistory}</div>`;
      return;
    }

    targetEl.innerHTML = '';
    for (const row of res.rows) {
      const div = document.createElement('div');
      div.className = 'cp-history-item';

      const summary = document.createElement('span');
      const out = row.output_json;
      const inp = row.input_json;

      if (appName === 'rateio') {
        summary.textContent = `${brlFormatter.format(inp.total)} ÷ ${inp.pessoas} ${M.peopleWord} → ${brlFormatter.format(out.perPerson)}`;
      } else if (appName === 'porcentagem') {
        summary.textContent = `${out.label}: ${out.display}`;
      } else if (appName === 'juros') {
        summary.textContent = `${brlFormatter.format(inp.capital)} (${inp.months}m, ${inp.type === 'compound' ? M.compoundWord : M.simpleWord}) → ${brlFormatter.format(out.montante)}`;
      } else if (appName === 'idade') {
        summary.textContent = `${M.bornPrefix} ${inp.dob} → ${out.exact} (${out.zodiac})`;
      }

      const dateSpan = document.createElement('span');
      dateSpan.style.color = 'var(--cp-muted)';
      dateSpan.textContent = new Date(row.created_at).toLocaleString(CP_INTL, {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      });

      div.append(summary, dateSpan);
      targetEl.appendChild(div);
    }
  } catch (err) {
    console.error(err);
  }
}

/* ------------------------------------------------------------
   MICRO-APP 1: CALCULADORA DE RATEIO
   ------------------------------------------------------------ */
function setupRateio() {
  const rateioTotalEl = document.getElementById('rateio-total');
  const rateioPessoasEl = document.getElementById('rateio-pessoas');
  const rateioTipToggle = document.getElementById('rateio-tip-toggle');
  const rateioTipOptions = document.getElementById('rateio-tip-options');
  const rateioTipCustom = document.getElementById('rateio-tip-custom');
  const rateioExtraToggle = document.getElementById('rateio-extra-toggle');
  const rateioExtraBox = document.getElementById('rateio-extra-box');
  const rateioExtraSlider = document.getElementById('rateio-extra-slider');
  const rateioExtraLabel = document.getElementById('rateio-extra-label');
  const rateioErrorEl = document.getElementById('rateio-error');
  if (!rateioTotalEl) return;

  let currentTipPct = 10;
  let lastRateioSnapshot = null;

  function computeRateio() {
    const total = parseFloat(rateioTotalEl.value);
    const pessoas = parseInt(rateioPessoasEl.value, 10);
    const tipActive = rateioTipToggle.checked;
    const tipPct = tipActive ? Math.max(0, parseFloat(rateioTipCustom.value) || 0) : 0;
    const extraActive = rateioExtraToggle.checked;
    const extraPct = extraActive ? parseInt(rateioExtraSlider.value, 10) : 0;

    if (!Number.isFinite(total) || total <= 0) {
      rateioErrorEl.textContent = M.rateio.errTotal;
      rateioErrorEl.hidden = false;
      lastRateioSnapshot = null;
      return;
    }
    if (!Number.isInteger(pessoas) || pessoas < 2 || pessoas > 20) {
      rateioErrorEl.textContent = M.rateio.errPeople;
      rateioErrorEl.hidden = false;
      lastRateioSnapshot = null;
      return;
    }
    rateioErrorEl.hidden = true;

    const tipValue = total * (tipPct / 100);
    const grandTotal = total + tipValue;

    let basePerPerson = grandTotal / pessoas;
    let extraPersonValue = basePerPerson;
    let diffValue = 0;

    if (extraActive) {
      const weightExtra = 1 + extraPct / 100;
      const totalWeight = pessoas - 1 + weightExtra;
      basePerPerson = grandTotal / totalWeight;
      extraPersonValue = basePerPerson * weightExtra;
      diffValue = extraPersonValue - basePerPerson;
    }

    document.getElementById('rateio-main-label').textContent = extraActive
      ? M.rateio.labelOthers
      : M.rateio.labelEach;
    document.getElementById('rateio-per-person').textContent = brlFormatter.format(basePerPerson);
    document.getElementById('rateio-tip-value').textContent = brlFormatter.format(tipValue);
    document.getElementById('rateio-grand-total').textContent = brlFormatter.format(grandTotal);

    const diffCard = document.getElementById('rateio-diff-card');
    const deltaCard = document.getElementById('rateio-diff-delta-card');
    diffCard.hidden = !extraActive;
    deltaCard.hidden = !extraActive;

    if (extraActive) {
      document.getElementById('rateio-extra-person').textContent = brlFormatter.format(extraPersonValue);
      document.getElementById('rateio-diff-value').textContent = brlFormatter.format(diffValue);
    }

    lastRateioSnapshot = {
      input: { total, pessoas, tipPct, extraPct },
      output: {
        perPerson: Number(basePerPerson.toFixed(2)),
        tipValue: Number(tipValue.toFixed(2)),
        grandTotal: Number(grandTotal.toFixed(2)),
        extraPerson: Number(extraPersonValue.toFixed(2)),
        diff: Number(diffValue.toFixed(2)),
      },
    };

    const rateioWaBtn = document.getElementById('rateio-wa-btn');
    if (rateioWaBtn) {
      const extraNote = extraActive ? M.rateioShareExtra(brlFormatter.format(extraPersonValue)) : '';
      const shareUrl = `https://f2apps.com${getLocalizedRouteForCurrentPage(CP_LOCALE)}`;
      const msg = M.rateioShare(
        brlFormatter.format(basePerPerson),
        brlFormatter.format(grandTotal),
        pessoas,
        numFormatter.format(tipPct),
        extraNote,
        shareUrl
      );
      rateioWaBtn.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
      rateioWaBtn.removeAttribute('aria-disabled');
    }
  }

  document.querySelectorAll('[data-tip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentTipPct = parseFloat(btn.dataset.tip);
      rateioTipCustom.value = String(currentTipPct);
      document.querySelectorAll('[data-tip]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      computeRateio();
    });
  });

  rateioTipCustom.addEventListener('input', () => {
    document.querySelectorAll('[data-tip]').forEach((b) => b.classList.remove('active'));
    computeRateio();
  });

  rateioTipToggle.addEventListener('change', () => {
    rateioTipOptions.hidden = !rateioTipToggle.checked;
    computeRateio();
  });

  rateioExtraToggle.addEventListener('change', () => {
    rateioExtraBox.hidden = !rateioExtraToggle.checked;
    computeRateio();
  });

  rateioExtraSlider.addEventListener('input', () => {
    rateioExtraLabel.textContent = `${rateioExtraSlider.value}%`;
    computeRateio();
  });

  rateioTotalEl.addEventListener('input', computeRateio);
  rateioPessoasEl.addEventListener('input', computeRateio);

  document.getElementById('rateio-save-btn').addEventListener('click', () => {
    if (!lastRateioSnapshot) return;
    saveCalcHistory('rateio', lastRateioSnapshot.input, lastRateioSnapshot.output);
  });

  computeRateio();
  renderHistoryFor('rateio');
}

/* ------------------------------------------------------------
   MICRO-APP 2: TERMÔMETRO DE HUMOR
   ------------------------------------------------------------ */
function setupMood() {
  const moodGrid = document.querySelector('.cp-mood-grid');
  if (!moodGrid) return;

  const MOOD_COLORS = {
    1: '#ef4444',
    2: '#f97316',
    3: '#eab308',
    4: '#38bdf8',
    5: '#00c9a7',
  };

  function renderMoodChart(orderedRows) {
    const svg = document.getElementById('mood-chart-svg');
    if (!svg) return;
    svg.innerHTML = '';

    if (orderedRows.length === 0) {
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', '300');
      text.setAttribute('y', '70');
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('fill', 'var(--cp-muted)');
      text.setAttribute('font-size', '13');
      text.textContent = M.mood.emptyChart;
      svg.appendChild(text);
      return;
    }

    const barWidth = 14;
    const gap = 5.5;
    const startX = Math.max(8, 600 - orderedRows.length * (barWidth + gap));

    orderedRows.forEach((row, index) => {
      const score = Number(row.score);
      const height = score * 20;
      const x = startX + index * (barWidth + gap);
      const y = 112 - height;

      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', String(x));
      rect.setAttribute('y', String(y));
      rect.setAttribute('width', String(barWidth));
      rect.setAttribute('height', String(height));
      rect.setAttribute('rx', '4');
      rect.setAttribute('fill', MOOD_COLORS[score] || '#00c9a7');

      const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
      title.textContent = `${row.day}: ${row.emoji} (${score}/5)`;
      rect.appendChild(title);
      svg.appendChild(rect);
    });
  }

  async function loadMoodData() {
    if (!db) await initDatabase();
    if (!db) return;
    try {
      const todayKey = getLocalDateKey();
      const res = await db.query(`
        SELECT
          day::text AS day,
          score,
          emoji,
          ROUND(AVG(score) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)::numeric, 2) AS moving_avg_7d
        FROM cp_mood
        ORDER BY day DESC
        LIMIT 30
      `);

      const rows = res.rows;
      const todayEntry = rows.find((r) => r.day === todayKey);

      document.querySelectorAll('.cp-mood-btn').forEach((btn) => {
        btn.setAttribute(
          'aria-pressed',
          String(Boolean(todayEntry && Number(btn.dataset.score) === Number(todayEntry.score)))
        );
      });

      document.getElementById('mood-today-status').textContent = todayEntry
        ? `${M.mood.todayPrefix} ${todayEntry.emoji} ${M.mood.todaySuffix}`
        : M.mood.tapPrompt;

      document.getElementById('mood-avg-7d').textContent =
        rows.length > 0 ? `${rows[0].moving_avg_7d} / 5` : '—';

      const daySet = new Set(rows.map((r) => r.day));
      let streak = 0;
      const cursor = new Date();
      if (!daySet.has(getLocalDateKey(cursor))) {
        cursor.setDate(cursor.getDate() - 1);
      }
      while (daySet.has(getLocalDateKey(cursor))) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      }
      document.getElementById('mood-streak').textContent =
        streak === 1 ? M.mood.day1 : M.mood.daysN(streak);

      document.getElementById('mood-count-label').textContent =
        rows.length === 1 ? M.mood.reg1 : M.mood.regN(rows.length);

      renderMoodChart([...rows].reverse());
    } catch (err) {
      console.error(err);
      showToast(M.mood.loadErr, 'error');
    }
  }

  document.querySelectorAll('.cp-mood-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!db) await initDatabase();
      if (!db) return;
      const score = Number(btn.dataset.score);
      const emoji = btn.dataset.emoji;
      const today = getLocalDateKey();

      try {
        await db.query(
          `INSERT INTO cp_mood (day, score, emoji)
           VALUES ($1::date, $2, $3)
           ON CONFLICT (day) DO UPDATE
           SET score = EXCLUDED.score,
               emoji = EXCLUDED.emoji,
               created_at = NOW()`,
          [today, score, emoji]
        );
        showToast(M.mood.recordedToast(emoji));
        await loadMoodData();
      } catch (err) {
        console.error(err);
        showToast(M.mood.saveErr, 'error');
      }
    });
  });

  loadMoodData();
}

/* ------------------------------------------------------------
   MICRO-APP 3: ÚLTIMA VEZ
   ------------------------------------------------------------ */
function setupLastTime() {
  const form = document.getElementById('lasttime-form');
  if (!form) return;

  async function loadLastTimeItems() {
    if (!db) await initDatabase();
    if (!db) return;
    const listEl = document.getElementById('lasttime-list');
    const suggestionsEl = document.getElementById('lasttime-suggestions');

    try {
      const res = await db.query(
        'SELECT id, item, last_done, interval_days FROM cp_lasttime ORDER BY last_done ASC'
      );

      suggestionsEl.hidden = res.rows.length > 0;
      listEl.innerHTML = '';

      if (res.rows.length === 0) {
        listEl.innerHTML =
          `<div class="cp-history-item" style="color: var(--cp-muted);">${M.lasttime.empty}</div>`;
        return;
      }

      const now = Date.now();
      for (const row of res.rows) {
        const doneMs = new Date(row.last_done).getTime();
        const daysAgo = Math.max(0, Math.floor((now - doneMs) / (1000 * 60 * 60 * 24)));
        const intervalDays = row.interval_days ? Number(row.interval_days) : null;
        const isOverdue = Boolean(intervalDays && daysAgo >= intervalDays);

        const itemEl = document.createElement('div');
        itemEl.className = 'cp-lasttime-row';
        itemEl.dataset.overdue = String(isOverdue);

        const left = document.createElement('div');
        const title = document.createElement('strong');
        title.textContent = row.item;
        title.style.display = 'block';

        const meta = document.createElement('span');
        meta.className = 'cp-lasttime-meta';
        const daysText =
          daysAgo === 0 ? M.lasttime.doneToday : daysAgo === 1 ? M.lasttime.oneDayAgo : M.lasttime.daysAgo(daysAgo);
        meta.textContent = intervalDays
          ? `${daysText} · ${M.lasttime.goalEvery(intervalDays)}`
          : daysText;

        left.append(title, meta);

        if (isOverdue) {
          const alertSpan = document.createElement('span');
          alertSpan.className = 'cp-overdue-alert';
          alertSpan.style.display = 'block';
          alertSpan.style.fontSize = '0.78rem';
          alertSpan.textContent = M.lasttime.overdue;
          left.appendChild(alertSpan);
        }

        const actions = document.createElement('div');
        actions.className = 'cp-btn-row';

        const doneBtn = document.createElement('button');
        doneBtn.type = 'button';
        doneBtn.className = 'cp-primary-btn';
        doneBtn.style.minHeight = '38px';
        doneBtn.style.padding = '6px 12px';
        doneBtn.style.fontSize = '0.82rem';
        doneBtn.textContent = M.lasttime.doneNow;
        doneBtn.addEventListener('click', async () => {
          await db.query('UPDATE cp_lasttime SET last_done = NOW() WHERE id = $1', [row.id]);
          showToast(M.lasttime.updated(row.item));
          await loadLastTimeItems();
        });

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'cp-secondary-btn';
        delBtn.style.minHeight = '38px';
        delBtn.style.padding = '6px 12px';
        delBtn.style.fontSize = '0.82rem';
        delBtn.textContent = M.lasttime.del;
        delBtn.setAttribute('aria-label', M.lasttime.delAria(row.item));
        delBtn.addEventListener('click', async () => {
          await db.query('DELETE FROM cp_lasttime WHERE id = $1', [row.id]);
          showToast(M.lasttime.removed);
          await loadLastTimeItems();
        });

        actions.append(doneBtn, delBtn);
        itemEl.append(left, actions);
        listEl.appendChild(itemEl);
      }
    } catch (err) {
      console.error(err);
      showToast(M.lasttime.loadErr, 'error');
    }
  }

  async function addLastTimeItem(itemText, intervalDays) {
    if (!db) await initDatabase();
    if (!db) return;
    const cleanItem = itemText.trim();
    if (!cleanItem) {
      showToast(M.lasttime.emptyName, 'error');
      return;
    }
    try {
      await db.query(
        `INSERT INTO cp_lasttime (item, interval_days)
         VALUES ($1, $2)
         ON CONFLICT (item) DO UPDATE
         SET last_done = NOW(),
             interval_days = COALESCE(EXCLUDED.interval_days, cp_lasttime.interval_days)`,
        [cleanItem, intervalDays || null]
      );
      showToast(M.lasttime.added);
      await loadLastTimeItems();
    } catch (err) {
      console.error(err);
      showToast(M.lasttime.addErr, 'error');
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const itemInput = document.getElementById('lasttime-item');
    const intervalInput = document.getElementById('lasttime-interval');
    const parsedInterval = parseInt(intervalInput.value, 10);
    await addLastTimeItem(
      itemInput.value,
      Number.isInteger(parsedInterval) && parsedInterval > 0 ? parsedInterval : null
    );
    itemInput.value = '';
    intervalInput.value = '';
  });

  document.querySelectorAll('[data-suggest-item]').forEach((btn) => {
    btn.addEventListener('click', () => {
      addLastTimeItem(btn.dataset.suggestItem, parseInt(btn.dataset.suggestDays, 10));
    });
  });

  loadLastTimeItems();
}

/* ------------------------------------------------------------
   MICRO-APP 4: CALCULADORA DE PORCENTAGEM
   ------------------------------------------------------------ */
function setupPorcentagem() {
  const form = document.getElementById('pct-form');
  if (!form) return;

  let pctTab = 'of';
  let pctDir = 'up';
  let lastPctSnapshot = null;

  const pctLabelX = document.getElementById('pct-label-x');
  const pctLabelY = document.getElementById('pct-label-y');
  const pctChangeDirRow = document.getElementById('pct-change-mode-row');
  const pctErrorEl = document.getElementById('pct-error');
  const pctResultBox = document.getElementById('pct-result-box');

  function updatePctLabels() {
    pctChangeDirRow.hidden = pctTab !== 'change';
    if (pctTab === 'of') {
      pctLabelX.textContent = M.pct.xOf;
      pctLabelY.textContent = M.pct.yOf;
    } else if (pctTab === 'is') {
      pctLabelX.textContent = M.pct.xIs;
      pctLabelY.textContent = M.pct.yIs;
    } else {
      pctLabelX.textContent = M.pct.xChange;
      pctLabelY.textContent = M.pct.yChange;
    }
  }

  document.querySelectorAll('[data-pct-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      pctTab = btn.dataset.pctTab;
      document.querySelectorAll('[data-pct-tab]').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      pctResultBox.hidden = true;
      pctErrorEl.hidden = true;
      updatePctLabels();
    });
  });

  document.querySelectorAll('[data-pct-dir]').forEach((btn) => {
    btn.addEventListener('click', () => {
      pctDir = btn.dataset.pctDir;
      document.querySelectorAll('[data-pct-dir]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const x = parseFloat(document.getElementById('pct-x').value);
    const y = parseFloat(document.getElementById('pct-y').value);

    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      pctErrorEl.textContent = M.pct.errMissing;
      pctErrorEl.hidden = false;
      return;
    }
    if (pctTab === 'is' && y === 0) {
      pctErrorEl.textContent = M.pct.errZeroY;
      pctErrorEl.hidden = false;
      return;
    }
    pctErrorEl.hidden = true;

    let display = '';
    let detail = '';
    let label = '';

    if (pctTab === 'of') {
      const val = (x / 100) * y;
      label = `${numFormatter.format(x)}% ${M.pct.ofWord} ${numFormatter.format(y)}`;
      display = numFormatter.format(val);
      detail = `${M.pct.formula} (${x} / 100) × ${y}`;
    } else if (pctTab === 'is') {
      const val = (x / y) * 100;
      label = `${numFormatter.format(x)} ${M.pct.ofWord} ${numFormatter.format(y)}`;
      display = `${numFormatter.format(val)}%`;
      detail = `${M.pct.formula} (${x} / ${y}) × 100`;
    } else {
      const diff = y * (x / 100);
      const finalVal = pctDir === 'up' ? y + diff : y - diff;
      label = `${numFormatter.format(y)} ${pctDir === 'up' ? '+' : '-'} ${numFormatter.format(x)}%`;
      display = numFormatter.format(finalVal);
      detail = `${M.pct.diffWord} (${pctDir === 'up' ? M.pct.upWord : M.pct.downWord}): ${numFormatter.format(diff)}`;
    }

    document.getElementById('pct-result-label').textContent = label;
    document.getElementById('pct-result-value').textContent = display;
    document.getElementById('pct-result-detail').textContent = detail;
    pctResultBox.hidden = false;

    lastPctSnapshot = {
      input: { mode: pctTab, dir: pctDir, x, y },
      output: { label, display, detail },
    };
  });

  document.getElementById('pct-save-btn').addEventListener('click', () => {
    if (!lastPctSnapshot) return;
    saveCalcHistory('porcentagem', lastPctSnapshot.input, lastPctSnapshot.output);
  });

  renderHistoryFor('porcentagem');
}

/* ------------------------------------------------------------
   MICRO-APP 5: CALCULADORA DE JUROS
   ------------------------------------------------------------ */
function setupJuros() {
  const form = document.getElementById('juros-form');
  if (!form) return;

  let jurosPeriod = 'month';
  let jurosType = 'compound';
  let lastJurosSnapshot = null;

  document.querySelectorAll('[data-juros-period]').forEach((btn) => {
    btn.addEventListener('click', () => {
      jurosPeriod = btn.dataset.jurosPeriod;
      document.querySelectorAll('[data-juros-period]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  document.querySelectorAll('[data-juros-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      jurosType = btn.dataset.jurosType;
      document.querySelectorAll('[data-juros-type]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  function simulateJuros() {
    const capital = parseFloat(document.getElementById('juros-capital').value);
    const rateInput = parseFloat(document.getElementById('juros-rate').value);
    const months = parseInt(document.getElementById('juros-months').value, 10);
    const errEl = document.getElementById('juros-error');

    if (!Number.isFinite(capital) || capital <= 0) {
      errEl.textContent = M.juros.errCapital;
      errEl.hidden = false;
      return;
    }
    if (!Number.isFinite(rateInput) || rateInput < 0) {
      errEl.textContent = M.juros.errRate;
      errEl.hidden = false;
      return;
    }
    if (!Number.isInteger(months) || months < 1 || months > 600) {
      errEl.textContent = M.juros.errMonths;
      errEl.hidden = false;
      return;
    }
    errEl.hidden = true;

    const rawRate = rateInput / 100;
    const monthlyRate =
      jurosPeriod === 'year'
        ? jurosType === 'compound'
          ? Math.pow(1 + rawRate, 1 / 12) - 1
          : rawRate / 12
        : rawRate;

    const tbody = document.getElementById('juros-table-body');
    tbody.innerHTML = '';

    let montante = capital;
    let prevMontante = capital;

    for (let m = 1; m <= months; m++) {
      if (jurosType === 'simple') {
        montante = capital * (1 + monthlyRate * m);
      } else {
        montante = capital * Math.pow(1 + monthlyRate, m);
      }
      const jurosMes = montante - prevMontante;
      const jurosAcum = montante - capital;
      prevMontante = montante;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${M.juros.monthLabel(m)}</td>
        <td>${brlFormatter.format(jurosMes)}</td>
        <td>${brlFormatter.format(jurosAcum)}</td>
        <td><strong>${brlFormatter.format(montante)}</strong></td>
      `;
      tbody.appendChild(tr);
    }

    const totalInterest = montante - capital;
    document.getElementById('juros-montante').textContent = brlFormatter.format(montante);
    document.getElementById('juros-total-interest').textContent = brlFormatter.format(totalInterest);
    document.getElementById('juros-monthly-rate').textContent = `${numFormatter.format(monthlyRate * 100)}${M.juros.monthlyUnit}`;
    document.getElementById('juros-result-box').hidden = false;

    lastJurosSnapshot = {
      input: { capital, rateInput, period: jurosPeriod, months, type: jurosType },
      output: {
        montante: Number(montante.toFixed(2)),
        totalInterest: Number(totalInterest.toFixed(2)),
      },
    };
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    simulateJuros();
  });

  document.getElementById('juros-save-btn').addEventListener('click', () => {
    if (!lastJurosSnapshot) return;
    saveCalcHistory('juros', lastJurosSnapshot.input, lastJurosSnapshot.output);
  });

  simulateJuros();
  renderHistoryFor('juros');
}

/* ------------------------------------------------------------
   MICRO-APP 6: CALCULADORA DE IDADE
   ------------------------------------------------------------ */
function setupIdade() {
  const form = document.getElementById('idade-form');
  if (!form) return;

  let lastIdadeSnapshot = null;

  function getZodiacSign(day, month) {
    const endDays = [19, 18, 20, 19, 20, 20, 22, 22, 22, 22, 21, 21, 31];
    return day <= endDays[month - 1] ? M.idade.signs[month - 1] : M.idade.signs[month];
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dobVal = document.getElementById('idade-dob').value;
    const errEl = document.getElementById('idade-error');

    if (!dobVal) {
      errEl.textContent = M.idade.errEmpty;
      errEl.hidden = false;
      return;
    }

    const [by, bm, bd] = dobVal.split('-').map(Number);
    const birthDate = new Date(by, bm - 1, bd);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (birthDate > today) {
      errEl.textContent = M.idade.errFuture;
      errEl.hidden = false;
      return;
    }
    errEl.hidden = true;

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      const prevMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
      days += prevMonthDays;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    const daysLived = Math.floor((today - birthDate) / (1000 * 60 * 60 * 24));

    let nextYear = today.getFullYear();
    let nextBday = new Date(nextYear, bm - 1, bd);
    if (nextBday < today) {
      nextYear += 1;
      nextBday = new Date(nextYear, bm - 1, bd);
    }
    const daysToNext = Math.round((nextBday - today) / (1000 * 60 * 60 * 24));
    const nextBdayLabel =
      daysToNext === 0
        ? M.idade.todayBday
        : `${nextBday.toLocaleDateString(CP_INTL)} (${daysToNext} ${M.idade.daysSuffix})`;

    const weekday = birthDate.toLocaleDateString(CP_INTL, { weekday: 'long' });
    const zodiac = getZodiacSign(bd, bm);
    const exactText = M.idade.exact(years, months, days);

    document.getElementById('idade-exact').textContent = exactText;
    document.getElementById('idade-days-lived').textContent = `${numFormatter.format(daysLived)} ${M.idade.daysSuffix}`;
    document.getElementById('idade-next-bday').textContent = nextBdayLabel;
    document.getElementById('idade-weekday').textContent = weekday;
    document.getElementById('idade-zodiac').textContent = zodiac;
    document.getElementById('idade-result-box').hidden = false;

    lastIdadeSnapshot = {
      input: { dob: birthDate.toLocaleDateString(CP_INTL) },
      output: { exact: exactText, daysLived, zodiac },
    };
  });

  document.getElementById('idade-save-btn').addEventListener('click', () => {
    if (!lastIdadeSnapshot) return;
    saveCalcHistory('idade', lastIdadeSnapshot.input, lastIdadeSnapshot.output);
  });

  renderHistoryFor('idade');
}

/* ------------------------------------------------------------
   CARREGADOR DINÂMICO DE BIBLIOTECAS EXTERNAS (SOB DEMANDA)
   ------------------------------------------------------------ */
const loadedScriptPromises = new Map();

function loadExternalScript(src) {
  if (loadedScriptPromises.has(src)) {
    return loadedScriptPromises.get(src);
  }
  const existing = document.querySelector(`script[src="${src}"]`);
  if (existing && existing.dataset.loaded === 'true') {
    return Promise.resolve();
  }

  const promise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.onload = () => {
      script.dataset.loaded = 'true';
      resolve();
    };
    script.onerror = () => {
      loadedScriptPromises.delete(src);
      script.remove();
      reject(new Error(`Falha ao carregar script: ${src}`));
    };
    document.head.appendChild(script);
  });

  loadedScriptPromises.set(src, promise);
  return promise;
}

/* ------------------------------------------------------------
   MICRO-APP 7: GERADOR DE TIMES ALEATÓRIO (APENAS EM MEMÓRIA)
   ------------------------------------------------------------ */
function setupGeradorTimes() {
  const singleInput = document.getElementById('times-single-input');
  const singleAddBtn = document.getElementById('times-single-add');
  const batchInput = document.getElementById('times-batch-input');
  const batchAddBtn = document.getElementById('times-batch-add');
  const counterEl = document.getElementById('times-counter');
  const clearBtn = document.getElementById('times-clear-btn');
  const dupWarnEl = document.getElementById('times-dup-warn');
  const playersListEl = document.getElementById('times-players-list');
  const balanceToggle = document.getElementById('times-balance-toggle');
  const errorEl = document.getElementById('times-error');
  const drawBtn = document.getElementById('times-draw-btn');
  const drawingStateEl = document.getElementById('times-drawing-state');
  const resultBox = document.getElementById('times-result-box');
  const gridEl = document.getElementById('times-grid');
  const redrawBtn = document.getElementById('times-redraw-btn');
  const copyBtn = document.getElementById('times-copy-btn');
  const imgBtn = document.getElementById('times-img-btn');
  if (!singleInput || !drawBtn) return;

  // Todo estado vive exclusivamente na memória desta aba
  let players = [];
  let nextPlayerId = 1;
  let teamCount = 2;
  let balanceByLevel = false;
  let lastDrawnTeams = [];

  function normalizeName(raw) {
    const cleaned = raw.trim().replace(/\s+/g, ' ');
    if (!cleaned) return '';
    return cleaned
      .split(' ')
      .map((word, idx) => {
        const low = word.toLocaleLowerCase(CP_INTL);
        if (idx > 0 && M.times.lowerWords.has(low)) {
          return low;
        }
        return low.charAt(0).toLocaleUpperCase(CP_INTL) + low.slice(1);
      })
      .join(' ');
  }

  function fisherYatesShuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderPlayersList() {
    const count = players.length;
    counterEl.textContent = count === 1 ? M.times.count1 : M.times.countN(count);

    const nameCounts = new Map();
    for (const p of players) {
      const key = p.name.toLocaleLowerCase(CP_INTL);
      nameCounts.set(key, (nameCounts.get(key) || 0) + 1);
    }

    let hasDuplicates = false;
    for (const freq of nameCounts.values()) {
      if (freq > 1) {
        hasDuplicates = true;
        break;
      }
    }
    dupWarnEl.hidden = !hasDuplicates;

    playersListEl.innerHTML = '';
    for (const player of players) {
      const chip = document.createElement('div');
      const isDup = (nameCounts.get(player.name.toLocaleLowerCase(CP_INTL)) || 0) > 1;
      chip.className = `cp-times-player-chip${isDup ? ' is-dup' : ''}`;

      const nameSpan = document.createElement('span');
      nameSpan.textContent = player.name;
      chip.appendChild(nameSpan);

      if (balanceByLevel) {
        const levelGroup = document.createElement('div');
        levelGroup.className = 'cp-times-level-group';
        levelGroup.setAttribute('aria-label', M.times.levelOf(player.name));
        for (const lvl of [1, 2, 3]) {
          const lvlBtn = document.createElement('button');
          lvlBtn.type = 'button';
          lvlBtn.className = 'cp-times-level-btn';
          lvlBtn.textContent = String(lvl);
          lvlBtn.title = M.times.levelLabel(lvl);
          lvlBtn.setAttribute('aria-pressed', String(player.level === lvl));
          lvlBtn.addEventListener('click', () => {
            player.level = lvl;
            renderPlayersList();
          });
          levelGroup.appendChild(lvlBtn);
        }
        chip.appendChild(levelGroup);
      }

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'cp-times-remove-btn';
      removeBtn.textContent = '✕';
      removeBtn.setAttribute('aria-label', M.times.removeAria(player.name));
      removeBtn.addEventListener('click', () => {
        players = players.filter((item) => item.id !== player.id);
        errorEl.hidden = true;
        renderPlayersList();
      });
      chip.appendChild(removeBtn);

      playersListEl.appendChild(chip);
    }
  }

  function addNames(rawNames) {
    let added = 0;
    for (const raw of rawNames) {
      const formatted = normalizeName(raw);
      if (!formatted) continue;
      players.push({
        id: nextPlayerId++,
        name: formatted,
        level: 2,
      });
      added += 1;
    }
    if (added > 0) {
      errorEl.hidden = true;
      renderPlayersList();
    }
    return added;
  }

  singleAddBtn.addEventListener('click', () => {
    const added = addNames([singleInput.value]);
    if (added > 0) {
      singleInput.value = '';
      singleInput.focus();
    } else {
      showToast(M.times.errSingle, 'error');
    }
  });

  singleInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      singleAddBtn.click();
    }
  });

  batchAddBtn.addEventListener('click', () => {
    const lines = batchInput.value.split(/\r?\n/);
    const added = addNames(lines);
    if (added > 0) {
      batchInput.value = '';
      showToast(M.times.imported(added));
    } else {
      showToast(M.times.errBatch, 'error');
    }
  });

  clearBtn.addEventListener('click', () => {
    players = [];
    lastDrawnTeams = [];
    singleInput.value = '';
    batchInput.value = '';
    errorEl.hidden = true;
    resultBox.hidden = true;
    drawingStateEl.hidden = true;
    gridEl.innerHTML = '';
    renderPlayersList();
  });

  document.querySelectorAll('[data-times-count]').forEach((btn) => {
    btn.addEventListener('click', () => {
      teamCount = parseInt(btn.dataset.timesCount, 10) || 2;
      document.querySelectorAll('[data-times-count]').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      errorEl.hidden = true;
    });
  });

  balanceToggle.addEventListener('change', () => {
    balanceByLevel = balanceToggle.checked;
    renderPlayersList();
  });

  function computeTeams() {
    const teams = Array.from({ length: teamCount }, () => []);

    if (!balanceByLevel) {
      const shuffled = fisherYatesShuffle(players);
      shuffled.forEach((player, idx) => {
        teams[idx % teamCount].push(player);
      });
      return teams;
    }

    // Balanceamento por nível: distribui nível 1, depois nível 2, depois nível 3 em round-robin contínuo
    let cursor = 0;
    for (const lvl of [1, 2, 3]) {
      const group = fisherYatesShuffle(players.filter((p) => p.level === lvl));
      for (const player of group) {
        teams[cursor % teamCount].push(player);
        cursor += 1;
      }
    }
    return teams;
  }

  function renderTeams(teams) {
    const teamLetters = ['A', 'B', 'C', 'D'];
    gridEl.innerHTML = '';

    teams.forEach((members, idx) => {
      const card = document.createElement('article');
      card.className = 'cp-times-card';
      card.dataset.team = String(idx);

      const head = document.createElement('div');
      head.className = 'cp-times-card-head';

      const title = document.createElement('span');
      title.textContent = `${M.times.teamPrefix} ${teamLetters[idx] || idx + 1}`;

      const badge = document.createElement('span');
      badge.style.fontSize = '0.78rem';
      badge.style.opacity = '0.92';
      badge.textContent =
        members.length === 1 ? M.times.part1 : M.times.partN(members.length);

      head.append(title, badge);

      const ul = document.createElement('ul');
      ul.className = 'cp-times-card-list';
      for (const member of members) {
        const li = document.createElement('li');
        const nameSpan = document.createElement('span');
        nameSpan.textContent = member.name;
        li.appendChild(nameSpan);

        if (balanceByLevel) {
          const lvlPill = document.createElement('span');
          lvlPill.className = 'cp-times-level-pill';
          lvlPill.textContent = M.times.levelLabel(member.level);
          li.appendChild(lvlPill);
        }
        ul.appendChild(li);
      }

      card.append(head, ul);
      gridEl.appendChild(card);
    });
  }

  function executeDraw() {
    if (players.length < 2) {
      errorEl.textContent = M.times.errMin2;
      errorEl.hidden = false;
      return;
    }
    if (players.length < teamCount) {
      errorEl.textContent = M.times.errMinTeams(teamCount);
      errorEl.hidden = false;
      return;
    }

    errorEl.hidden = true;
    drawBtn.disabled = true;
    redrawBtn.disabled = true;
    resultBox.hidden = true;
    drawingStateEl.hidden = false;

    setTimeout(() => {
      lastDrawnTeams = computeTeams();
      renderTeams(lastDrawnTeams);
      const waTeamsBtn = document.getElementById('times-wa-btn');
      if (waTeamsBtn) {
        const teamLetters = ['A', 'B', 'C', 'D'];
        const formattedTeams = lastDrawnTeams
          .map((members, idx) => {
            const header = `🎲 *${M.times.teamPrefix} ${teamLetters[idx] || idx + 1}* (${members.length})`;
            const list = members
              .map((m) => (balanceByLevel ? `- ${m.name} (${M.times.levelLabel(m.level)})` : `- ${m.name}`))
              .join('\n');
            return `${header}\n${list}`;
          })
          .join('\n\n');
        const shareUrl = `https://f2apps.com${getLocalizedRouteForCurrentPage(CP_LOCALE)}`;
        waTeamsBtn.href = `https://wa.me/?text=${encodeURIComponent(M.timesShare(formattedTeams, shareUrl))}`;
      }
      drawingStateEl.hidden = true;
      resultBox.hidden = false;
      drawBtn.disabled = false;
      redrawBtn.disabled = false;
    }, 300);
  }

  drawBtn.addEventListener('click', executeDraw);
  redrawBtn.addEventListener('click', executeDraw);

  copyBtn.addEventListener('click', async () => {
    if (lastDrawnTeams.length === 0) return;
    const teamLetters = ['A', 'B', 'C', 'D'];
    const lines = lastDrawnTeams.map((members, idx) => {
      const header = `🎲 ${M.times.teamPrefix} ${teamLetters[idx] || idx + 1} (${members.length})`;
      const namesList = members
        .map((m) => (balanceByLevel ? `- ${m.name} (${M.times.levelLabel(m.level)})` : `- ${m.name}`))
        .join('\n');
      return `${header}\n${namesList}`;
    });
    const text = `${lines.join('\n\n')}\n\n${M.times.copyFooter}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast(M.times.copied);
    } catch {
      showToast(M.copyErr, 'error');
    }
  });

  imgBtn.addEventListener('click', async () => {
    if (lastDrawnTeams.length === 0) return;
    imgBtn.disabled = true;
    try {
      await loadExternalScript(
        'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js'
      );
      if (typeof window.html2canvas !== 'function') {
        throw new Error('html2canvas indisponível.');
      }
      const canvas = await window.html2canvas(gridEl, {
        backgroundColor: document.documentElement.dataset.cpTheme === 'light' ? '#f8fafc' : '#0f1115',
        scale: 2,
      });
      canvas.toBlob((blob) => {
        if (!blob) {
          showToast(M.times.imgErr, 'error');
          imgBtn.disabled = false;
          return;
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = M.times.imgFile;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(M.times.imgSaved);
        imgBtn.disabled = false;
      }, 'image/png');
    } catch {
      showToast(M.times.imgOffline, 'error');
      imgBtn.disabled = false;
    }
  });

  renderPlayersList();
}

/* ------------------------------------------------------------
   MICRO-APP 8: GERADOR DE ORÇAMENTO EM PDF (APENAS EM MEMÓRIA)
   ------------------------------------------------------------ */
function setupGeradorOrcamento() {
  const form = document.getElementById('orc-form');
  if (!form) return;

  // Alternância Simples / Completo
  const modeSimpleBtn = document.getElementById('orc-mode-simple-btn');
  const modeCompleteBtn = document.getElementById('orc-mode-complete-btn');
  const proWrapperEl = document.getElementById('orc-pro-wrapper');
  const profBlockEl = document.getElementById('orc-prof-block');
  const clientBlockEl = document.getElementById('orc-client-block');
  const metaBlockEl = document.getElementById('orc-meta-block');
  const extrasBlockEl = document.getElementById('orc-extras-block');
  const brandToggleRowEl = document.getElementById('orc-brand-toggle-row');
  const summarySubtotalRowEl = document.getElementById('orc-summary-subtotal-row');
  const summaryDiscountRowEl = document.getElementById('orc-summary-discount-row');
  const itemsTitleEl = document.getElementById('orc-items-title');

  const profNameInput = document.getElementById('orc-prof-name');
  const profNameErr = document.getElementById('orc-prof-name-err');
  const profPhoneInput = document.getElementById('orc-prof-phone');
  const profEmailInput = document.getElementById('orc-prof-email');
  const profCityInput = document.getElementById('orc-prof-city');
  const clientNameInput = document.getElementById('orc-client-name');
  const clientContactInput = document.getElementById('orc-client-contact');
  const numberInput = document.getElementById('orc-number');
  const dateInput = document.getElementById('orc-date');
  const validityInput = document.getElementById('orc-validity');
  const itemsListEl = document.getElementById('orc-items-list');
  const addItemBtn = document.getElementById('orc-add-item-btn');
  const itemsErrEl = document.getElementById('orc-items-err');
  const discountValInput = document.getElementById('orc-discount-value');
  const paymentSelect = document.getElementById('orc-payment-method');
  const notesInput = document.getElementById('orc-notes');
  const includeBrandCheckbox = document.getElementById('orc-include-brand');
  const brandHelpEl = document.getElementById('orc-brand-help');
  const subtotalDisplay = document.getElementById('orc-subtotal-display');
  const discountDisplay = document.getElementById('orc-discount-display');
  const totalDisplay = document.getElementById('orc-total-display');
  const offlineWarnEl = document.getElementById('orc-offline-warn');
  const generateBtn = document.getElementById('orc-generate-btn');
  const resetBtn = document.getElementById('orc-reset-btn');

  // Controles de Versão Grátis / Pro
  const planBadgeEl = document.getElementById('orc-plan-badge');
  const unlockOpenBtn = document.getElementById('orc-unlock-open-btn');
  const lockResetBtn = document.getElementById('orc-lock-reset-btn');
  const proPanelEl = document.getElementById('orc-pro-panel');
  const proStatusPill = document.getElementById('orc-pro-status-pill');
  const logoInput = document.getElementById('orc-logo-input');
  const logoPreview = document.getElementById('orc-logo-preview');
  const logoClearBtn = document.getElementById('orc-logo-clear-btn');
  const colorPrimaryInput = document.getElementById('orc-color-primary');
  const colorSecondaryInput = document.getElementById('orc-color-secondary');

  // Modal de licença
  const licenseModal = document.getElementById('orc-license-modal');
  const licenseInput = document.getElementById('orc-license-input');
  const licenseErr = document.getElementById('orc-license-error');
  const licenseSubmitBtn = document.getElementById('orc-license-submit');
  const licenseCancelBtn = document.getElementById('orc-license-cancel');

  // Paleta oficial F2 APPS (Manual da Marca)
  const F2_DARK_BLUE = [23, 26, 59];     // #171A3B
  const F2_GREEN_MAIN = [0, 201, 167];   // #00C9A7
  const F2_GREEN_SOFT = [127, 198, 164]; // #7FC6A4
  const F2_YELLOW_SOFT = [244, 220, 76]; // #F4DC4C
  const F2_GRAY_MUTED = [126, 134, 157]; // #7E869D

  // Estado em memória (nunca salvo em PGlite / localStorage / banco)
  let quoteMode = 'simples'; // 'simples' | 'completo'
  let items = [];
  let nextItemId = 1;
  let discountType = 'percent'; // 'percent' | 'fixed'
  let isPro = false;
  let customLogo = null; // { dataUrl, format, width, height } apenas em memória
  let licenseApiPromise = null;
  let f2LogoCachePromise = null;

  function getLicenseApi() {
    if (!licenseApiPromise) {
      licenseApiPromise = import('/caixa-pratica/license-validator.js');
    }
    return licenseApiPromise;
  }

  function loadF2WhiteLogo() {
    if (f2LogoCachePromise) return f2LogoCachePromise;
    f2LogoCachePromise = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const cv = document.createElement('canvas');
          cv.width = img.naturalWidth || 256;
          cv.height = img.naturalHeight || 256;
          const ctx = cv.getContext('2d');
          ctx.drawImage(img, 0, 0);
          resolve({
            dataUrl: cv.toDataURL('image/png'),
            width: cv.width,
            height: cv.height,
          });
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = '/assets/aistudio/Branca_92f6e2e5.png';
    });
    return f2LogoCachePromise;
  }

  function generateQuoteNumber() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const rand = String(Math.floor(1000 + Math.random() * 9000));
    return `${M.orc.prefix}-${y}${m}${day}-${rand}`;
  }

  function hexToRgb(hex, fallback = F2_GREEN_MAIN) {
    const clean = (hex || '').replace('#', '');
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
    const num = parseInt(full, 16);
    if (!Number.isFinite(num)) return fallback;
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function formatBrDate(isoDate) {
    if (!isoDate || !isoDate.includes('-')) return new Date().toLocaleDateString(CP_INTL);
    const [y, m, d] = isoDate.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(CP_INTL);
  }

  function computeValidUntilDate(isoDate, days) {
    const base = isoDate && isoDate.includes('-')
      ? (() => {
          const [y, m, d] = isoDate.split('-').map(Number);
          return new Date(y, m - 1, d);
        })()
      : new Date();
    const safeDays = Math.max(1, parseInt(days, 10) || 15);
    base.setDate(base.getDate() + safeDays);
    return base.toLocaleDateString(CP_INTL);
  }

  function slugify(str, fallback = 'cliente') {
    const clean = (str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return clean || fallback;
  }

  function setQuoteMode(nextMode) {
    quoteMode = nextMode === 'completo' ? 'completo' : 'simples';
    const isSimple = quoteMode === 'simples';

    if (modeSimpleBtn) modeSimpleBtn.setAttribute('aria-pressed', String(isSimple));
    if (modeCompleteBtn) modeCompleteBtn.setAttribute('aria-pressed', String(!isSimple));

    if (proWrapperEl) proWrapperEl.hidden = isSimple;
    if (profBlockEl) profBlockEl.hidden = isSimple;
    if (clientBlockEl) clientBlockEl.hidden = isSimple;
    if (metaBlockEl) metaBlockEl.hidden = isSimple;
    if (extrasBlockEl) extrasBlockEl.hidden = isSimple;
    if (brandToggleRowEl) brandToggleRowEl.hidden = isSimple;
    if (summarySubtotalRowEl) summarySubtotalRowEl.hidden = isSimple;
    if (summaryDiscountRowEl) summaryDiscountRowEl.hidden = isSimple;

    if (itemsTitleEl) {
      itemsTitleEl.textContent = isSimple ? M.orc.simpleTitle : M.orc.completeTitle;
    }
    if (addItemBtn) {
      addItemBtn.textContent = M.orc.addItem;
    }
    if (resetBtn) {
      resetBtn.textContent = isSimple ? M.orc.resetSimple : M.orc.resetComplete;
    }

    itemsErrEl.hidden = true;
    profNameErr.hidden = true;
    profNameInput.classList.remove('cp-input-error');

    renderItems();
    computeTotals();
  }

  function applyPlanUI(activeLicense) {
    isPro = Boolean(activeLicense);
    if (isPro) {
      planBadgeEl.textContent = M.orc.proActive(activeLicense.displayId);
      unlockOpenBtn.hidden = true;
      lockResetBtn.hidden = false;
      proPanelEl.dataset.locked = 'false';
      proStatusPill.textContent = M.orc.proStatusActive;
      logoInput.disabled = false;
      colorPrimaryInput.disabled = false;
      colorSecondaryInput.disabled = false;
      includeBrandCheckbox.disabled = false;
      brandHelpEl.textContent = M.orc.brandProHelp;
    } else {
      planBadgeEl.textContent = M.orc.freeBadge;
      unlockOpenBtn.hidden = false;
      lockResetBtn.hidden = true;
      proPanelEl.dataset.locked = 'true';
      proStatusPill.textContent = M.orc.proStatusLocked;
      logoInput.disabled = true;
      colorPrimaryInput.disabled = true;
      colorSecondaryInput.disabled = true;
      colorPrimaryInput.value = '#00C9A7';
      colorSecondaryInput.value = '#171A3B';
      customLogo = null;
      logoPreview.hidden = true;
      logoPreview.removeAttribute('src');
      logoClearBtn.hidden = true;
      logoInput.value = '';
      includeBrandCheckbox.checked = true;
      includeBrandCheckbox.disabled = true;
      brandHelpEl.textContent = M.orc.brandFreeHelp;
    }
  }

  function computeTotals() {
    const isSimple = quoteMode === 'simples';
    let subtotal = 0;

    for (const item of items) {
      const q = isSimple ? 1 : parseFloat(item.qty);
      const u = parseFloat(item.unit);
      if (Number.isFinite(q) && q > 0 && Number.isFinite(u) && u > 0) {
        subtotal += q * u;
      }
    }

    let discountAmount = 0;
    if (!isSimple) {
      const rawDiscount = Math.max(0, parseFloat(discountValInput.value) || 0);
      if (discountType === 'percent') {
        const pct = Math.min(100, rawDiscount);
        discountAmount = subtotal * (pct / 100);
      } else {
        discountAmount = Math.min(subtotal, rawDiscount);
      }
    }

    const total = Math.max(0, subtotal - discountAmount);
    subtotalDisplay.textContent = brlFormatter.format(subtotal);
    discountDisplay.textContent = `- ${brlFormatter.format(discountAmount)}`;
    totalDisplay.textContent = brlFormatter.format(total);

    return { subtotal, discountAmount, total };
  }

  function renderItems() {
    const isSimple = quoteMode === 'simples';
    itemsListEl.innerHTML = '';

    for (const item of items) {
      const row = document.createElement('div');
      row.className = isSimple ? 'cp-orcamento-item-row is-simple' : 'cp-orcamento-item-row';
      row.dataset.itemId = String(item.id);

      // Item / Descrição
      const descField = document.createElement('div');
      descField.className = 'cp-field';
      const descLabel = document.createElement('label');
      descLabel.className = 'cp-label';
      descLabel.htmlFor = `orc-item-desc-${item.id}`;
      descLabel.textContent = isSimple ? M.orc.itemSimple : M.orc.itemDesc;
      const descInput = document.createElement('input');
      descInput.id = `orc-item-desc-${item.id}`;
      descInput.type = 'text';
      descInput.className = 'cp-input';
      descInput.placeholder = isSimple ? M.orc.phSimple : M.orc.phComplete;
      descInput.value = item.desc;
      descField.append(descLabel, descInput);

      descInput.addEventListener('input', () => {
        item.desc = descInput.value;
        descInput.classList.remove('cp-input-error');
        itemsErrEl.hidden = true;
      });

      // Valor (Unitário no Completo / Valor único no Simples)
      const unitField = document.createElement('div');
      unitField.className = 'cp-field';
      const unitLabel = document.createElement('label');
      unitLabel.className = 'cp-label';
      unitLabel.htmlFor = `orc-item-unit-${item.id}`;
      unitLabel.textContent = isSimple ? M.orc.valSimple : M.orc.valUnit;
      const unitInput = document.createElement('input');
      unitInput.id = `orc-item-unit-${item.id}`;
      unitInput.type = 'number';
      unitInput.min = '0.01';
      unitInput.step = '0.01';
      unitInput.inputMode = 'decimal';
      unitInput.placeholder = M.orc.phMoney;
      unitInput.className = 'cp-input';
      unitInput.value = item.unit;
      unitField.append(unitLabel, unitInput);

      // Remover
      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'cp-secondary-btn';
      removeBtn.style.minHeight = '44px';
      removeBtn.style.padding = '8px 12px';
      removeBtn.textContent = M.orc.removeBtn;
      removeBtn.setAttribute('aria-label', M.orc.removeAria);

      removeBtn.addEventListener('click', () => {
        if (items.length <= 1) {
          itemsErrEl.textContent = M.orc.errMin1;
          itemsErrEl.hidden = false;
          return;
        }
        items = items.filter((entry) => entry.id !== item.id);
        itemsErrEl.hidden = true;
        renderItems();
        computeTotals();
      });

      if (isSimple) {
        unitInput.addEventListener('input', () => {
          item.unit = unitInput.value;
          unitInput.classList.remove('cp-input-error');
          itemsErrEl.hidden = true;
          computeTotals();
        });

        row.append(descField, unitField, removeBtn);
      } else {
        // Quantidade
        const qtyField = document.createElement('div');
        qtyField.className = 'cp-field';
        const qtyLabel = document.createElement('label');
        qtyLabel.className = 'cp-label';
        qtyLabel.htmlFor = `orc-item-qty-${item.id}`;
        qtyLabel.textContent = M.orc.qtyLabel;
        const qtyInput = document.createElement('input');
        qtyInput.id = `orc-item-qty-${item.id}`;
        qtyInput.type = 'number';
        qtyInput.min = '0.01';
        qtyInput.step = 'any';
        qtyInput.inputMode = 'decimal';
        qtyInput.className = 'cp-input';
        qtyInput.value = String(item.qty);
        qtyField.append(qtyLabel, qtyInput);

        // Subtotal linha
        const subField = document.createElement('div');
        subField.className = 'cp-field';
        const subLabel = document.createElement('span');
        subLabel.className = 'cp-label';
        subLabel.textContent = M.orc.subtotalLabel;
        const subVal = document.createElement('div');
        subVal.className = 'cp-orcamento-line-sub';
        const qNum = parseFloat(item.qty);
        const uNum = parseFloat(item.unit);
        subVal.textContent = brlFormatter.format(
          Number.isFinite(qNum) && qNum > 0 && Number.isFinite(uNum) && uNum > 0 ? qNum * uNum : 0
        );
        subField.append(subLabel, subVal);

        const refreshLine = () => {
          const q = parseFloat(qtyInput.value);
          const u = parseFloat(unitInput.value);
          subVal.textContent = brlFormatter.format(
            Number.isFinite(q) && q > 0 && Number.isFinite(u) && u > 0 ? q * u : 0
          );
          computeTotals();
        };

        qtyInput.addEventListener('input', () => {
          item.qty = qtyInput.value;
          qtyInput.classList.remove('cp-input-error');
          itemsErrEl.hidden = true;
          refreshLine();
        });

        unitInput.addEventListener('input', () => {
          item.unit = unitInput.value;
          unitInput.classList.remove('cp-input-error');
          itemsErrEl.hidden = true;
          refreshLine();
        });

        row.append(descField, qtyField, unitField, subField, removeBtn);
      }

      itemsListEl.appendChild(row);
    }
  }

  function addEmptyItem() {
    items.push({ id: nextItemId++, desc: '', qty: '1', unit: '' });
    renderItems();
    computeTotals();
  }

  function resetQuoteForm() {
    form.reset();
    profNameInput.classList.remove('cp-input-error');
    profNameErr.hidden = true;
    itemsErrEl.hidden = true;
    offlineWarnEl.hidden = true;

    numberInput.value = generateQuoteNumber();
    dateInput.value = getLocalDateKey();
    validityInput.value = '15';
    discountType = 'percent';
    document.querySelectorAll('[data-orc-discount-type]').forEach((b) => {
      const active = b.dataset.orcDiscountType === 'percent';
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    discountValInput.value = '0';

    customLogo = null;
    logoPreview.hidden = true;
    logoPreview.removeAttribute('src');
    logoClearBtn.hidden = true;
    logoInput.value = '';
    if (!isPro) {
      includeBrandCheckbox.checked = true;
    }

    items = [{ id: nextItemId++, desc: '', qty: '1', unit: '' }];
    renderItems();
    computeTotals();
  }

  function applyQuotePreset(presetKey, showFeedback = true) {
    const preset = M.orcPresets?.[presetKey];
    if (!preset) return;
    items = preset.items.map((it) => ({
      id: nextItemId++,
      desc: it.desc,
      qty: String(it.qty || '1'),
      unit: String(it.unit || ''),
    }));
    if (preset.notes && notesInput) {
      notesInput.value = preset.notes;
    }
    if (preset.profHint && profNameInput && !profNameInput.value.trim()) {
      profNameInput.value = preset.profHint;
    }
    document.querySelectorAll('[data-orc-preset]').forEach((btn) => {
      const isMatch = btn.dataset.orcPreset === presetKey;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
    if (preset.mode === 'completo' && !document.body.dataset.orcPreset) {
      setQuoteMode('completo');
    } else {
      renderItems();
      computeTotals();
    }
    if (showFeedback) {
      showToast(M.saved);
    }
  }

  // Eventos de UI
  if (modeSimpleBtn) {
    modeSimpleBtn.addEventListener('click', () => setQuoteMode('simples'));
  }
  if (modeCompleteBtn) {
    modeCompleteBtn.addEventListener('click', () => setQuoteMode('completo'));
  }

  document.querySelectorAll('[data-orc-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyQuotePreset(btn.dataset.orcPreset, true);
    });
  });

  addItemBtn.addEventListener('click', addEmptyItem);
  resetBtn.addEventListener('click', () => {
    resetQuoteForm();
    document.querySelectorAll('[data-orc-preset]').forEach((btn) => {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    });
    showToast(M.orc.clearedToast);
  });

  profNameInput.addEventListener('input', () => {
    profNameInput.classList.remove('cp-input-error');
    profNameErr.hidden = true;
  });

  document.querySelectorAll('[data-orc-discount-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      discountType = btn.dataset.orcDiscountType === 'fixed' ? 'fixed' : 'percent';
      document.querySelectorAll('[data-orc-discount-type]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      computeTotals();
    });
  });

  discountValInput.addEventListener('input', computeTotals);

  // Upload de logo (apenas em memória via FileReader, nunca enviado nem persistido)
  logoInput.addEventListener('change', () => {
    if (!isPro) return;
    const file = logoInput.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast(M.orc.imgInvalid, 'error');
      logoInput.value = '';
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast(M.orc.imgTooBig, 'error');
      logoInput.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const probe = new Image();
      probe.onload = () => {
        const isJpeg = file.type === 'image/jpeg';
        if (file.type === 'image/webp') {
          const cv = document.createElement('canvas');
          cv.width = probe.naturalWidth;
          cv.height = probe.naturalHeight;
          const ctx = cv.getContext('2d');
          ctx.drawImage(probe, 0, 0);
          customLogo = {
            dataUrl: cv.toDataURL('image/png'),
            format: 'PNG',
            width: probe.naturalWidth,
            height: probe.naturalHeight,
          };
        } else {
          customLogo = {
            dataUrl,
            format: isJpeg ? 'JPEG' : 'PNG',
            width: probe.naturalWidth,
            height: probe.naturalHeight,
          };
        }
        logoPreview.src = customLogo.dataUrl;
        logoPreview.hidden = false;
        logoClearBtn.hidden = false;
      };
      probe.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });

  logoClearBtn.addEventListener('click', () => {
    customLogo = null;
    logoPreview.hidden = true;
    logoPreview.removeAttribute('src');
    logoClearBtn.hidden = true;
    logoInput.value = '';
  });

  // Fluxo do Modal de Licença Pro
  unlockOpenBtn.addEventListener('click', () => {
    licenseErr.hidden = true;
    licenseInput.value = '';
    licenseModal.hidden = false;
    licenseInput.focus();
  });

  licenseCancelBtn.addEventListener('click', () => {
    licenseModal.hidden = true;
  });

  licenseSubmitBtn.addEventListener('click', async () => {
    licenseErr.hidden = true;
    licenseSubmitBtn.disabled = true;
    try {
      const api = await getLicenseApi();
      const res = await api.activateLicense(licenseInput.value);
      if (!res.valid) {
        licenseErr.textContent = res.reason || M.orc.keyInvalid;
        licenseErr.hidden = false;
        return;
      }
      applyPlanUI({ ...res.record, displayId: res.displayId });
      licenseModal.hidden = true;
      showToast(M.orc.proUnlocked);
    } finally {
      licenseSubmitBtn.disabled = false;
    }
  });

  lockResetBtn.addEventListener('click', async () => {
    const api = await getLicenseApi();
    await api.deactivateLicense();
    applyPlanUI(null);
    showToast(M.orc.proDeactivated);
  });

  function validateQuoteForm() {
    const isSimple = quoteMode === 'simples';
    let valid = true;

    if (!isSimple) {
      if (!profNameInput.value.trim()) {
        profNameInput.classList.add('cp-input-error');
        profNameErr.textContent = M.orc.errProf;
        profNameErr.hidden = false;
        valid = false;
      } else {
        profNameInput.classList.remove('cp-input-error');
        profNameErr.hidden = true;
      }
    }

    if (items.length === 0) {
      itemsErrEl.textContent = M.orc.errNoItems;
      itemsErrEl.hidden = false;
      valid = false;
    } else {
      let itemIssue = '';
      for (const item of items) {
        const descEl = document.getElementById(`orc-item-desc-${item.id}`);
        const qtyEl = document.getElementById(`orc-item-qty-${item.id}`);
        const unitEl = document.getElementById(`orc-item-unit-${item.id}`);
        const q = isSimple ? 1 : parseFloat(item.qty);
        const u = parseFloat(item.unit);

        if (!item.desc.trim()) {
          descEl?.classList.add('cp-input-error');
          itemIssue = isSimple ? M.orc.errSimpleDesc : M.orc.errCompDesc;
          valid = false;
        }
        if (!isSimple && (!Number.isFinite(q) || q <= 0)) {
          qtyEl?.classList.add('cp-input-error');
          itemIssue = itemIssue || M.orc.errQtyUnit;
          valid = false;
        }
        if (!Number.isFinite(u) || u <= 0) {
          unitEl?.classList.add('cp-input-error');
          itemIssue = itemIssue || (isSimple ? M.orc.errSimpleVal : M.orc.errQtyUnit);
          valid = false;
        }
      }
      if (itemIssue) {
        itemsErrEl.textContent = itemIssue;
        itemsErrEl.hidden = false;
      } else {
        itemsErrEl.hidden = true;
      }
    }

    return valid;
  }

  function createLocalQrDataUrl(targetUrl) {
    if (typeof window.qrcode !== 'function') return null;
    try {
      const qr = window.qrcode(0, 'M');
      qr.addData(targetUrl);
      qr.make();
      return qr.createDataURL(3, 1);
    } catch {
      return null;
    }
  }

  function drawHeaderBand(doc, { f2Logo, useProIdentity }) {
    // Qualquer orçamento gerado sai do Verde (#00C9A7) e vai para o Azul Escuro F2 APPS (#171A3B)
    const startRgb = F2_GREEN_MAIN;
    const endRgb = F2_DARK_BLUE;
    const steps = 56;
    const bandW = 210;
    const bandH = 28;
    const sliceW = bandW / steps;

    for (let i = 0; i < steps; i += 1) {
      const t = i / (steps - 1);
      const r = Math.round(startRgb[0] + (endRgb[0] - startRgb[0]) * t);
      const g = Math.round(startRgb[1] + (endRgb[1] - startRgb[1]) * t);
      const b = Math.round(startRgb[2] + (endRgb[2] - startRgb[2]) * t);
      doc.setFillColor(r, g, b);
      doc.rect(i * sliceW, 0, sliceW + 0.35, bandH, 'F');
    }

    // Assinatura geométrica do Manual da Marca F2 APPS (traços sutis em Verde Claro e Amarelo Suave)
    doc.setDrawColor(...F2_GREEN_SOFT);
    doc.setLineWidth(0.35);
    doc.line(156, 3.2, 202, 3.2);
    doc.line(202, 3.2, 202, 24.5);

    doc.setDrawColor(...F2_YELLOW_SOFT);
    doc.setLineWidth(0.35);
    doc.line(164, 24.8, 198, 24.8);
    doc.line(158, 6.2, 158, 21.5);

    // Faixa dupla F2 APPS logo abaixo do cabeçalho (Verde Claro + Amarelo Suave)
    doc.setFillColor(...F2_GREEN_SOFT);
    doc.rect(0, bandH, 138, 1.6, 'F');
    doc.setFillColor(...F2_YELLOW_SOFT);
    doc.rect(138, bandH, 72, 1.6, 'F');

    if (useProIdentity && customLogo) {
      const maxLogoW = 34;
      const maxLogoH = 16;
      const ratio = Math.min(maxLogoW / customLogo.width, maxLogoH / customLogo.height);
      const drawW = customLogo.width * ratio;
      const drawH = customLogo.height * ratio;
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(20, 5, drawW + 4, 18, 2, 2, 'F');
      doc.addImage(
        customLogo.dataUrl,
        customLogo.format,
        22,
        5 + (18 - drawH) / 2,
        drawW,
        drawH
      );

      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text(profNameInput.value.trim(), 20 + drawW + 10, 14);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.text(M.orc.pdfProposal, 20 + drawW + 10, 19.5);
    } else if (useProIdentity) {
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(17);
      doc.text(profNameInput.value.trim(), 20, 14);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.text(M.orc.pdfQuote, 20, 20.5);
    } else {
      // Identidade oficial F2 APPS
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16.5);
      doc.text(M.orc.pdfBrandHeading, 20, 13);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(232, 245, 240);
      doc.text(M.orc.pdfBrandSub, 20, 19.5);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...F2_YELLOW_SOFT);
      doc.text('f2apps.com  ·  @f2.apps', 20, 24.3);
    }

    // Logo oficial branca F2 APPS posicionada sobre o lado azul escuro (#171A3B)
    const shouldShowF2Mark = !useProIdentity || includeBrandCheckbox.checked;
    if (shouldShowF2Mark && f2Logo) {
      const targetH = 16;
      const ratio = targetH / f2Logo.height;
      const targetW = f2Logo.width * ratio;
      const logoX = Math.min(190 - targetW, 188 - targetW);
      doc.addImage(f2Logo.dataUrl, 'PNG', logoX, 6, targetW, targetH);
    }
  }

  function drawF2Footer(doc, { includeF2Footer, validUntilBr, isSimple, qrDataUrl }) {
    const totalPages = doc.getNumberOfPages();
    for (let pageIdx = 1; pageIdx <= totalPages; pageIdx += 1) {
      doc.setPage(pageIdx);

      // Linha superior do rodapé com detalhe nas cores F2 APPS
      doc.setFillColor(...F2_GREEN_SOFT);
      doc.rect(20, 271.5, 110, 0.7, 'F');
      doc.setFillColor(...F2_YELLOW_SOFT);
      doc.rect(130, 271.5, 60, 0.7, 'F');

      if (includeF2Footer) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.8);
        doc.setTextColor(...F2_DARK_BLUE);
        doc.text(M.orc.pdfFooterHeading, 20, 277.5);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(...F2_GRAY_MUTED);
        doc.text(M.orc.pdfFooterSub, 20, 282.2);

        const bottomNote = isSimple
          ? M.orc.pdfFooterSimpleNote
          : M.orc.pdfFooterValidNote(validUntilBr);
        doc.text(bottomNote, 20, 286.8);

        if (qrDataUrl) {
          doc.addImage(qrDataUrl, 'GIF', 176, 274.5, 14, 14);
        }
        if (totalPages > 1) {
          doc.text(M.orc.pdfPage(pageIdx, totalPages), qrDataUrl ? 172 : 190, 277.5, {
            align: 'right',
          });
        }
      } else {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.2);
        doc.setTextColor(...F2_GRAY_MUTED);
        const footerPro = [profNameInput.value.trim(), profPhoneInput.value.trim()]
          .filter(Boolean)
          .join(' · ');
        doc.text(footerPro, 20, 278.5);
        doc.text(M.orc.pdfValidUntil(validUntilBr), 20, 284);
        if (totalPages > 1) {
          doc.text(M.orc.pdfPage(pageIdx, totalPages), 190, 278.5, { align: 'right' });
        }
      }
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateQuoteForm()) {
      showToast(M.orc.errCheckFields, 'error');
      return;
    }

    const isSimple = quoteMode === 'simples';
    offlineWarnEl.hidden = true;
    generateBtn.disabled = true;
    const originalBtnLabel = generateBtn.textContent;
    generateBtn.textContent = M.orc.generatingBtn;

    const useProIdentity = !isSimple && isPro;
    const includeF2Footer = isSimple ? true : (isPro ? includeBrandCheckbox.checked : true);

    try {
      const [_, __, f2Logo] = await Promise.all([
        loadExternalScript('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js'),
        includeF2Footer
          ? loadExternalScript('https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js').catch(
              () => null
            )
          : Promise.resolve(null),
        loadF2WhiteLogo(),
      ]);

      if (!window.jspdf || typeof window.jspdf.jsPDF !== 'function') {
        throw new Error('jsPDF indisponível.');
      }

      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });

      const accentRgb = useProIdentity ? hexToRgb(colorPrimaryInput.value, F2_GREEN_MAIN) : F2_GREEN_MAIN;
      const darkRgb = F2_DARK_BLUE;
      const mutedRgb = F2_GRAY_MUTED;

      drawHeaderBand(doc, { f2Logo, useProIdentity });

      const emissionBr = formatBrDate(isSimple ? getLocalDateKey() : dateInput.value);
      const qrDataUrl = includeF2Footer ? createLocalQrDataUrl('https://f2apps.com') : null;

      if (isSimple) {
        // ============================================================
        // MODO SIMPLES: Só Serviço(s) e Valor(es) + Identidade F2 APPS
        // ============================================================
        let y = 37;
        doc.setFillColor(244, 246, 250);
        doc.setDrawColor(220, 224, 232);
        doc.roundedRect(20, y, 170, 16, 2.5, 2.5, 'FD');

        // Detalhe lateral verde claro F2 APPS
        doc.setFillColor(...F2_GREEN_SOFT);
        doc.rect(20, y, 2.6, 16, 'F');

        doc.setTextColor(...darkRgb);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(13.5);
        doc.text(M.orc.pdfDocTitleSimple, 27, y + 7.8);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...mutedRgb);
        doc.text(M.orc.pdfSimpleSource, 27, y + 13);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.setTextColor(...darkRgb);
        doc.text(M.orc.pdfIssuedOn(emissionBr), 185, y + 9.5, { align: 'right' });

        y += 23;

        function drawSimpleTableHeader(posY) {
          doc.setFillColor(...darkRgb);
          doc.rect(20, posY, 170, 9.5, 'F');
          doc.setTextColor(255, 255, 255);
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9.2);
          doc.text('#', 24, posY + 6.2);
          doc.text(M.orc.pdfColItem, 34, posY + 6.2);
          doc.text(M.orc.pdfColValue, 186, posY + 6.2, { align: 'right' });
          return posY + 9.5;
        }

        y = drawSimpleTableHeader(y);

        items.forEach((item, index) => {
          const descLines = doc.splitTextToSize(item.desc.trim(), 114);
          const rowH = Math.max(9.5, descLines.length * 4.8 + 4.2);

          if (y + rowH > 250) {
            doc.addPage();
            y = 22;
            y = drawSimpleTableHeader(y);
          }

          if (index % 2 === 1) {
            doc.setFillColor(248, 250, 252);
            doc.rect(20, y, 170, rowH, 'F');
          }
          doc.setDrawColor(230, 234, 240);
          doc.line(20, y + rowH, 190, y + rowH);

          const u = parseFloat(item.unit);
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9.5);
          doc.setTextColor(...mutedRgb);
          doc.text(String(index + 1), 24, y + 6);

          doc.setTextColor(...darkRgb);
          doc.text(descLines, 34, y + 6);

          doc.setFont('helvetica', 'bold');
          doc.text(brlFormatter.format(u), 186, y + 6, { align: 'right' });

          y += rowH;
        });

        y += 10;
        if (y + 24 > 264) {
          doc.addPage();
          y = 24;
        }

        const { total } = computeTotals();

        // Card de Total com paleta oficial F2 APPS
        doc.setFillColor(244, 246, 250);
        doc.setDrawColor(...darkRgb);
        doc.roundedRect(108, y, 82, 20, 2.5, 2.5, 'FD');

        doc.setFillColor(...F2_GREEN_SOFT);
        doc.rect(108, y, 52, 1.5, 'F');
        doc.setFillColor(...F2_YELLOW_SOFT);
        doc.rect(160, y, 30, 1.5, 'F');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.setTextColor(...mutedRgb);
        doc.text(M.orc.pdfTotalBox, 113, y + 8.5);

        doc.setFontSize(13.5);
        doc.setTextColor(...darkRgb);
        doc.text(brlFormatter.format(total), 185, y + 14.5, { align: 'right' });

        drawF2Footer(doc, {
          includeF2Footer: true,
          validUntilBr: emissionBr,
          isSimple: true,
          qrDataUrl,
        });

        const firstItemSlug = slugify(items[0]?.desc, 'item');
        const dateTag = getLocalDateKey().replace(/-/g, '');
        doc.save(`${M.orc.pdfSimpleSlug}-${dateTag}-${firstItemSlug}.pdf`);
      } else {
        // ============================================================
        // MODO COMPLETO: Profissional, Cliente, Qtd, Desconto e Notas
        // ============================================================
        const quoteNumber = (numberInput.value || generateQuoteNumber()).trim();
        const validDays = Math.max(1, parseInt(validityInput.value, 10) || 15);
        const validUntilBr = computeValidUntilDate(dateInput.value, validDays);

        let y = 36;
        doc.setFillColor(244, 246, 250);
        doc.setDrawColor(220, 224, 232);
        doc.roundedRect(20, y, 170, 17, 2.5, 2.5, 'FD');

        // Barra lateral nas cores da F2 APPS
        doc.setFillColor(...F2_GREEN_SOFT);
        doc.rect(20, y, 2.6, 17, 'F');

        doc.setTextColor(...darkRgb);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(13);
        doc.text(M.orc.pdfNumTitle(quoteNumber), 26.5, y + 7.5);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.2);
        doc.setTextColor(...mutedRgb);
        doc.text(M.orc.pdfIssueValid(emissionBr, validDays, validUntilBr), 26.5, y + 13.5);

        y += 24;

        // Coluna esquerda: Profissional | Coluna direita: Cliente
        const profLines = [profNameInput.value.trim()];
        if (profPhoneInput.value.trim()) profLines.push(`${M.orc.pdfTel} ${profPhoneInput.value.trim()}`);
        if (profEmailInput.value.trim()) profLines.push(`${M.orc.pdfEmail} ${profEmailInput.value.trim()}`);
        if (profCityInput.value.trim()) profLines.push(`${M.orc.pdfCity} ${profCityInput.value.trim()}`);

        const clientLines = [clientNameInput.value.trim() || M.orc.pdfClientFallback];
        if (clientContactInput.value.trim()) clientLines.push(`${M.orc.pdfContact} ${clientContactInput.value.trim()}`);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(...accentRgb);
        doc.text(M.orc.pdfFrom, 20, y);
        doc.text(M.orc.pdfTo, 110, y);

        y += 4.5;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(...darkRgb);

        let profY = y;
        for (const line of profLines) {
          const wrapped = doc.splitTextToSize(line, 80);
          doc.text(wrapped, 20, profY);
          profY += wrapped.length * 4.5;
        }

        let clientY = y;
        for (const line of clientLines) {
          const wrapped = doc.splitTextToSize(line, 80);
          doc.text(wrapped, 110, clientY);
          clientY += wrapped.length * 4.5;
        }

        y = Math.max(profY, clientY) + 7;

        function drawTableHeader(posY) {
          doc.setFillColor(...darkRgb);
          doc.rect(20, posY, 170, 8.5, 'F');
          doc.setTextColor(255, 255, 255);
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(8.8);
          doc.text('#', 23, posY + 5.7);
          doc.text(M.orc.pdfColDesc, 32, posY + 5.7);
          doc.text(M.orc.pdfColQty, 124, posY + 5.7, { align: 'right' });
          doc.text(M.orc.pdfColUnit, 154, posY + 5.7, { align: 'right' });
          doc.text(M.orc.pdfColSub, 187, posY + 5.7, { align: 'right' });
          return posY + 8.5;
        }

        y = drawTableHeader(y);

        items.forEach((item, index) => {
          const descLines = doc.splitTextToSize(item.desc.trim(), 78);
          const rowH = Math.max(8, descLines.length * 4.5 + 3.5);

          if (y + rowH > 256) {
            doc.addPage();
            y = 20;
            y = drawTableHeader(y);
          }

          if (index % 2 === 1) {
            doc.setFillColor(248, 250, 252);
            doc.rect(20, y, 170, rowH, 'F');
          }
          doc.setDrawColor(230, 234, 240);
          doc.line(20, y + rowH, 190, y + rowH);

          const q = parseFloat(item.qty);
          const u = parseFloat(item.unit);
          const lineSub = q * u;

          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9);
          doc.setTextColor(...darkRgb);
          doc.text(String(index + 1), 23, y + 5.2);
          doc.text(descLines, 32, y + 5.2);
          doc.text(numFormatter.format(q), 124, y + 5.2, { align: 'right' });
          doc.text(brlFormatter.format(u), 154, y + 5.2, { align: 'right' });
          doc.setFont('helvetica', 'bold');
          doc.text(brlFormatter.format(lineSub), 187, y + 5.2, { align: 'right' });

          y += rowH;
        });

        y += 8;

        const { subtotal, discountAmount, total } = computeTotals();
        const notesText = notesInput.value.trim();
        const wrappedNotes = notesText ? doc.splitTextToSize(notesText, 162) : [];
        const neededHeight = 36 + (wrappedNotes.length > 0 ? wrappedNotes.length * 4.5 + 16 : 16);

        if (y + neededHeight > 264) {
          doc.addPage();
          y = 24;
        }

        doc.setFillColor(244, 246, 250);
        doc.setDrawColor(220, 224, 232);
        const totalsH = discountAmount > 0 ? 27 : 20;
        doc.roundedRect(114, y, 76, totalsH, 2, 2, 'FD');

        doc.setFillColor(...F2_GREEN_SOFT);
        doc.rect(114, y, 48, 1.2, 'F');
        doc.setFillColor(...F2_YELLOW_SOFT);
        doc.rect(162, y, 28, 1.2, 'F');

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(...mutedRgb);
        doc.text(`${M.orc.subtotalLabel}:`, 118, y + 7);
        doc.setTextColor(...darkRgb);
        doc.text(brlFormatter.format(subtotal), 186, y + 7, { align: 'right' });

        let totalRowY = y + 15;
        if (discountAmount > 0) {
          const rawDiscVal = parseFloat(discountValInput.value) || 0;
          const discLabel =
            discountType === 'percent'
              ? M.orc.pdfDiscountPct(numFormatter.format(rawDiscVal))
              : M.orc.pdfDiscountFixed;
          doc.setTextColor(...mutedRgb);
          doc.text(discLabel, 118, y + 13);
          doc.setTextColor(185, 28, 28);
          doc.text(`- ${brlFormatter.format(discountAmount)}`, 186, y + 13, { align: 'right' });
          totalRowY = y + 22;
        }

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11.5);
        doc.setTextColor(...darkRgb);
        doc.text(M.orc.pdfTotalColon, 118, totalRowY);
        doc.setTextColor(...accentRgb);
        doc.text(brlFormatter.format(total), 186, totalRowY, { align: 'right' });

        y += totalsH + 9;

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.setTextColor(...darkRgb);
        doc.text(`${M.orc.pdfPayment} ${paymentSelect.value}`, 20, y);

        if (wrappedNotes.length > 0) {
          y += 6.5;
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9);
          doc.setTextColor(...mutedRgb);
          doc.text(M.orc.pdfNotes, 20, y);
          y += 4.5;
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(...darkRgb);
          doc.text(wrappedNotes, 20, y);
        }

        drawF2Footer(doc, {
          includeF2Footer,
          validUntilBr,
          isSimple: false,
          qrDataUrl,
        });

        const fileNumSlug = slugify(quoteNumber, M.orc.pdfCompleteSlug);
        const clientSlug = slugify(clientNameInput.value, 'client');
        doc.save(`${M.orc.pdfCompleteSlug}-${fileNumSlug}-${clientSlug}.pdf`);
      }

      showToast(M.orc.pdfSuccess);
    } catch (err) {
      console.error('Erro ao gerar PDF:', err);
      offlineWarnEl.hidden = false;
      showToast(M.orc.pdfOfflineErr, 'error');
    } finally {
      generateBtn.disabled = false;
      generateBtn.textContent = originalBtnLabel;
    }
  });

  // Inicialização do estado em memória + verificação apenas do status de licença
  setQuoteMode('simples');
  resetQuoteForm();
  const initialPresetKey =
    document.body.dataset.orcPreset ||
    new URLSearchParams(window.location.search).get('modelo') ||
    '';
  if (initialPresetKey && M.orcPresets?.[initialPresetKey]) {
    applyQuotePreset(initialPresetKey, false);
  }
  getLicenseApi()
    .then((api) => api.getActiveLicense())
    .then((active) => applyPlanUI(active))
    .catch(() => applyPlanUI(null));

  // Pré-carrega o gerador de PDF e a logo F2APPS em segundo plano para funcionar offline
  if (navigator.onLine) {
    const idleFn = window.requestIdleCallback || ((cb) => setTimeout(cb, 800));
    idleFn(() => {
      loadF2WhiteLogo().catch(() => {});
      loadExternalScript('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js').catch(
        () => {}
      );
      loadExternalScript(
        'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js'
      ).catch(() => {});
    });
  }
}

/* ------------------------------------------------------------
   MICRO-APP 9: CALCULADORA DE IMC (APENAS EM MEMÓRIA)
   ------------------------------------------------------------ */
function setupCalculadoraImc() {
  const form = document.getElementById('imc-form');
  if (!form) return;

  const weightInput = document.getElementById('imc-weight');
  const heightInput = document.getElementById('imc-height');
  const heightLabel = document.getElementById('imc-height-label');
  const weightErr = document.getElementById('imc-weight-err');
  const heightErr = document.getElementById('imc-height-err');
  const ageInput = document.getElementById('imc-age');
  const sexSelect = document.getElementById('imc-sex');
  const resultCard = document.getElementById('imc-result-card');
  const imcValueEl = document.getElementById('imc-value');
  const categoryBadge = document.getElementById('imc-category-badge');
  const healthyRangeEl = document.getElementById('imc-healthy-range');
  const formulaDisplayEl = document.getElementById('imc-formula-display');
  const contextNoteEl = document.getElementById('imc-context-note');
  const markerPin = document.getElementById('imc-marker-pin');
  const copyBtn = document.getElementById('imc-copy-btn');

  let heightUnit = 'cm'; // 'cm' | 'm'
  let lastImcSummary = '';

  const oneDecFormatter = new Intl.NumberFormat(CP_INTL, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  function classifyImc(imc) {
    if (imc < 18.5) {
      return {
        level: 'under',
        label: M.imc.under,
        badgeBg: 'rgba(56, 189, 248, 0.2)',
        badgeColor: '#7dd3fc',
      };
    }
    if (imc < 25) {
      return {
        level: 'normal',
        label: M.imc.normal,
        badgeBg: 'rgba(16, 185, 129, 0.2)',
        badgeColor: '#6ee7b7',
      };
    }
    if (imc < 30) {
      return {
        level: 'over',
        label: M.imc.over,
        badgeBg: 'rgba(234, 179, 8, 0.2)',
        badgeColor: '#fde047',
      };
    }
    if (imc < 35) {
      return {
        level: 'ob1',
        label: M.imc.ob1,
        badgeBg: 'rgba(249, 115, 22, 0.22)',
        badgeColor: '#fdba74',
      };
    }
    if (imc < 40) {
      return {
        level: 'ob2',
        label: M.imc.ob2,
        badgeBg: 'rgba(239, 68, 68, 0.22)',
        badgeColor: '#fca5a5',
      };
    }
    return {
      level: 'ob3',
      label: M.imc.ob3,
      badgeBg: 'rgba(220, 38, 38, 0.28)',
      badgeColor: '#fecaca',
    };
  }

  function computeScalePercent(imc) {
    if (imc <= 12) return 0;
    if (imc < 18.5) return ((imc - 12) / 6.5) * 19.7;
    if (imc < 25) return 19.7 + ((imc - 18.5) / 6.5) * 19.7;
    if (imc < 30) return 39.4 + ((imc - 25) / 5) * 15.15;
    if (imc < 35) return 54.55 + ((imc - 30) / 5) * 15.15;
    if (imc < 40) return 69.7 + ((imc - 35) / 5) * 15.15;
    return 84.85 + Math.min(1, (imc - 40) / 5) * 15.15;
  }

  document.querySelectorAll('[data-imc-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextUnit = btn.dataset.imcUnit === 'm' ? 'm' : 'cm';
      if (nextUnit === heightUnit) return;

      const currentVal = parseFloat(heightInput.value);
      if (Number.isFinite(currentVal) && currentVal > 0) {
        if (nextUnit === 'm' && currentVal > 3) {
          heightInput.value = (currentVal / 100).toFixed(2);
        } else if (nextUnit === 'cm' && currentVal <= 3) {
          heightInput.value = String(Math.round(currentVal * 100));
        }
      }

      heightUnit = nextUnit;
      heightLabel.textContent = heightUnit === 'cm' ? M.imc.heightCm : M.imc.heightM;
      heightInput.placeholder = heightUnit === 'cm' ? M.imc.phCm : M.imc.phM;

      document.querySelectorAll('[data-imc-unit]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      heightErr.hidden = true;
      heightInput.classList.remove('cp-input-error');
    });
  });

  weightInput.addEventListener('input', () => {
    weightInput.classList.remove('cp-input-error');
    weightErr.hidden = true;
  });

  heightInput.addEventListener('input', () => {
    heightInput.classList.remove('cp-input-error');
    heightErr.hidden = true;
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const weight = parseFloat(weightInput.value);
    const rawHeight = parseFloat(heightInput.value);

    let hasError = false;
    if (!Number.isFinite(weight) || weight <= 0 || weight > 500) {
      weightInput.classList.add('cp-input-error');
      weightErr.textContent = M.imc.errWeight;
      weightErr.hidden = false;
      hasError = true;
    }

    const heightM = heightUnit === 'cm' ? rawHeight / 100 : rawHeight;
    if (!Number.isFinite(heightM) || heightM < 0.4 || heightM > 2.6) {
      heightInput.classList.add('cp-input-error');
      heightErr.textContent = heightUnit === 'cm' ? M.imc.errCm : M.imc.errM;
      heightErr.hidden = false;
      hasError = true;
    }

    if (hasError) return;

    const imc = weight / (heightM * heightM);
    const info = classifyImc(imc);
    const minKg = 18.5 * heightM * heightM;
    const maxKg = 24.9 * heightM * heightM;

    resultCard.dataset.level = info.level;
    imcValueEl.textContent = oneDecFormatter.format(imc);
    categoryBadge.textContent = info.label;

    healthyRangeEl.textContent = `${oneDecFormatter.format(minKg)} kg – ${oneDecFormatter.format(maxKg)} kg`;
    formulaDisplayEl.textContent = `${oneDecFormatter.format(weight)} ÷ ${numFormatter.format(heightM)}²`;
    markerPin.style.left = `${computeScalePercent(imc).toFixed(2)}%`;

    const age = parseInt(ageInput.value, 10);
    const sex = sexSelect.value;
    const notes = [];
    if (Number.isInteger(age) && age > 0) {
      if (age < 18) {
        notes.push(M.imc.noteMinor);
      } else if (age >= 60) {
        notes.push(M.imc.noteSenior);
      }
    }
    if (sex) {
      notes.push(M.imc.noteSex(sex));
    }

    if (notes.length > 0) {
      contextNoteEl.textContent = notes.join(' ');
      contextNoteEl.hidden = false;
    } else {
      contextNoteEl.hidden = true;
    }

    lastImcSummary = M.imc.summary(
      oneDecFormatter.format(imc),
      info.label,
      oneDecFormatter.format(weight),
      numFormatter.format(heightM),
      oneDecFormatter.format(minKg),
      oneDecFormatter.format(maxKg)
    );

    const imcWaBtn = document.getElementById('imc-wa-btn');
    if (imcWaBtn) {
      const shareUrl = `https://f2apps.com${getLocalizedRouteForCurrentPage(CP_LOCALE)}`;
      imcWaBtn.href = `https://wa.me/?text=${encodeURIComponent(M.imcShare(lastImcSummary, shareUrl))}`;
    }

    resultCard.hidden = false;
  });

  copyBtn.addEventListener('click', async () => {
    if (!lastImcSummary) return;
    try {
      await navigator.clipboard.writeText(lastImcSummary);
      showToast(M.imc.copied);
    } catch {
      showToast(M.copyErr, 'error');
    }
  });
}

/* ------------------------------------------------------------
   MICRO-APP 10: GERADOR DE LINK WHATSAPP + QR CODE (EM MEMÓRIA)
   ------------------------------------------------------------ */
function setupLinkWhatsapp() {
  const form = document.getElementById('wa-form');
  if (!form) return;

  const ddiSelect = document.getElementById('wa-ddi');
  const phoneInput = document.getElementById('wa-phone');
  const msgInput = document.getElementById('wa-message');
  const errEl = document.getElementById('wa-error');
  const linkPreviewEl = document.getElementById('wa-link-preview');
  const copyBtn = document.getElementById('wa-copy-btn');
  const testLinkBtn = document.getElementById('wa-test-btn');
  const shareBtn = document.getElementById('wa-share-btn');
  const qrCanvas = document.getElementById('wa-qr-canvas');
  const qrDownloadBtn = document.getElementById('wa-qr-download');
  const clearBtn = document.getElementById('wa-clear-btn');

  let currentWaUrl = '';
  let qrScriptPromise = null;

  function ensureQrLib() {
    if (typeof window.qrcode === 'function') return Promise.resolve(true);
    if (!qrScriptPromise) {
      qrScriptPromise = loadExternalScript(
        'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js'
      )
        .then(() => typeof window.qrcode === 'function')
        .catch(() => false);
    }
    return qrScriptPromise;
  }

  function renderQrToCanvas(url) {
    if (!qrCanvas || !url) return;
    ensureQrLib().then((ok) => {
      if (!ok || typeof window.qrcode !== 'function') {
        return;
      }
      try {
        const qr = window.qrcode(0, 'M');
        qr.addData(url);
        qr.make();
        const count = qr.getModuleCount();
        const size = 512;
        const margin = 32;
        const cell = (size - margin * 2) / count;
        qrCanvas.width = size;
        qrCanvas.height = size;
        const ctx = qrCanvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = '#171A3B';
        for (let r = 0; r < count; r += 1) {
          for (let c = 0; c < count; c += 1) {
            if (qr.isDark(r, c)) {
              ctx.fillRect(
                Math.floor(margin + c * cell),
                Math.floor(margin + r * cell),
                Math.ceil(cell),
                Math.ceil(cell)
              );
            }
          }
        }
      } catch (err) {
        console.error('QR render error:', err);
      }
    });
  }

  function updateWaOutput() {
    const ddiDigits = (ddiSelect.value || '55').replace(/\D/g, '');
    const phoneDigits = (phoneInput.value || '').replace(/\D/g, '');
    const fullDigits = `${ddiDigits}${phoneDigits}`;
    const rawMsg = (msgInput.value || '').trim();

    if (phoneDigits.length < 7) {
      currentWaUrl = '';
      linkPreviewEl.textContent = 'https://wa.me/...';
      if (testLinkBtn) {
        testLinkBtn.removeAttribute('href');
        testLinkBtn.setAttribute('aria-disabled', 'true');
      }
      if (shareBtn) {
        shareBtn.removeAttribute('href');
        shareBtn.setAttribute('aria-disabled', 'true');
      }
      if (qrDownloadBtn) qrDownloadBtn.disabled = true;
      if (copyBtn) copyBtn.disabled = true;
      return false;
    }

    errEl.hidden = true;
    phoneInput.classList.remove('cp-input-error');
    currentWaUrl = rawMsg
      ? `https://wa.me/${fullDigits}?text=${encodeURIComponent(rawMsg)}`
      : `https://wa.me/${fullDigits}`;

    linkPreviewEl.textContent = currentWaUrl;
    if (testLinkBtn) {
      testLinkBtn.href = currentWaUrl;
      testLinkBtn.removeAttribute('aria-disabled');
    }
    if (shareBtn) {
      const pageUrl = `https://f2apps.com${getLocalizedRouteForCurrentPage(CP_LOCALE)}`;
      shareBtn.href = `https://wa.me/?text=${encodeURIComponent(M.wa.shareText(currentWaUrl, pageUrl))}`;
      shareBtn.removeAttribute('aria-disabled');
    }
    if (qrDownloadBtn) qrDownloadBtn.disabled = false;
    if (copyBtn) copyBtn.disabled = false;

    renderQrToCanvas(currentWaUrl);
    return true;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!updateWaOutput()) {
      phoneInput.classList.add('cp-input-error');
      errEl.textContent = M.wa.errPhone;
      errEl.hidden = false;
      phoneInput.focus();
    }
  });

  ddiSelect.addEventListener('change', updateWaOutput);
  phoneInput.addEventListener('input', updateWaOutput);
  msgInput.addEventListener('input', updateWaOutput);

  document.querySelectorAll('[data-wa-template]').forEach((btn) => {
    btn.addEventListener('click', () => {
      msgInput.value = btn.dataset.waTemplate || '';
      updateWaOutput();
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!currentWaUrl) {
        phoneInput.classList.add('cp-input-error');
        errEl.textContent = M.wa.errPhone;
        errEl.hidden = false;
        return;
      }
      try {
        await navigator.clipboard.writeText(currentWaUrl);
        showToast(M.wa.copied);
      } catch {
        showToast(M.copyErr, 'error');
      }
    });
  }

  if (qrDownloadBtn) {
    qrDownloadBtn.addEventListener('click', async () => {
      if (!currentWaUrl) return;
      const ok = await ensureQrLib();
      if (!ok) {
        showToast(M.wa.qrOffline, 'error');
        return;
      }
      renderQrToCanvas(currentWaUrl);
      setTimeout(() => {
        try {
          const url = qrCanvas.toDataURL('image/png');
          const a = document.createElement('a');
          a.href = url;
          a.download = `whatsapp-qr-${(phoneInput.value || 'link').replace(/\D/g, '')}.png`;
          a.click();
          showToast(M.wa.qrDownloaded);
        } catch {
          showToast(M.wa.qrErr, 'error');
        }
      }, 60);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      phoneInput.value = '';
      msgInput.value = '';
      errEl.hidden = true;
      phoneInput.classList.remove('cp-input-error');
      updateWaOutput();
    });
  }

  updateWaOutput();
}

/* ------------------------------------------------------------
   CONVERSOR DE VALOR POR EXTENSO (PT-BR / EN / ES) PARA RECIBOS
   ------------------------------------------------------------ */
function numberToWords(amount, locale = 'pt') {
  const safeVal = Math.max(0, Math.round((Number(amount) || 0) * 100));
  const intPart = Math.floor(safeVal / 100);
  const centsPart = safeVal % 100;

  if (locale === 'en') {
    const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
      'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
    const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
    const scales = ['', 'thousand', 'million', 'billion'];

    function chunkEn(n) {
      const parts = [];
      if (n >= 100) {
        parts.push(`${ones[Math.floor(n / 100)]} hundred`);
        n %= 100;
      }
      if (n >= 20) {
        const t = tens[Math.floor(n / 10)];
        const u = ones[n % 10];
        parts.push(u ? `${t}-${u}` : t);
      } else if (n > 0) {
        parts.push(ones[n]);
      }
      return parts.join(' ');
    }

    function intToEn(n) {
      if (n === 0) return 'zero';
      let i = 0;
      const out = [];
      while (n > 0) {
        const c = n % 1000;
        if (c > 0) {
          out.unshift(scales[i] ? `${chunkEn(c)} ${scales[i]}` : chunkEn(c));
        }
        n = Math.floor(n / 1000);
        i += 1;
      }
      return out.join(' ');
    }

    const currWord = intPart === 1 ? 'dollar' : 'dollars';
    const centsWord = centsPart === 1 ? 'cent' : 'cents';
    return centsPart > 0
      ? `${intToEn(intPart)} ${currWord} and ${intToEn(centsPart)} ${centsWord}`
      : `${intToEn(intPart)} ${currWord}`;
  }

  if (locale === 'es') {
    const units = ['', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve',
      'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve',
      'veinte', 'veintiún', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
    const tens = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
    const hundreds = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];

    function chunkEs(n) {
      if (n === 0) return '';
      if (n === 100) return 'cien';
      const out = [];
      if (n >= 100) {
        out.push(hundreds[Math.floor(n / 100)]);
        n %= 100;
      }
      if (n >= 30) {
        const t = tens[Math.floor(n / 10)];
        const u = n % 10;
        out.push(u > 0 ? `${t} y ${units[u]}` : t);
      } else if (n > 0) {
        out.push(units[n]);
      }
      return out.join(' ');
    }

    function intToEs(n) {
      if (n === 0) return 'cero';
      const millions = Math.floor(n / 1000000);
      const thousands = Math.floor((n % 1000000) / 1000);
      const rest = n % 1000;
      const parts = [];
      if (millions > 0) {
        parts.push(millions === 1 ? 'un millón' : `${chunkEs(millions)} millones`);
      }
      if (thousands > 0) {
        parts.push(thousands === 1 ? 'mil' : `${chunkEs(thousands)} mil`);
      }
      if (rest > 0) {
        let r = chunkEs(rest);
        if (rest % 10 === 1 && rest % 100 !== 11) {
          r = r.replace(/un$/, 'uno');
        }
        parts.push(r);
      }
      return parts.join(' ');
    }

    const currWord = intPart === 1 ? 'dólar' : 'dólares';
    const centsWord = centsPart === 1 ? 'centavo' : 'centavos';
    return centsPart > 0
      ? `${intToEs(intPart)} ${currWord} con ${intToEs(centsPart)} ${centsWord}`
      : `${intToEs(intPart)} ${currWord}`;
  }

  // PT-BR
  const unidades = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove',
    'dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
  const dezenas = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
  const centenas = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];

  function chunkPt(n) {
    if (n === 0) return '';
    if (n === 100) return 'cem';
    const parts = [];
    if (n >= 100) {
      parts.push(centenas[Math.floor(n / 100)]);
      n %= 100;
    }
    if (n >= 20) {
      parts.push(dezenas[Math.floor(n / 10)]);
      n %= 10;
    }
    if (n > 0) {
      parts.push(unidades[n]);
    }
    return parts.join(' e ');
  }

  function intToPt(n) {
    if (n === 0) return 'zero';
    const groups = [];
    const singulars = ['', 'mil', 'milhão', 'bilhão'];
    const plurals = ['', 'mil', 'milhões', 'bilhões'];
    let scale = 0;
    while (n > 0) {
      const c = n % 1000;
      if (c > 0) {
        const text = chunkPt(c);
        if (scale === 0) {
          groups.unshift({ val: c, text });
        } else {
          const suffix = c === 1 ? singulars[scale] : plurals[scale];
          groups.unshift({ val: c, text: scale === 1 && c === 1 ? 'mil' : `${text} ${suffix}` });
        }
      }
      n = Math.floor(n / 1000);
      scale += 1;
    }
    if (groups.length === 1) return groups[0].text;
    let joined = groups[0].text;
    for (let i = 1; i < groups.length; i += 1) {
      const g = groups[i];
      const useE = i === groups.length - 1 && (g.val < 100 || g.val % 100 === 0);
      joined += (useE ? ' e ' : ', ') + g.text;
    }
    return joined;
  }

  const realText = intPart === 0 ? '' : `${intToPt(intPart)} ${intPart === 1 ? 'real' : 'reais'}`;
  const centText = centsPart === 0 ? '' : `${intToPt(centsPart)} ${centsPart === 1 ? 'centavo' : 'centavos'}`;
  if (realText && centText) return `${realText} e ${centText}`;
  if (realText) return realText;
  if (centText) return centText;
  return 'zero reais';
}

/* ------------------------------------------------------------
   MICRO-APP 11: GERADOR DE RECIBO EM PDF (APENAS EM MEMÓRIA)
   ------------------------------------------------------------ */
function setupGeradorRecibo() {
  const form = document.getElementById('rec-form');
  if (!form) return;

  const amountInput = document.getElementById('rec-amount');
  const payerInput = document.getElementById('rec-payer');
  const payerDocInput = document.getElementById('rec-payer-doc');
  const payeeInput = document.getElementById('rec-payee');
  const payeeDocInput = document.getElementById('rec-payee-doc');
  const descInput = document.getElementById('rec-desc');
  const cityInput = document.getElementById('rec-city');
  const dateInput = document.getElementById('rec-date');
  const paymentSelect = document.getElementById('rec-payment');
  const numberInput = document.getElementById('rec-number');
  const twoUpToggle = document.getElementById('rec-two-up');
  const extensoPreview = document.getElementById('rec-extenso-preview');
  const errEl = document.getElementById('rec-error');
  const offlineWarnEl = document.getElementById('rec-offline-warn');
  const generateBtn = document.getElementById('rec-generate-btn');
  const resetBtn = document.getElementById('rec-reset-btn');
  const waBtn = document.getElementById('rec-wa-btn');

  const F2_DARK_BLUE = [23, 26, 59];
  const F2_GREEN_MAIN = [0, 201, 167];
  const F2_GREEN_SOFT = [127, 198, 164];
  const F2_YELLOW_SOFT = [244, 220, 76];
  const F2_GRAY_MUTED = [100, 116, 139];

  let f2LogoCache = null;

  function loadF2LogoForRecibo() {
    if (f2LogoCache) return f2LogoCache;
    f2LogoCache = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const cv = document.createElement('canvas');
          cv.width = img.naturalWidth || 256;
          cv.height = img.naturalHeight || 256;
          cv.getContext('2d').drawImage(img, 0, 0);
          resolve({ dataUrl: cv.toDataURL('image/png'), width: cv.width, height: cv.height });
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = '/assets/aistudio/Branca_92f6e2e5.png';
    });
    return f2LogoCache;
  }

  function genRecNumber() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const rand = String(Math.floor(1000 + Math.random() * 9000));
    return `REC-${y}${m}${day}-${rand}`;
  }

  function updateExtensoAndShare() {
    const amount = parseFloat(amountInput.value);
    if (Number.isFinite(amount) && amount > 0) {
      const words = numberToWords(amount, CP_LOCALE);
      extensoPreview.textContent = `${brlFormatter.format(amount)} (${words})`;
      if (waBtn) {
        const shareUrl = `https://f2apps.com${getLocalizedRouteForCurrentPage(CP_LOCALE)}`;
        const msg = M.recibo.waShare(
          (numberInput.value || '001').trim(),
          brlFormatter.format(amount),
          payeeInput.value.trim() || '—',
          descInput.value.trim() || '—',
          shareUrl
        );
        waBtn.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
      }
    } else {
      extensoPreview.textContent = brlFormatter.format(0);
    }
  }

  function resetReciboForm() {
    form.reset();
    errEl.hidden = true;
    offlineWarnEl.hidden = true;
    numberInput.value = genRecNumber();
    dateInput.value = getLocalDateKey();
    updateExtensoAndShare();
  }

  function drawReceiptCopy(doc, startY, copyH, copyLabel, data, f2Logo, qrDataUrl) {
    const { amount, amountWords, payer, payerDoc, payee, payeeDoc, desc, city, dateStr, payment, recNum } = data;
    const bandH = 18;
    const steps = 40;
    const sliceW = 190 / steps;
    const startX = 10;

    // Container outline
    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(startX, startY, 190, copyH, 2.5, 2.5, 'FD');

    // Gradient header (verde -> azul escuro F2 APPS)
    for (let i = 0; i < steps; i += 1) {
      const t = i / (steps - 1);
      const r = Math.round(F2_GREEN_MAIN[0] + (F2_DARK_BLUE[0] - F2_GREEN_MAIN[0]) * t);
      const g = Math.round(F2_GREEN_MAIN[1] + (F2_DARK_BLUE[1] - F2_GREEN_MAIN[1]) * t);
      const b = Math.round(F2_GREEN_MAIN[2] + (F2_DARK_BLUE[2] - F2_GREEN_MAIN[2]) * t);
      doc.setFillColor(r, g, b);
      doc.rect(startX + i * sliceW, startY, sliceW + 0.3, bandH, 'F');
    }

    doc.setFillColor(...F2_GREEN_SOFT);
    doc.rect(startX, startY + bandH, 125, 1.2, 'F');
    doc.setFillColor(...F2_YELLOW_SOFT);
    doc.rect(startX + 125, startY + bandH, 65, 1.2, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text(M.recibo.docTitle, startX + 7, startY + 8.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(230, 244, 240);
    doc.text(`${copyLabel}  ·  Nº ${recNum}`, startX + 7, startY + 14.2);

    if (f2Logo) {
      const targetH = 10;
      const targetW = (f2Logo.width * targetH) / f2Logo.height;
      doc.addImage(f2Logo.dataUrl, 'PNG', startX + 190 - targetW - 6, startY + 4, targetW, targetH);
    }

    // Valor box no topo direito da área útil
    let y = startY + bandH + 8;
    doc.setFillColor(244, 247, 251);
    doc.setDrawColor(...F2_DARK_BLUE);
    doc.roundedRect(startX + 130, y - 3, 53, 14, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...F2_DARK_BLUE);
    doc.text(brlFormatter.format(amount), startX + 156.5, y + 6, { align: 'center' });

    // Recebemos de
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...F2_GRAY_MUTED);
    doc.text(M.recibo.receivedFrom, startX + 7, y + 2);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...F2_DARK_BLUE);
    const payerLine = payerDoc ? `${payer} (${M.recibo.docNumPrefix} ${payerDoc})` : payer;
    doc.text(doc.splitTextToSize(payerLine, 118), startX + 7, y + 7.5);

    y += 17;

    // Importância por extenso
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...F2_GRAY_MUTED);
    doc.text(M.recibo.sumOf, startX + 7, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(...F2_DARK_BLUE);
    const wordsLines = doc.splitTextToSize(amountWords, 176);
    doc.text(wordsLines, startX + 7, y + 5);

    y += 6 + wordsLines.length * 4.5 + 3;

    // Referente a
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...F2_GRAY_MUTED);
    doc.text(M.recibo.referentTo, startX + 7, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(...F2_DARK_BLUE);
    const descLines = doc.splitTextToSize(desc, 176);
    doc.text(descLines, startX + 7, y + 5);

    y += 6 + descLines.length * 4.5 + 4;

    // Forma de pagamento + Local/Data
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...F2_GRAY_MUTED);
    doc.text(`${M.recibo.paymentLabel} `, startX + 7, y);
    doc.setTextColor(...F2_DARK_BLUE);
    doc.setFont('helvetica', 'bold');
    doc.text(payment, startX + 42, y);

    const cityDateText = city ? `${city}, ${dateStr}` : dateStr;
    doc.setFont('helvetica', 'normal');
    doc.text(cityDateText, startX + 183, y, { align: 'right' });

    // Rodapé da via (Assinatura + Emitente + QR)
    const sigY = startY + copyH - 18;
    doc.setDrawColor(148, 163, 184);
    doc.line(startX + 7, sigY, startX + 95, sigY);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...F2_DARK_BLUE);
    const payeeLine = payeeDoc ? `${payee} · ${payeeDoc}` : payee;
    doc.text(payeeLine, startX + 7, sigY + 4.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...F2_GRAY_MUTED);
    doc.text(M.recibo.signatureLine, startX + 7, sigY + 9);

    doc.text('CaixaPrática · F2 APPS (f2apps.com)', startX + 166, sigY + 9, { align: 'right' });
    if (qrDataUrl) {
      doc.addImage(qrDataUrl, 'GIF', startX + 170, sigY - 5, 13, 13);
    }
  }

  amountInput.addEventListener('input', updateExtensoAndShare);
  payeeInput.addEventListener('input', updateExtensoAndShare);
  descInput.addEventListener('input', updateExtensoAndShare);
  numberInput.addEventListener('input', updateExtensoAndShare);

  resetBtn.addEventListener('click', () => {
    resetReciboForm();
    showToast(M.orc.clearedToast);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const amount = parseFloat(amountInput.value);
    const payer = payerInput.value.trim();
    const payee = payeeInput.value.trim();
    const desc = descInput.value.trim();

    if (!Number.isFinite(amount) || amount <= 0) {
      errEl.textContent = M.recibo.errAmount;
      errEl.hidden = false;
      return;
    }
    if (!payer) {
      errEl.textContent = M.recibo.errPayer;
      errEl.hidden = false;
      return;
    }
    if (!payee) {
      errEl.textContent = M.recibo.errPayee;
      errEl.hidden = false;
      return;
    }
    if (!desc) {
      errEl.textContent = M.recibo.errDesc;
      errEl.hidden = false;
      return;
    }
    errEl.hidden = true;
    offlineWarnEl.hidden = true;
    generateBtn.disabled = true;
    const prevLabel = generateBtn.textContent;
    generateBtn.textContent = M.recibo.generating;

    try {
      const [_, __, f2Logo] = await Promise.all([
        loadExternalScript('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js'),
        loadExternalScript('https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js').catch(() => null),
        loadF2LogoForRecibo(),
      ]);

      if (!window.jspdf || typeof window.jspdf.jsPDF !== 'function') {
        throw new Error('jsPDF unavailable');
      }

      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
      let qrDataUrl = null;
      if (typeof window.qrcode === 'function') {
        const qr = window.qrcode(0, 'M');
        qr.addData('https://f2apps.com/caixa-pratica/gerador-recibo');
        qr.make();
        qrDataUrl = qr.createDataURL(3, 1);
      }

      const rawDate = dateInput.value;
      const dateStr = rawDate && rawDate.includes('-')
        ? (() => {
            const [y, m, d] = rawDate.split('-').map(Number);
            return new Date(y, m - 1, d).toLocaleDateString(CP_INTL);
          })()
        : new Date().toLocaleDateString(CP_INTL);

      const recData = {
        amount,
        amountWords: numberToWords(amount, CP_LOCALE),
        payer,
        payerDoc: payerDocInput.value.trim(),
        payee,
        payeeDoc: payeeDocInput.value.trim(),
        desc,
        city: cityInput.value.trim(),
        dateStr,
        payment: paymentSelect.value,
        recNum: (numberInput.value || genRecNumber()).trim(),
      };

      const isTwoUp = Boolean(twoUpToggle?.checked);
      if (isTwoUp) {
        drawReceiptCopy(doc, 10, 128, M.recibo.copy1, recData, f2Logo, qrDataUrl);
        doc.setDrawColor(148, 163, 184);
        doc.setLineDashPattern([2, 2], 0);
        doc.line(10, 148.5, 200, 148.5);
        doc.setLineDashPattern([], 0);
        drawReceiptCopy(doc, 159, 128, M.recibo.copy2, recData, f2Logo, qrDataUrl);
      } else {
        drawReceiptCopy(doc, 14, 145, M.recibo.copy1, recData, f2Logo, qrDataUrl);
      }

      const dateTag = getLocalDateKey().replace(/-/g, '');
      doc.save(`${M.recibo.slug}-${dateTag}-${recData.recNum.toLowerCase()}.pdf`);
      showToast(M.recibo.success);
    } catch (err) {
      console.error('Receipt PDF error:', err);
      offlineWarnEl.hidden = false;
      showToast(M.recibo.offlineErr, 'error');
    } finally {
      generateBtn.disabled = false;
      generateBtn.textContent = prevLabel;
    }
  });

  resetReciboForm();
  if (navigator.onLine) {
    const idleFn = window.requestIdleCallback || ((cb) => setTimeout(cb, 800));
    idleFn(() => {
      loadF2LogoForRecibo().catch(() => {});
      loadExternalScript('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js').catch(() => {});
    });
  }
}

/* ------------------------------------------------------------
   MICRO-APP 12: CALCULADORA DE PREÇO DE VENDA & MARGEM (MARKUP)
   ------------------------------------------------------------ */
function setupMargemLucro() {
  const form = document.getElementById('mg-form');
  if (!form) return;

  const costInput = document.getElementById('mg-cost');
  const extraInput = document.getElementById('mg-extra');
  const feesInput = document.getElementById('mg-fees');
  const commInput = document.getElementById('mg-comm');
  const marginInput = document.getElementById('mg-margin');
  const errEl = document.getElementById('mg-error');
  const resultBox = document.getElementById('mg-result-box');

  const priceOut = document.getElementById('mg-price-out');
  const profitOut = document.getElementById('mg-profit-out');
  const markupMultOut = document.getElementById('mg-markup-mult');
  const markupDivOut = document.getElementById('mg-markup-div');
  const feesValOut = document.getElementById('mg-fees-val');
  const totalCostOut = document.getElementById('mg-total-cost-out');

  const segCost = document.getElementById('mg-seg-cost');
  const segFees = document.getElementById('mg-seg-fees');
  const segProfit = document.getElementById('mg-seg-profit');

  const copyBtn = document.getElementById('mg-copy-btn');
  const waBtn = document.getElementById('mg-wa-btn');

  let lastSummaryText = '';

  function calculateMargin() {
    const cost = parseFloat(costInput.value);
    const extra = extraInput.value === '' ? 0 : parseFloat(extraInput.value);
    const fees = feesInput.value === '' ? 0 : parseFloat(feesInput.value);
    const comm = commInput.value === '' ? 0 : parseFloat(commInput.value);
    const desiredMargin = marginInput.value === '' ? 0 : parseFloat(marginInput.value);

    if (!Number.isFinite(cost) || cost <= 0) {
      errEl.textContent = M.margem.errCost;
      errEl.hidden = false;
      resultBox.hidden = true;
      return;
    }
    if (
      !Number.isFinite(extra) || extra < 0 ||
      !Number.isFinite(fees) || fees < 0 ||
      !Number.isFinite(comm) || comm < 0 ||
      !Number.isFinite(desiredMargin) || desiredMargin < 0
    ) {
      errEl.textContent = M.margem.errNegative;
      errEl.hidden = false;
      resultBox.hidden = true;
      return;
    }

    const totalPct = fees + comm + desiredMargin;
    if (totalPct >= 100) {
      errEl.textContent = M.margem.errMarginLimit;
      errEl.hidden = false;
      resultBox.hidden = true;
      return;
    }

    errEl.hidden = true;
    const totalCost = cost + extra;
    const divisor = 1 - totalPct / 100;
    const sellingPrice = totalCost / divisor;
    const feesVal = sellingPrice * ((fees + comm) / 100);
    const netProfit = sellingPrice * (desiredMargin / 100);
    const markupMult = sellingPrice / totalCost;

    const costSharePct = Math.max(0, (totalCost / sellingPrice) * 100);
    const feesSharePct = Math.max(0, fees + comm);
    const profitSharePct = Math.max(0, desiredMargin);

    priceOut.textContent = brlFormatter.format(sellingPrice);
    profitOut.textContent = brlFormatter.format(netProfit);
    markupMultOut.textContent = `${numFormatter.format(markupMult)}x`;
    markupDivOut.textContent = divisor.toFixed(4);
    feesValOut.textContent = brlFormatter.format(feesVal);
    totalCostOut.textContent = brlFormatter.format(totalCost);

    if (segCost) segCost.style.width = `${costSharePct.toFixed(2)}%`;
    if (segFees) segFees.style.width = `${feesSharePct.toFixed(2)}%`;
    if (segProfit) segProfit.style.width = `${profitSharePct.toFixed(2)}%`;

    const shareUrl = `https://f2apps.com${getLocalizedRouteForCurrentPage(CP_LOCALE)}`;
    lastSummaryText = M.margem.shareText(
      brlFormatter.format(sellingPrice),
      brlFormatter.format(totalCost),
      numFormatter.format(desiredMargin),
      brlFormatter.format(netProfit),
      numFormatter.format(markupMult),
      shareUrl
    );

    if (waBtn) {
      waBtn.href = `https://wa.me/?text=${encodeURIComponent(lastSummaryText)}`;
    }
    resultBox.hidden = false;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    calculateMargin();
  });

  [costInput, extraInput, feesInput, commInput, marginInput].forEach((input) => {
    input?.addEventListener('input', calculateMargin);
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!lastSummaryText) return;
      try {
        await navigator.clipboard.writeText(lastSummaryText);
        showToast(M.margem.copied);
      } catch {
        showToast(M.copyErr, 'error');
      }
    });
  }

  calculateMargin();
}

/* ------------------------------------------------------------
   MICRO-APP 13: GERADOR DE ASSINATURA (PNG + E-MAIL HTML)
   ------------------------------------------------------------ */
function escapeSigHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeSigUrl(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function setupGeradorAssinatura() {
  const root = document.getElementById('sig-app-root');
  if (!root) return;

  const mainTabBtns = Array.from(document.querySelectorAll('[data-sig-tab]'));
  const panelDraw = document.getElementById('sig-panel-draw');
  const panelEmail = document.getElementById('sig-panel-email');

  const inputModeBtns = Array.from(document.querySelectorAll('[data-sig-input-mode]'));
  const handControls = document.getElementById('sig-hand-controls');
  const typeControls = document.getElementById('sig-type-controls');
  const typedTextInput = document.getElementById('sig-typed-text');
  const typedFontSelect = document.getElementById('sig-typed-font');

  const canvas = document.getElementById('sig-canvas');
  const colorBtns = Array.from(document.querySelectorAll('[data-sig-color]'));
  const widthBtns = Array.from(document.querySelectorAll('[data-sig-width]'));
  const undoBtn = document.getElementById('sig-undo-btn');
  const clearBtn = document.getElementById('sig-clear-btn');
  const errEl = document.getElementById('sig-err');
  const dlTransBtn = document.getElementById('sig-dl-transparent');
  const dlWhiteBtn = document.getElementById('sig-dl-white');
  const copyImgBtn = document.getElementById('sig-copy-img');

  let inputMode = 'hand';
  let inkColor = '#0F172A';
  let strokeWidth = 5;
  let strokes = [];
  let activeStroke = null;
  let isDrawing = false;

  const ctx = canvas ? canvas.getContext('2d') : null;

  function renderCanvas() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (inputMode === 'type') {
      const text = (typedTextInput?.value || '').trim();
      if (!text) return;
      const fontFamily = typedFontSelect?.value || 'Dancing Script';
      ctx.save();
      ctx.fillStyle = inkColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      let fontSize = 132;
      ctx.font = `700 ${fontSize}px "${fontFamily}", cursive`;
      while (fontSize > 48 && ctx.measureText(text).width > canvas.width - 120) {
        fontSize -= 6;
        ctx.font = `700 ${fontSize}px "${fontFamily}", cursive`;
      }
      ctx.fillText(text, canvas.width / 2, canvas.height / 2);
      ctx.restore();
      return;
    }

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const st of strokes) {
      if (!st.points.length) continue;
      ctx.strokeStyle = st.color;
      ctx.fillStyle = st.color;
      ctx.lineWidth = st.width;
      if (st.points.length === 1) {
        ctx.beginPath();
        ctx.arc(st.points[0].x, st.points[0].y, st.width / 2, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }
      ctx.beginPath();
      ctx.moveTo(st.points[0].x, st.points[0].y);
      for (let i = 1; i < st.points.length - 1; i++) {
        const midX = (st.points[i].x + st.points[i + 1].x) / 2;
        const midY = (st.points[i].y + st.points[i + 1].y) / 2;
        ctx.quadraticCurveTo(st.points[i].x, st.points[i].y, midX, midY);
      }
      const last = st.points[st.points.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function hasSignatureContent() {
    if (inputMode === 'type') {
      return Boolean((typedTextInput?.value || '').trim());
    }
    return strokes.length > 0;
  }

  function getCroppedExportCanvas(whiteBg) {
    if (!canvas || !ctx || !hasSignatureContent()) return null;
    const w = canvas.width;
    const h = canvas.height;
    const imgData = ctx.getImageData(0, 0, w, h).data;

    let minX = w;
    let minY = h;
    let maxX = -1;
    let maxY = -1;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const alpha = imgData[(y * w + x) * 4 + 3];
        if (alpha > 8) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (maxX < minX || maxY < minY) return null;

    const pad = 28;
    const sx = Math.max(0, minX - pad);
    const sy = Math.max(0, minY - pad);
    const sw = Math.min(w - sx, maxX - minX + 1 + pad * 2);
    const sh = Math.min(h - sy, maxY - minY + 1 + pad * 2);

    const out = document.createElement('canvas');
    out.width = sw;
    out.height = sh;
    const oCtx = out.getContext('2d');
    if (whiteBg) {
      oCtx.fillStyle = '#FFFFFF';
      oCtx.fillRect(0, 0, sw, sh);
    }
    oCtx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh);
    return out;
  }

  function getPointerCoords(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  if (canvas && ctx) {
    canvas.addEventListener('pointerdown', (e) => {
      if (inputMode !== 'hand') return;
      e.preventDefault();
      errEl.hidden = true;
      canvas.setPointerCapture(e.pointerId);
      isDrawing = true;
      activeStroke = {
        color: inkColor,
        width: strokeWidth,
        points: [getPointerCoords(e)],
      };
      strokes.push(activeStroke);
      renderCanvas();
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!isDrawing || !activeStroke || inputMode !== 'hand') return;
      e.preventDefault();
      activeStroke.points.push(getPointerCoords(e));
      renderCanvas();
    });

    const endDraw = (e) => {
      if (!isDrawing) return;
      isDrawing = false;
      activeStroke = null;
      try {
        if (canvas.hasPointerCapture(e.pointerId)) {
          canvas.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore pointer capture release errors
      }
    };

    canvas.addEventListener('pointerup', endDraw);
    canvas.addEventListener('pointercancel', endDraw);
  }

  inputModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      inputMode = btn.dataset.sigInputMode === 'type' ? 'type' : 'hand';
      inputModeBtns.forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      if (handControls) handControls.hidden = inputMode !== 'hand';
      if (typeControls) typeControls.hidden = inputMode !== 'type';
      if (errEl) errEl.hidden = true;
      renderCanvas();
    });
  });

  if (typedTextInput) {
    typedTextInput.addEventListener('input', () => {
      if (errEl) errEl.hidden = true;
      renderCanvas();
    });
  }

  if (typedFontSelect) {
    typedFontSelect.addEventListener('change', () => {
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(renderCanvas);
      }
      renderCanvas();
    });
  }

  colorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      inkColor = btn.dataset.sigColor || '#0F172A';
      colorBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      if (inputMode === 'type') renderCanvas();
    });
  });

  widthBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      strokeWidth = Number(btn.dataset.sigWidth) || 5;
      widthBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    });
  });

  if (undoBtn) {
    undoBtn.addEventListener('click', () => {
      if (inputMode === 'hand' && strokes.length > 0) {
        strokes.pop();
        renderCanvas();
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      strokes = [];
      if (typedTextInput) typedTextInput.value = '';
      if (errEl) errEl.hidden = true;
      renderCanvas();
      showToast(M.assinatura.cleared);
    });
  }

  function triggerDownload(whiteBg) {
    const exported = getCroppedExportCanvas(whiteBg);
    if (!exported) {
      if (errEl) {
        errEl.textContent = M.assinatura.errEmpty;
        errEl.hidden = false;
      }
      return;
    }
    if (errEl) errEl.hidden = true;
    const link = document.createElement('a');
    link.download = whiteBg ? 'assinatura-fundo-branco.png' : 'assinatura-transparente.png';
    link.href = exported.toDataURL('image/png');
    link.click();
    showToast(M.assinatura.dlSuccess);
  }

  dlTransBtn?.addEventListener('click', () => triggerDownload(false));
  dlWhiteBtn?.addEventListener('click', () => triggerDownload(true));

  copyImgBtn?.addEventListener('click', async () => {
    const exported = getCroppedExportCanvas(false);
    if (!exported) {
      if (errEl) {
        errEl.textContent = M.assinatura.errEmpty;
        errEl.hidden = false;
      }
      return;
    }
    if (errEl) errEl.hidden = true;
    try {
      if (typeof ClipboardItem === 'undefined' || !navigator.clipboard?.write) {
        showToast(M.assinatura.copyImgUnsupported, 'error');
        return;
      }
      const blob = await new Promise((resolve) => exported.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('Empty blob');
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      showToast(M.assinatura.copyImgSuccess);
    } catch {
      showToast(M.assinatura.copyImgUnsupported, 'error');
    }
  });

  mainTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.sigTab === 'draw' ? 'draw' : 'email';
      mainTabBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      if (panelDraw) panelDraw.hidden = target !== 'draw';
      if (panelEmail) panelEmail.hidden = target !== 'email';
    });
  });

  // Tab 1 (default): Email Signature + PNG Card Generator (4 original layouts)
  const emName = document.getElementById('sig-em-name');
  const emUppercase = document.getElementById('sig-em-uppercase');
  const emRole = document.getElementById('sig-em-role');
  const emEmail = document.getElementById('sig-em-email');
  const emPhone = document.getElementById('sig-em-phone');
  const emSite = document.getElementById('sig-em-website');
  const emAddress = document.getElementById('sig-em-address');
  const emPhotoInput = document.getElementById('sig-em-photo');
  const emPhotoBtn = document.getElementById('sig-em-photo-btn');
  const emPhotoRemoveBtn = document.getElementById('sig-em-photo-remove');
  const emPhotoThumb = document.getElementById('sig-em-photo-thumb');
  const emPhotoErr = document.getElementById('sig-em-photo-err');
  const emPreview = document.getElementById('sig-email-preview');
  const emPreviewFrame = document.getElementById('sig-em-preview-frame');
  const emLayoutBtns = Array.from(document.querySelectorAll('[data-sig-em-layout]'));
  const emPresetBtns = Array.from(document.querySelectorAll('[data-sig-em-preset]'));
  const emBgBtns = Array.from(document.querySelectorAll('[data-sig-em-bg]'));
  const emVisualBtns = Array.from(document.querySelectorAll('[data-sig-em-visual]'));
  const emDlPngBtn = document.getElementById('sig-em-dl-png');
  const emCopyRichBtn = document.getElementById('sig-em-copy-rich');
  const emCopyHtmlBtn = document.getElementById('sig-em-copy-html');
  const emResetBtn = document.getElementById('sig-em-reset');

  const SIG_PRESETS = {
    f2: { ink: '#171A3B', accent: '#00897B', soft: '#F0F9F7', border: '#D7E9E5' },
    editorial: { ink: '#1C1917', accent: '#B95C5C', soft: '#FBF6F5', border: '#EAE0DC' },
    corporate: { ink: '#0F172A', accent: '#2563EB', soft: '#EFF6FF', border: '#DBEAFE' },
    minimal: { ink: '#18181B', accent: '#B45309', soft: '#FAF8F5', border: '#E7E5E4' },
  };

  const SIG_BGS = {
    white: '#FFFFFF',
    cream: '#F7F5F0',
    transparent: 'transparent',
  };

  let emLayout = 'bento'; // 'bento' | 'faixa' | 'duotone' | 'editorial'
  let emPreset = 'f2';
  let emBgMode = 'white';
  let emVisualMode = 'emblem'; // 'emblem' | 'photo' | 'initials'
  let uploadedPhotoDataUrl = '';
  let uploadedPhotoImg = null;
  let lastEmailHtml = '';
  let lastEmailPlain = '';
  const iconPngCache = new Map();

  function drawRoundedRectPath(targetCtx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    targetCtx.beginPath();
    targetCtx.moveTo(x + radius, y);
    targetCtx.lineTo(x + w - radius, y);
    targetCtx.quadraticCurveTo(x + w, y, x + w, y + radius);
    targetCtx.lineTo(x + w, y + h - radius);
    targetCtx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    targetCtx.lineTo(x + radius, y + h);
    targetCtx.quadraticCurveTo(x, y + h, x, y + h - radius);
    targetCtx.lineTo(x, y + radius);
    targetCtx.quadraticCurveTo(x, y, x + radius, y);
    targetCtx.closePath();
  }

  function drawContactVectorIcon(targetCtx, kind, x, y, size, bgColor) {
    targetCtx.save();
    drawRoundedRectPath(targetCtx, x, y, size, size, size * 0.24);
    targetCtx.fillStyle = bgColor;
    targetCtx.fill();

    const cx = x + size / 2;
    const cy = y + size / 2;
    targetCtx.strokeStyle = '#FFFFFF';
    targetCtx.fillStyle = '#FFFFFF';
    targetCtx.lineCap = 'round';
    targetCtx.lineJoin = 'round';

    if (kind === 'mail') {
      const w = size * 0.54;
      const h = size * 0.38;
      const rx = cx - w / 2;
      const ry = cy - h / 2;
      targetCtx.lineWidth = Math.max(1.4, size * 0.075);
      targetCtx.strokeRect(rx, ry, w, h);
      targetCtx.beginPath();
      targetCtx.moveTo(rx + size * 0.03, ry + size * 0.04);
      targetCtx.lineTo(cx, cy + size * 0.04);
      targetCtx.lineTo(rx + w - size * 0.03, ry + size * 0.04);
      targetCtx.stroke();
    } else if (kind === 'phone') {
      const s = size / 24;
      targetCtx.save();
      targetCtx.translate(x, y);
      targetCtx.scale(s, s);
      targetCtx.beginPath();
      targetCtx.moveTo(6.8, 5.5);
      targetCtx.lineTo(9.4, 5.5);
      targetCtx.lineTo(10.5, 8.8);
      targetCtx.lineTo(8.7, 10.3);
      targetCtx.quadraticCurveTo(10.2, 13.4, 13.7, 15.3);
      targetCtx.lineTo(15.2, 13.5);
      targetCtx.lineTo(18.5, 14.6);
      targetCtx.lineTo(18.5, 17.3);
      targetCtx.quadraticCurveTo(18.5, 18.6, 17.1, 18.6);
      targetCtx.bezierCurveTo(10.6, 18.2, 5.8, 13.4, 5.4, 6.9);
      targetCtx.quadraticCurveTo(5.4, 5.5, 6.8, 5.5);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.restore();
    } else if (kind === 'globe') {
      const r = size * 0.32;
      targetCtx.lineWidth = Math.max(1.2, size * 0.055);
      targetCtx.beginPath();
      targetCtx.arc(cx, cy, r, 0, Math.PI * 2);
      targetCtx.stroke();
      targetCtx.beginPath();
      targetCtx.ellipse(cx, cy, r * 0.46, r, 0, 0, Math.PI * 2);
      targetCtx.stroke();
      targetCtx.beginPath();
      targetCtx.moveTo(cx - r, cy);
      targetCtx.lineTo(cx + r, cy);
      targetCtx.stroke();
    } else if (kind === 'pin') {
      const s = size / 24;
      targetCtx.save();
      targetCtx.translate(x, y);
      targetCtx.scale(s, s);
      targetCtx.beginPath();
      targetCtx.moveTo(12, 4.6);
      targetCtx.bezierCurveTo(8.8, 4.6, 6.3, 7.1, 6.3, 10.2);
      targetCtx.bezierCurveTo(6.3, 14.2, 12, 19.4, 12, 19.4);
      targetCtx.bezierCurveTo(12, 19.4, 17.7, 14.2, 17.7, 10.2);
      targetCtx.bezierCurveTo(17.7, 7.1, 15.2, 4.6, 12, 4.6);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.fillStyle = bgColor;
      targetCtx.beginPath();
      targetCtx.arc(12, 10.1, 2.2, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.restore();
    }
    targetCtx.restore();
  }

  function getSigIconPng(kind, bgColor) {
    const key = `v2:${kind}:${bgColor}`;
    if (iconPngCache.has(key)) return iconPngCache.get(key);
    const c = document.createElement('canvas');
    c.width = 48;
    c.height = 48;
    const ictx = c.getContext('2d');
    drawContactVectorIcon(ictx, kind, 0, 0, 48, bgColor);
    const url = c.toDataURL('image/png');
    iconPngCache.set(key, url);
    return url;
  }

  // Original architectural layered prism mark
  function drawStudioMark(targetCtx, x, y, boxSize, inkColor, accentColor) {
    targetCtx.save();
    drawRoundedRectPath(targetCtx, x, y, boxSize, boxSize, boxSize * 0.22);
    targetCtx.fillStyle = inkColor;
    targetCtx.fill();
    targetCtx.clip();

    // Soft glowing geometric corner ribbon
    targetCtx.fillStyle = accentColor;
    targetCtx.beginPath();
    targetCtx.moveTo(x + boxSize * 0.42, y + boxSize);
    targetCtx.lineTo(x + boxSize, y + boxSize * 0.34);
    targetCtx.lineTo(x + boxSize, y + boxSize);
    targetCtx.closePath();
    targetCtx.fill();

    // Inner clean frame & diamond prism
    const pad = boxSize * 0.23;
    const midX = x + boxSize * 0.5;
    const midY = y + boxSize * 0.5;
    const half = boxSize * 0.21;

    targetCtx.strokeStyle = '#FFFFFF';
    targetCtx.lineWidth = Math.max(2.5, boxSize * 0.045);
    targetCtx.beginPath();
    targetCtx.moveTo(midX, midY - half);
    targetCtx.lineTo(midX + half, midY);
    targetCtx.lineTo(midX, midY + half);
    targetCtx.lineTo(midX - half, midY);
    targetCtx.closePath();
    targetCtx.stroke();

    targetCtx.fillStyle = '#FFFFFF';
    targetCtx.beginPath();
    targetCtx.arc(x + pad, y + pad, boxSize * 0.055, 0, Math.PI * 2);
    targetCtx.fill();

    targetCtx.restore();
  }

  function getEmblemDataUrl(inkColor, accentColor) {
    const key = `prism:${inkColor}:${accentColor}`;
    if (iconPngCache.has(key)) return iconPngCache.get(key);
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ectx = c.getContext('2d');
    drawStudioMark(ectx, 0, 0, 256, inkColor, accentColor);
    const url = c.toDataURL('image/png');
    iconPngCache.set(key, url);
    return url;
  }

  function getInitialsDataUrl(initials, inkColor, accentColor, circular) {
    const key = `init2:${initials}:${inkColor}:${accentColor}:${circular ? '1' : '0'}`;
    if (iconPngCache.has(key)) return iconPngCache.get(key);
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const tctx = c.getContext('2d');
    drawRoundedRectPath(tctx, 0, 0, 256, 256, circular ? 128 : 48);
    tctx.fillStyle = inkColor;
    tctx.fill();
    tctx.strokeStyle = accentColor;
    tctx.lineWidth = 10;
    tctx.stroke();

    tctx.fillStyle = '#FFFFFF';
    tctx.font = '700 96px "Plus Jakarta Sans", Arial, sans-serif';
    tctx.textAlign = 'center';
    tctx.textBaseline = 'middle';
    tctx.fillText(initials, 128, 132);
    const url = c.toDataURL('image/png');
    iconPngCache.set(key, url);
    return url;
  }

  function getVisualDataUrl(s, circular) {
    if (emVisualMode === 'photo' && uploadedPhotoDataUrl) {
      return uploadedPhotoDataUrl;
    }
    if (emVisualMode === 'initials') {
      return getInitialsDataUrl(s.initials, s.preset.ink, s.preset.accent, circular);
    }
    return getEmblemDataUrl(s.preset.ink, s.preset.accent);
  }

  function getSigState() {
    const rawName = (emName?.value || '').trim() || M.assinatura.defaultName;
    const isUppercase = emUppercase ? emUppercase.checked : false;
    const displayName = isUppercase ? rawName.toUpperCase() : rawName;
    const rawRole = (emRole?.value || '').trim();
    const rawEmail = (emEmail?.value || '').trim();
    const rawPhone = (emPhone?.value || '').trim();
    const rawSite = (emSite?.value || '').trim();
    const rawAddress = (emAddress?.value || '').trim();
    const preset = SIG_PRESETS[emPreset] || SIG_PRESETS.f2;
    const cardBg = SIG_BGS[emBgMode] || '#FFFFFF';
    const initials =
      rawName
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0].toUpperCase())
        .join('') || 'CP';

    return {
      rawName,
      displayName,
      rawRole,
      rawEmail,
      rawPhone,
      rawSite,
      rawAddress,
      preset,
      cardBg,
      initials,
    };
  }

  function updatePhotoThumb() {
    if (!emPhotoThumb) return;
    if (uploadedPhotoDataUrl) {
      emPhotoThumb.innerHTML = `<img src="${uploadedPhotoDataUrl}" alt="" />`;
      if (emPhotoRemoveBtn) emPhotoRemoveBtn.hidden = false;
    } else {
      const preset = SIG_PRESETS[emPreset] || SIG_PRESETS.f2;
      const previewUrl = getEmblemDataUrl(preset.ink, preset.accent);
      emPhotoThumb.innerHTML = `<img src="${previewUrl}" alt="" style="object-fit:contain;padding:4px;" />`;
      if (emPhotoRemoveBtn) emPhotoRemoveBtn.hidden = true;
    }
  }

  function buildEmailSignature() {
    const s = getSigState();
    const { ink, accent, soft, border } = s.preset;
    const safeName = escapeSigHtml(s.displayName);
    const safeRole = escapeSigHtml(s.rawRole);
    const safeEmail = escapeSigHtml(s.rawEmail);
    const safePhone = escapeSigHtml(s.rawPhone);
    const safeAddress = escapeSigHtml(s.rawAddress);

    const phoneDigits = s.rawPhone.replace(/\D+/g, '');
    const waHref = phoneDigits.length >= 8 ? `https://wa.me/${phoneDigits}` : '';
    const siteHref = sanitizeSigUrl(s.rawSite);
    const safeSiteDisplay = escapeSigHtml(s.rawSite.replace(/^https?:\/\//i, '').replace(/\/+$/, ''));

    const contacts = [];
    if (safeEmail) {
      contacts.push({
        kind: 'mail',
        icon: getSigIconPng('mail', ink),
        accentIcon: getSigIconPng('mail', accent),
        html: `<a href="mailto:${safeEmail}" style="color:${ink};text-decoration:none;">${safeEmail}</a>`,
      });
    }
    if (safePhone) {
      contacts.push({
        kind: 'phone',
        icon: getSigIconPng('phone', ink),
        accentIcon: getSigIconPng('phone', accent),
        html: waHref
          ? `<a href="${escapeSigHtml(waHref)}" style="color:${ink};text-decoration:none;" target="_blank" rel="noopener noreferrer">${safePhone}</a>`
          : `<span style="color:${ink};">${safePhone}</span>`,
      });
    }
    if (safeSiteDisplay && siteHref) {
      contacts.push({
        kind: 'globe',
        icon: getSigIconPng('globe', ink),
        accentIcon: getSigIconPng('globe', accent),
        html: `<a href="${escapeSigHtml(siteHref)}" style="color:${ink};text-decoration:none;font-weight:600;" target="_blank" rel="noopener noreferrer">${safeSiteDisplay}</a>`,
      });
    }
    if (safeAddress) {
      contacts.push({
        kind: 'pin',
        icon: getSigIconPng('pin', ink),
        accentIcon: getSigIconPng('pin', accent),
        html: `<span style="color:${ink};">${safeAddress}</span>`,
      });
    }

    const bgCss = s.cardBg === 'transparent' ? 'transparent' : s.cardBg;
    const isCircle = emLayout === 'bento' || emLayout === 'duotone';
    const visualUrl = getVisualDataUrl(s, isCircle);
    const visualAlt = emVisualMode === 'photo' ? escapeSigHtml(s.rawName) : '';
    const avatarRadius = isCircle ? '999px' : '14px';

    let html = '';

    if (emLayout === 'bento') {
      // Layout 1: Modern 2-Row Bento Card (Top Identity Header + 2x2 Contact Grid)
      const headerBg = s.cardBg === 'transparent' ? 'transparent' : soft;
      const cellBorder = s.cardBg === 'transparent' ? 'rgba(15,23,42,0.12)' : border;
      const gridRows = [];
      for (let i = 0; i < contacts.length; i += 2) {
        const leftItem = contacts[i];
        const rightItem = contacts[i + 1];
        const renderCell = (item) =>
          item
            ? `<td style="padding:5px 18px 5px 0;vertical-align:middle;"><table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td style="width:22px;vertical-align:middle;padding-right:8px;"><img src="${item.accentIcon}" alt="" width="20" height="20" style="display:block;width:20px;height:20px;border:0;" /></td><td style="vertical-align:middle;font-size:13px;line-height:1.35;color:${ink};white-space:nowrap;">${item.html}</td></tr></table></td>`
            : '<td></td>';
        gridRows.push(`<tr>${renderCell(leftItem)}${renderCell(rightItem)}</tr>`);
      }

      html = `<table cellpadding="0" cellspacing="0" border="0" style="background-color:${bgCss};font-family:'Plus Jakarta Sans','DM Sans',Arial,Helvetica,sans-serif;color:${ink};border-collapse:collapse;border:1px solid ${cellBorder};">
  <tr>
    <td style="background-color:${headerBg};padding:18px 24px;border-bottom:2px solid ${accent};">
      <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
        <tr>
          <td style="vertical-align:middle;padding-right:16px;">
            <img src="${visualUrl}" alt="${visualAlt}" width="68" height="68" style="display:block;width:68px;height:68px;border-radius:${avatarRadius};object-fit:cover;border:2px solid ${accent};" />
          </td>
          <td style="vertical-align:middle;">
            <div style="font-size:19px;font-weight:700;letter-spacing:0.02em;color:${ink};line-height:1.2;">${safeName}</div>
            ${safeRole ? `<div style="margin-top:4px;font-size:13.5px;font-weight:600;color:${accent};line-height:1.3;">${safeRole}</div>` : ''}
          </td>
        </tr>
      </table>
    </td>
  </tr>
  ${contacts.length ? `<tr><td style="padding:14px 24px;"><table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">${gridRows.join('')}</table></td></tr>` : ''}
</table>`;
    } else if (emLayout === 'faixa') {
      // Layout 2: Sleek Vertical Accent Ribbon + Left Avatar + Hairline Rule
      const contactRowsHtml = contacts
        .map(
          (c) =>
            `<tr><td style="padding:3px 0;"><table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td style="width:22px;vertical-align:middle;padding-right:9px;"><img src="${c.accentIcon}" alt="" width="19" height="19" style="display:block;width:19px;height:19px;border:0;" /></td><td style="vertical-align:middle;font-size:13.5px;line-height:1.35;color:${ink};">${c.html}</td></tr></table></td></tr>`
        )
        .join('');

      html = `<table cellpadding="0" cellspacing="0" border="0" style="background-color:${bgCss};font-family:'Plus Jakarta Sans','DM Sans',Arial,Helvetica,sans-serif;color:${ink};border-collapse:collapse;">
  <tr>
    <td style="width:6px;background-color:${accent};font-size:0;line-height:0;">&nbsp;</td>
    <td style="padding:22px 26px 22px 20px;">
      <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
        <tr>
          <td style="vertical-align:top;padding-right:18px;">
            <img src="${visualUrl}" alt="${visualAlt}" width="92" height="92" style="display:block;width:92px;height:92px;border-radius:16px;object-fit:cover;border:0;" />
          </td>
          <td style="vertical-align:top;">
            <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr><td style="font-size:19px;font-weight:700;color:${ink};line-height:1.2;">${safeName}</td></tr>
              ${safeRole ? `<tr><td style="padding:3px 0 8px 0;font-size:13.5px;font-weight:600;color:${accent};line-height:1.3;">${safeRole}</td></tr>` : ''}
              <tr><td style="padding-bottom:8px;"><div style="width:42px;height:2px;background-color:${accent};font-size:0;line-height:0;">&nbsp;</div></td></tr>
              ${contactRowsHtml}
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
    } else if (emLayout === 'duotone') {
      // Layout 3: Bold Dark Executive Banner + Clean Contact Strip
      const gridRows = [];
      for (let i = 0; i < contacts.length; i += 2) {
        const leftItem = contacts[i];
        const rightItem = contacts[i + 1];
        const renderCell = (item) =>
          item
            ? `<td style="padding:5px 20px 5px 0;vertical-align:middle;"><table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td style="width:22px;vertical-align:middle;padding-right:8px;"><img src="${item.icon}" alt="" width="20" height="20" style="display:block;width:20px;height:20px;border:0;" /></td><td style="vertical-align:middle;font-size:13px;line-height:1.35;color:${ink};white-space:nowrap;">${item.html}</td></tr></table></td>`
            : '<td></td>';
        gridRows.push(`<tr>${renderCell(leftItem)}${renderCell(rightItem)}</tr>`);
      }

      html = `<table cellpadding="0" cellspacing="0" border="0" style="background-color:${bgCss};font-family:'Plus Jakarta Sans','DM Sans',Arial,Helvetica,sans-serif;color:${ink};border-collapse:collapse;">
  <tr>
    <td style="background-color:${ink};padding:18px 24px;">
      <table cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="vertical-align:middle;padding-right:20px;">
            <div style="font-size:19px;font-weight:700;letter-spacing:0.03em;color:#FFFFFF;line-height:1.2;">${safeName}</div>
            ${safeRole ? `<div style="margin-top:4px;font-size:13.5px;font-weight:600;color:${accent};line-height:1.3;">${safeRole}</div>` : ''}
          </td>
          <td style="vertical-align:middle;text-align:right;width:68px;">
            <img src="${visualUrl}" alt="${visualAlt}" width="64" height="64" style="display:block;width:64px;height:64px;border-radius:999px;object-fit:cover;border:2px solid #FFFFFF;" />
          </td>
        </tr>
      </table>
    </td>
  </tr>
  ${contacts.length ? `<tr><td style="padding:14px 24px;border-top:3px solid ${accent};"><table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">${gridRows.join('')}</table></td></tr>` : ''}
</table>`;
    } else {
      // Layout 4: Editorial Split (Square Visual Left + Stacked Contact Rows)
      const contactRowsHtml = contacts
        .map(
          (c) =>
            `<tr><td style="padding:3px 0;"><table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td style="width:24px;vertical-align:middle;padding-right:10px;"><img src="${c.icon}" alt="" width="21" height="21" style="display:block;width:21px;height:21px;border:0;" /></td><td style="vertical-align:middle;font-size:13.5px;line-height:1.35;color:${ink};">${c.html}</td></tr></table></td></tr>`
        )
        .join('');

      html = `<table cellpadding="0" cellspacing="0" border="0" style="background-color:${bgCss};font-family:'Plus Jakarta Sans','DM Sans',Arial,Helvetica,sans-serif;color:${ink};border-collapse:collapse;">
  <tr>
    <td style="padding:24px 26px;">
      <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
        <tr>
          <td style="vertical-align:middle;padding-right:22px;">
            <img src="${visualUrl}" alt="${visualAlt}" width="118" height="118" style="display:block;width:118px;height:118px;border-radius:16px;object-fit:cover;border:0;" />
          </td>
          <td style="vertical-align:middle;">
            <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr><td style="font-size:20px;font-weight:700;letter-spacing:0.03em;color:${ink};line-height:1.2;">${safeName}</td></tr>
              ${safeRole ? `<tr><td style="padding:3px 0 10px 0;font-size:14.5px;font-weight:500;color:${accent};line-height:1.3;">${safeRole}</td></tr>` : '<tr><td style="height:8px;"></td></tr>'}
              ${contactRowsHtml}
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
    }

    lastEmailHtml = html;
    lastEmailPlain = [
      s.displayName,
      s.rawRole,
      s.rawEmail,
      s.rawPhone,
      s.rawSite,
      s.rawAddress,
    ]
      .filter(Boolean)
      .join('\n');

    if (emPreview) {
      emPreview.innerHTML = html;
    }
    if (emPreviewFrame) {
      emPreviewFrame.dataset.bg = emBgMode;
    }
    updatePhotoThumb();
  }

  function drawCanvasVisual(octx, x, y, size, radius, s, borderColor) {
    octx.save();
    drawRoundedRectPath(octx, x, y, size, size, radius);
    octx.clip();

    if (emVisualMode === 'photo' && uploadedPhotoImg) {
      const iw = uploadedPhotoImg.naturalWidth || uploadedPhotoImg.width;
      const ih = uploadedPhotoImg.naturalHeight || uploadedPhotoImg.height;
      const side = Math.min(iw, ih);
      const sx = (iw - side) / 2;
      const sy = (ih - side) / 2;
      octx.drawImage(uploadedPhotoImg, sx, sy, side, side, x, y, size, size);
    } else if (emVisualMode === 'initials') {
      octx.fillStyle = s.preset.ink;
      octx.fillRect(x, y, size, size);
      octx.fillStyle = '#FFFFFF';
      octx.font = `700 ${Math.round(size * 0.38)}px "Plus Jakarta Sans", Arial, sans-serif`;
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillText(s.initials, x + size / 2, y + size / 2 + 2);
      octx.textAlign = 'left';
    } else {
      drawStudioMark(octx, x, y, size, s.preset.ink, s.preset.accent);
    }
    octx.restore();

    if (borderColor) {
      octx.save();
      drawRoundedRectPath(octx, x, y, size, size, radius);
      octx.strokeStyle = borderColor;
      octx.lineWidth = 4;
      octx.stroke();
      octx.restore();
    }
  }

  function renderEmailCardCanvas() {
    const s = getSigState();
    const { ink, accent, soft, border } = s.preset;
    const items = [];
    if (s.rawEmail) items.push({ kind: 'mail', text: s.rawEmail });
    if (s.rawPhone) items.push({ kind: 'phone', text: s.rawPhone });
    if (s.rawSite) {
      items.push({
        kind: 'globe',
        text: s.rawSite.replace(/^https?:\/\//i, '').replace(/\/+$/, ''),
      });
    }
    if (s.rawAddress) items.push({ kind: 'pin', text: s.rawAddress });

    const measureCanvas = document.createElement('canvas');
    const mctx = measureCanvas.getContext('2d');

    const out = document.createElement('canvas');
    const octx = out.getContext('2d');

    if (emLayout === 'bento' || emLayout === 'duotone') {
      const padX = 56;
      const headerH = 196;
      const avatarSize = 132;
      mctx.font = '700 40px "Plus Jakarta Sans", Arial, sans-serif';
      const nameW = mctx.measureText(s.displayName).width;
      mctx.font = '600 28px "Plus Jakarta Sans", Arial, sans-serif';
      const roleW = s.rawRole ? mctx.measureText(s.rawRole).width : 0;
      const headerTextW = Math.max(nameW, roleW);

      mctx.font = '400 26px "Plus Jakarta Sans", Arial, sans-serif';
      let col1W = 0;
      let col2W = 0;
      items.forEach((item, idx) => {
        const w = 48 + mctx.measureText(item.text).width;
        if (idx % 2 === 0) col1W = Math.max(col1W, w);
        else col2W = Math.max(col2W, w);
      });

      const gridRowCount = Math.ceil(items.length / 2);
      const gridH = gridRowCount > 0 ? 44 + gridRowCount * 54 + 34 : 0;
      const minWFromHeader = padX * 2 + avatarSize + 36 + headerTextW;
      const minWFromGrid = padX * 2 + col1W + (col2W > 0 ? 52 + col2W : 0);
      const width = Math.max(1080, Math.ceil(Math.max(minWFromHeader, minWFromGrid)));
      const height = headerH + gridH;

      out.width = width;
      out.height = height;

      if (s.cardBg !== 'transparent') {
        octx.fillStyle = s.cardBg;
        octx.fillRect(0, 0, width, height);
      }

      if (emLayout === 'bento') {
        if (s.cardBg !== 'transparent') {
          octx.fillStyle = soft;
          octx.fillRect(0, 0, width, headerH);
        }
        octx.fillStyle = accent;
        octx.fillRect(0, headerH - 4, width, 4);

        const avY = Math.round((headerH - avatarSize) / 2);
        drawCanvasVisual(octx, padX, avY, avatarSize, avatarSize / 2, s, accent);

        const textX = padX + avatarSize + 32;
        octx.textAlign = 'left';
        octx.textBaseline = 'middle';
        octx.fillStyle = ink;
        octx.font = '700 40px "Plus Jakarta Sans", Arial, sans-serif';
        octx.fillText(s.displayName, textX, s.rawRole ? headerH / 2 - 20 : headerH / 2);
        if (s.rawRole) {
          octx.fillStyle = accent;
          octx.font = '600 28px "Plus Jakarta Sans", Arial, sans-serif';
          octx.fillText(s.rawRole, textX, headerH / 2 + 24);
        }
      } else {
        // duotone dark header
        octx.fillStyle = ink;
        octx.fillRect(0, 0, width, headerH);
        octx.fillStyle = accent;
        octx.fillRect(0, headerH, width, 6);

        const avX = width - padX - avatarSize;
        const avY = Math.round((headerH - avatarSize) / 2);
        drawCanvasVisual(octx, avX, avY, avatarSize, avatarSize / 2, s, '#FFFFFF');

        octx.textAlign = 'left';
        octx.textBaseline = 'middle';
        octx.fillStyle = '#FFFFFF';
        octx.font = '700 40px "Plus Jakarta Sans", Arial, sans-serif';
        octx.fillText(s.displayName, padX, s.rawRole ? headerH / 2 - 20 : headerH / 2);
        if (s.rawRole) {
          octx.fillStyle = accent;
          octx.font = '600 28px "Plus Jakarta Sans", Arial, sans-serif';
          octx.fillText(s.rawRole, padX, headerH / 2 + 24);
        }
      }

      const col2X = padX + col1W + 52;
      const iconSize = 36;
      const badgeColor = emLayout === 'bento' ? accent : ink;
      items.forEach((item, idx) => {
        const row = Math.floor(idx / 2);
        const col = idx % 2;
        const cx = col === 0 ? padX : col2X;
        const cy = headerH + 56 + row * 54;
        drawContactVectorIcon(octx, item.kind, cx, cy - iconSize / 2, iconSize, badgeColor);
        octx.fillStyle = ink;
        octx.font = '400 26px "Plus Jakarta Sans", Arial, sans-serif';
        octx.fillText(item.text, cx + iconSize + 16, cy + 1);
      });

      if (s.cardBg !== 'transparent' && emLayout === 'bento') {
        octx.strokeStyle = border;
        octx.lineWidth = 2;
        octx.strokeRect(1, 1, width - 2, height - 2);
      }
      return out;
    }

    // Faixa Lateral or Editorial Split
    const isRibbon = emLayout === 'faixa';
    const padX = isRibbon ? 72 : 64;
    const padY = 56;
    const boxSize = isRibbon ? 196 : 244;
    const textColX = padX + boxSize + 44;

    mctx.font = '700 42px "Plus Jakarta Sans", Arial, sans-serif';
    let maxTextWidth = mctx.measureText(s.displayName).width;
    mctx.font = '500 30px "Plus Jakarta Sans", Arial, sans-serif';
    if (s.rawRole) maxTextWidth = Math.max(maxTextWidth, mctx.measureText(s.rawRole).width);
    mctx.font = '400 27px "Plus Jakarta Sans", Arial, sans-serif';
    for (const item of items) {
      maxTextWidth = Math.max(maxTextWidth, 54 + mctx.measureText(item.text).width);
    }

    const minRightHeight =
      (s.rawRole ? 98 : 56) + (isRibbon ? 24 : 0) + items.length * 48;
    const contentHeight = Math.max(boxSize, minRightHeight);
    const width = Math.max(1140, Math.ceil(textColX + maxTextWidth + 64));
    const height = Math.max(400, Math.ceil(contentHeight + padY * 2));

    out.width = width;
    out.height = height;

    if (s.cardBg !== 'transparent') {
      octx.fillStyle = s.cardBg;
      octx.fillRect(0, 0, width, height);
    }

    if (isRibbon) {
      octx.fillStyle = accent;
      octx.fillRect(0, 0, 14, height);
    }

    const visualY = isRibbon ? padY + 6 : Math.round((height - boxSize) / 2);
    drawCanvasVisual(octx, padX, visualY, boxSize, 30, s, null);

    let cursorY = Math.round((height - minRightHeight) / 2) + 22;
    octx.textAlign = 'left';
    octx.textBaseline = 'middle';
    octx.fillStyle = ink;
    octx.font = '700 42px "Plus Jakarta Sans", Arial, sans-serif';
    octx.fillText(s.displayName, textColX, cursorY);

    if (s.rawRole) {
      cursorY += 44;
      octx.fillStyle = accent;
      octx.font = '500 30px "Plus Jakarta Sans", Arial, sans-serif';
      octx.fillText(s.rawRole, textColX, cursorY);
      cursorY += 34;
    } else {
      cursorY += 38;
    }

    if (isRibbon) {
      octx.fillStyle = accent;
      octx.fillRect(textColX, cursorY - 12, 86, 4);
      cursorY += 22;
    } else {
      cursorY += 10;
    }

    const iconSize = 34;
    const badgeColor = isRibbon ? accent : ink;
    for (const item of items) {
      drawContactVectorIcon(octx, item.kind, textColX, cursorY - iconSize / 2, iconSize, badgeColor);
      octx.fillStyle = ink;
      octx.font = '400 27px "Plus Jakarta Sans", Arial, sans-serif';
      octx.fillText(item.text, textColX + iconSize + 16, cursorY + 1);
      cursorY += 48;
    }

    return out;
  }

  [emName, emRole, emEmail, emPhone, emSite, emAddress].forEach((el) => {
    el?.addEventListener('input', buildEmailSignature);
  });

  emUppercase?.addEventListener('change', buildEmailSignature);

  emLayoutBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      emLayout = btn.dataset.sigEmLayout || 'bento';
      emLayoutBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      buildEmailSignature();
    });
  });

  emPresetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      emPreset = btn.dataset.sigEmPreset || 'f2';
      emPresetBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      buildEmailSignature();
    });
  });

  emBgBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      emBgMode = btn.dataset.sigEmBg || 'white';
      emBgBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      buildEmailSignature();
    });
  });

  emVisualBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.sigEmVisual || 'emblem';
      if (next === 'photo' && !uploadedPhotoDataUrl) {
        emPhotoInput?.click();
        return;
      }
      emVisualMode = next;
      emVisualBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      buildEmailSignature();
    });
  });

  emPhotoBtn?.addEventListener('click', () => {
    emPhotoInput?.click();
  });

  emPhotoInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (emPhotoErr) emPhotoErr.hidden = true;

    if (!file.type || !file.type.startsWith('image/')) {
      if (emPhotoErr) {
        emPhotoErr.textContent = M.assinatura.errPhotoType;
        emPhotoErr.hidden = false;
      }
      emPhotoInput.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      if (emPhotoErr) {
        emPhotoErr.textContent = M.assinatura.errPhotoSize;
        emPhotoErr.hidden = false;
      }
      emPhotoInput.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const crop = document.createElement('canvas');
        crop.width = 320;
        crop.height = 320;
        const cctx = crop.getContext('2d');
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        cctx.drawImage(img, sx, sy, side, side, 0, 0, 320, 320);

        uploadedPhotoDataUrl = crop.toDataURL('image/png');
        uploadedPhotoImg = img;
        emVisualMode = 'photo';
        emVisualBtns.forEach((b) =>
          b.setAttribute('aria-pressed', String(b.dataset.sigEmVisual === 'photo'))
        );
        buildEmailSignature();
        showToast(M.assinatura.photoReady);
      };
      img.onerror = () => {
        if (emPhotoErr) {
          emPhotoErr.textContent = M.assinatura.errPhotoType;
          emPhotoErr.hidden = false;
        }
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });

  emPhotoRemoveBtn?.addEventListener('click', () => {
    uploadedPhotoDataUrl = '';
    uploadedPhotoImg = null;
    if (emPhotoInput) emPhotoInput.value = '';
    if (emPhotoErr) emPhotoErr.hidden = true;
    emVisualMode = 'emblem';
    emVisualBtns.forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.sigEmVisual === 'emblem'))
    );
    buildEmailSignature();
    showToast(M.assinatura.photoRemoved);
  });

  emDlPngBtn?.addEventListener('click', async () => {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
        // Proceed with fallback font
      }
    }
    const cardCanvas = renderEmailCardCanvas();
    const link = document.createElement('a');
    link.download = 'assinatura-email.png';
    link.href = cardCanvas.toDataURL('image/png');
    link.click();
    showToast(M.assinatura.dlCardSuccess);
  });

  emCopyRichBtn?.addEventListener('click', async () => {
    if (!lastEmailHtml) return;
    try {
      if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
        await navigator.clipboard.write([
          new ClipboardItem({
            'text/html': new Blob([lastEmailHtml], { type: 'text/html' }),
            'text/plain': new Blob([lastEmailPlain], { type: 'text/plain' }),
          }),
        ]);
        showToast(M.assinatura.copyEmailSuccess);
        return;
      }
      throw new Error('ClipboardItem unavailable');
    } catch {
      try {
        const range = document.createRange();
        range.selectNodeContents(emPreview);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        document.execCommand('copy');
        sel.removeAllRanges();
        showToast(M.assinatura.copyEmailSuccess);
      } catch {
        showToast(M.copyErr, 'error');
      }
    }
  });

  emCopyHtmlBtn?.addEventListener('click', async () => {
    if (!lastEmailHtml) return;
    try {
      await navigator.clipboard.writeText(lastEmailHtml);
      showToast(M.assinatura.copyHtmlSuccess);
    } catch {
      showToast(M.copyErr, 'error');
    }
  });

  emResetBtn?.addEventListener('click', () => {
    if (emName) emName.value = M.assinatura.defaultName;
    if (emUppercase) emUppercase.checked = false;
    if (emRole) emRole.value = M.assinatura.defaultRole;
    if (emEmail) emEmail.value = M.assinatura.defaultEmail;
    if (emPhone) emPhone.value = M.assinatura.defaultPhone;
    if (emSite) emSite.value = M.assinatura.defaultSite;
    if (emAddress) emAddress.value = M.assinatura.defaultAddress;
    uploadedPhotoDataUrl = '';
    uploadedPhotoImg = null;
    if (emPhotoInput) emPhotoInput.value = '';
    if (emPhotoErr) emPhotoErr.hidden = true;
    emLayout = 'bento';
    emPreset = 'f2';
    emBgMode = 'white';
    emVisualMode = 'emblem';
    emLayoutBtns.forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.sigEmLayout === 'bento'))
    );
    emPresetBtns.forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.sigEmPreset === 'f2'))
    );
    emBgBtns.forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.sigEmBg === 'white'))
    );
    emVisualBtns.forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.sigEmVisual === 'emblem'))
    );
    buildEmailSignature();
    showToast(M.assinatura.cleared);
  });

  if (emName && !emName.value) emName.value = M.assinatura.defaultName;
  if (emRole && !emRole.value) emRole.value = M.assinatura.defaultRole;
  if (emEmail && !emEmail.value) emEmail.value = M.assinatura.defaultEmail;
  if (emPhone && !emPhone.value) emPhone.value = M.assinatura.defaultPhone;
  if (emSite && !emSite.value) emSite.value = M.assinatura.defaultSite;
  if (emAddress && !emAddress.value) emAddress.value = M.assinatura.defaultAddress;
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(buildEmailSignature);
  }
  buildEmailSignature();
}

/* ------------------------------------------------------------
   BOOTSTRAP POR PÁGINA
   ------------------------------------------------------------ */
initLanguageSwitcher();
initThemeToggle();
initConnectivityBadge();
initPWA();

const page = document.body.dataset.cpPage;

if (page === 'rateio') setupRateio();
if (page === 'mood') setupMood();
if (page === 'lasttime') setupLastTime();
if (page === 'porcentagem') setupPorcentagem();
if (page === 'juros') setupJuros();
if (page === 'idade') setupIdade();
if (page === 'gerador-times') setupGeradorTimes();
if (page === 'gerador-orcamento') setupGeradorOrcamento();
if (page === 'calculadora-imc') setupCalculadoraImc();
if (page === 'link-whatsapp') setupLinkWhatsapp();
if (page === 'gerador-recibo') setupGeradorRecibo();
if (page === 'margem-lucro') setupMargemLucro();
if (page === 'gerador-assinatura') setupGeradorAssinatura();

// Os apps 100% em memória NÃO inicializam nem gravam no PGlite.
const PGLITE_PAGES = new Set([
  'hub',
  'rateio',
  'mood',
  'lasttime',
  'porcentagem',
  'juros',
  'idade',
]);

if (PGLITE_PAGES.has(page)) {
  const scheduleIdle = window.requestIdleCallback
    ? (cb) => window.requestIdleCallback(cb, { timeout: 1500 })
    : (cb) => setTimeout(cb, 150);

  scheduleIdle(() => {
    initDatabase();
  });
}

