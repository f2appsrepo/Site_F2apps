import React, { createContext, useContext } from 'react';
import { SiteLocale, detectLocaleFromPath } from './locale';

export interface SiteDictionary {
  locale: SiteLocale;
  nav: {
    mainLabel: string;
    mobileLabel: string;
    logoAria: string;
    links: {
      sobre: string;
      fundadores: string;
      solucoes: string;
      produtos: string;
      caixaPratica: string;
    };
    ctaDesktop: string;
    ctaMobile: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    simHeaderTitle: string;
    simHeaderSubtitle: string;
    simTabsAria: string;
    scenarios: Array<{
      id: string;
      label: string;
      title: string;
      incoming: string;
      outgoing: string;
      summaryTitle: string;
      summaryDetail: string;
      time: string;
    }>;
  };
  about: {
    eyebrow: string;
    title: string;
    logoAlt: string;
    pillars: Array<{
      index: string;
      title: string;
      description: string;
    }>;
    paragraphs: string[];
    highlightQuote: string;
  };
  founders: {
    eyebrow: string;
    title: string;
    intro: string;
    cta: string;
    items: Array<{
      name: string;
      role: string;
      bio: string;
      photo: string;
    }>;
  };
  solutions: {
    eyebrow: string;
    title: string;
    intro1: string;
    intro2: string;
    cards: Array<{
      index: string;
      title: string;
      description: string;
      highlights: string[];
    }>;
  };
  useCases: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      index: string;
      segment: string;
      title: string;
      description: string;
      solutionHref: string;
      solutionCta: string;
      toolHref: string;
      toolLabel: string;
    }>;
  };
  products: {
    eyebrow: string;
    title: string;
    subtitle: string;
    psai: {
      tag: string;
      description1: string;
      description2: string;
      cta: string;
      listHeading: string;
      features: string[];
      modalSubtitle: string;
      modalTitle: string;
      modalBody: string;
      modalListTitle: string;
      modalEmailLabel: string;
      modalEmailPlaceholder: string;
      modalSubmit: string;
      modalSuccessPrefix: string;
      modalSuccessSuffix: string;
      closeLabel: string;
    };
    caixa: {
      tag: string;
      tagline: string;
      description: string;
      tools: Array<{ label: string; detail: string }>;
      audience: string;
      ctaOpen: string;
      ctaDetails: string;
      modalSubtitle: string;
      modalDescription: string;
      modalCtaOpen: string;
      modalEmailLabel: string;
      modalEmailPlaceholder: string;
      modalSubmit: string;
      modalSuccessPrefix: string;
      modalSuccessSuffix: string;
    };
    minibio: {
      tag: string;
      description: string;
      bullets: string[];
      cta: string;
      modalBody: string;
      modalEmailLabel: string;
      modalEmailPlaceholder: string;
      modalSubmit: string;
      modalSuccessPrefix: string;
      modalSuccessSuffix: string;
    };
    emailError: string;
  };
  benefits: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      index: string;
      title: string;
      description: string;
    }>;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    socialMeta: string;
    successTitle: string;
    successThanks: string;
    successAbout: string;
    successReply: string;
    sendAnother: string;
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    contactLabel: string;
    contactPlaceholder: string;
    contactError: string;
    interestLabel: string;
    interests: string[];
    messageLabel: string;
    messagePlaceholder: string;
    messageError: string;
    submit: string;
  };
  footer: {
    backToTopAria: string;
    linksAria: string;
    rights: string;
    links: {
      sobre: string;
      fundadores: string;
      solucoes: string;
      produtos: string;
      beneficios: string;
    };
  };
}

const PT_DICTIONARY: SiteDictionary = {
  locale: 'pt',
  nav: {
    mainLabel: 'Navegação principal',
    mobileLabel: 'Menu móvel',
    logoAria: 'F2 APPS - Início',
    links: {
      sobre: 'Sobre',
      fundadores: 'Fundadores',
      solucoes: 'Soluções',
      produtos: 'Produtos',
      caixaPratica: 'CaixaPrática',
    },
    ctaDesktop: 'Tirar dúvidas',
    ctaMobile: 'Tirar minhas dúvidas',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    languageLabel: 'Idioma',
  },
  hero: {
    eyebrow: 'Soluções para negócios',
    title: 'Micro e Macro soluções para o dia a dia',
    description:
      'Desenvolvemos sistemas prontos com inteligência artificial integrados ao WhatsApp, focados em automatizar atendimentos, otimizar processos e aumentar a produtividade de empresas e profissionais. Nossas soluções ajudam a reduzir tarefas operacionais, melhorar a comunicação com clientes e gerar mais eficiência no dia a dia do seu negócio.',
    ctaPrimary: 'Conheça nossas soluções',
    ctaSecondary: 'Explorar produtos',
    simHeaderTitle: 'Fluxo integrado ao WhatsApp',
    simHeaderSubtitle: 'Rotina organizada sem sistemas complexos',
    simTabsAria: 'Exemplos de automação no WhatsApp',
    scenarios: [
      {
        id: 'agendamentos',
        label: 'Agendamentos',
        title: 'Organização automática de horários',
        incoming: 'Olá, gostaria de remarcar meu horário de quinta para sexta às 15h.',
        outgoing:
          'Horário atualizado para sexta-feira, 15h00. Agenda sincronizada e registro salvo no controle de atendimentos.',
        summaryTitle: 'Compromisso confirmado',
        summaryDetail: 'Sexta-feira · 15:00 · Lembrete automático ativo',
        time: '09:42',
      },
      {
        id: 'confirmacoes',
        label: 'Confirmações',
        title: 'Redução de faltas e esquecimentos',
        incoming: 'Confirmado! Estarei presente na sessão de amanhã às 10h.',
        outgoing:
          'Presença confirmada com sucesso. Seu atendimento de amanhã às 10h00 está garantido no painel diário.',
        summaryTitle: 'Taxa de comparecimento',
        summaryDetail: 'Confirmação automática enviada 24h antes',
        time: '14:15',
      },
      {
        id: 'financeiro',
        label: 'Financeiro',
        title: 'Clareza sobre atendimentos e ganhos',
        incoming: 'Resumo semanal dos meus atendimentos e faturamento.',
        outgoing:
          'Nesta semana foram 24 atendimentos realizados, 2 faltas registradas e receita consolidada de R$ 4.320,00.',
        summaryTitle: 'Desempenho do período',
        summaryDetail: '24 atendimentos · Controle financeiro em dia',
        time: '18:05',
      },
    ],
  },
  about: {
    eyebrow: 'Sobre Nós',
    title: 'Quem é a F2 APPS',
    logoAlt: 'Logotipo F2 APPS — Soluções para Negócios',
    pillars: [
      {
        index: '01.',
        title: 'Organização de agendamentos',
        description:
          'Gerencie compromissos, envie confirmações automáticas e evite esquecimentos no dia a dia.',
      },
      {
        index: '02.',
        title: 'Padronização e controle',
        description:
          'Estruture mensagens e acompanhe cada atendimento realizado sem depender de sistemas complexos.',
      },
      {
        index: '03.',
        title: 'Desempenho financeiro',
        description:
          'Entenda quanto está ganhando, quantos atendimentos foram realizados e sua produtividade no período.',
      },
    ],
    paragraphs: [
      'A F2 APPS é uma empresa especializada em organização de rotina profissional pelo WhatsApp, criando soluções práticas para quem utiliza o aplicativo no dia a dia para trabalhar. Nosso foco não é apenas atendimento automatizado, e sim ajudar profissionais a organizar seus agendamentos, padronizar mensagens, controlar atendimentos e acompanhar seus resultados diretamente pelo WhatsApp.',
      'Com nossas soluções, é possível gerenciar compromissos, enviar confirmações automáticas, evitar esquecimentos e ter mais controle sobre a rotina, de forma simples e acessível.',
      'Também ajudamos profissionais a acompanhar seu desempenho financeiro, entendendo quanto estão ganhando, quantos atendimentos foram realizados e como está a produtividade no período.',
      'Acreditamos que o WhatsApp pode ser uma ferramenta completa de trabalho. Por isso, desenvolvemos estruturas que ajudam a organizar tarefas, otimizar o tempo e melhorar a gestão do dia a dia profissional, sem necessidade de sistemas complexos.',
    ],
    highlightQuote:
      'Nosso objetivo é transformar o WhatsApp em uma ferramenta de organização, permitindo que profissionais tenham mais controle, clareza e eficiência na sua rotina.',
  },
  founders: {
    eyebrow: 'Origem e Liderança',
    title: 'O que é F2?',
    intro:
      'O nome F2 nasce da história dos fundadores Felipe Fortunato e André Fortunato. Representa a união de dois Fortunatos com uma visão em comum: desenvolver soluções digitais com inteligência artificial para automatizar processos e facilitar a rotina de empresas e profissionais.',
    cta: 'Tirar minhas dúvidas',
    items: [
      {
        name: 'Felipe Fortunato',
        role: 'Direção de Negócios e Design',
        bio: 'Empreendedor e Analista de Marketing Sênior, com graduação em Administração e pós-graduação em Marketing. Responsável pela estratégia de mercado, gestão comercial e direção de UX/UI, integrando a identidade visual à eficácia das nossas soluções.',
        photo: '/assets/aistudio/Felipe_Fortunato_0e31a3f5.png',
      },
      {
        name: 'André Fortunato',
        role: 'Tecnologia e Desenvolvimento',
        bio: 'Analista de Sistemas, graduado em Análise de Sistemas e pós-graduado em Banco de Dados, com 27 anos de experiência na USP. Responsável pela base tecnológica e pelo desenvolvimento das soluções da F2 APPS.',
        photo: '/assets/aistudio/Andr__Fortunato_SEM_fundo_56d0e9bb.png',
      },
    ],
  },
  solutions: {
    eyebrow: 'Nossas Soluções',
    title: 'O que desenvolvemos',
    intro1:
      'Desenvolvemos soluções dentro do WhatsApp para profissões e profissionais com inteligência artificial, focadas em automação de atendimento, organização de clientes e aumento de produtividade.',
    intro2:
      'Cada solução da F2 APPS é criada a partir de necessidades reais do mercado, entregando ferramentas que ajudam empresas a responder clientes automaticamente, organizar informações e melhorar seus resultados de forma simples e eficiente.',
    cards: [
      {
        index: '01.',
        title: 'Sistemas de Gestão',
        description:
          'Plataformas completas dentro do WhatsApp para organizar e acelerar as operações do seu negócio com clareza e eficiência.',
        highlights: [
          'Centralização de agenda e clientes no WhatsApp',
          'Acompanhamento de atendimentos realizados e faltas',
          'Controle financeiro simplificado por período',
        ],
      },
      {
        index: '02.',
        title: 'Soluções para Operações',
        description:
          'Nossas soluções são desenhadas para otimizar os processos internos da sua empresa, unindo tecnologia e automação em fluxos simples e acessíveis.',
        highlights: [
          'Confirmações automáticas para evitar esquecimentos',
          'Padronização de mensagens e respostas rápidas',
          'Redução imediata de tarefas operacionais manuais',
        ],
      },
    ],
  },
  useCases: {
    eyebrow: 'Casos de Uso por Segmento',
    title: 'Como empresas aplicam nossas soluções no WhatsApp',
    subtitle:
      'Veja fluxos práticos desenhados para reduzir faltas, acelerar atendimentos e organizar o faturamento em diferentes áreas de atuação.',
    items: [
      {
        index: '01.',
        segment: 'Clínicas & Psicólogos',
        title: 'Confirmação automática de consultas e agenda organizada',
        description:
          'Reduza faltas com lembretes automáticos 24h antes, remarcações rápidas pelo WhatsApp e histórico claro de atendimentos e recebimentos.',
        solutionHref: '/solucoes/whatsapp-clinicas/',
        solutionCta: 'Ver automação para clínicas',
        toolHref: '/caixa-pratica/gerador-recibo/',
        toolLabel: 'Gerador de Recibo PDF grátis',
      },
      {
        index: '02.',
        segment: 'Imobiliárias & Corretores',
        title: 'Triagem instantânea de leads e agendamento de visitas',
        description:
          'Qualifique interessados em compra ou locação no primeiro minuto, colete bairro, orçamento e envie ficha organizada para o corretor.',
        solutionHref: '/solucoes/whatsapp-imobiliarias/',
        solutionCta: 'Ver automação imobiliária',
        toolHref: '/caixa-pratica/link-whatsapp/',
        toolLabel: 'Link WhatsApp + QR Code grátis',
      },
      {
        index: '03.',
        segment: 'Prestadores de Serviço',
        title: 'Orçamentos ágeis, follow-up e rotina técnica sem atraso',
        description:
          'Eletricistas, técnicos, designers e oficinas respondem pedidos no WhatsApp com perguntas padrão, prazo estimado e proposta clara.',
        solutionHref: '/solucoes/whatsapp-prestadores/',
        solutionCta: 'Ver automação para serviços',
        toolHref: '/caixa-pratica/gerador-orcamento/',
        toolLabel: 'Gerador de Orçamento PDF grátis',
      },
      {
        index: '04.',
        segment: 'Equipes Comerciais',
        title: 'Precificação saudável, comissões claras e atendimento ágil',
        description:
          'Padronize o funil comercial no WhatsApp enquanto vendedores e gestores acompanham margem líquida, markup e comissões sem planilhas.',
        solutionHref: '/#contato',
        solutionCta: 'Falar sobre fluxo comercial',
        toolHref: '/caixa-pratica/calcula-comissao/',
        toolLabel: 'CalculaComissão grátis',
      },
    ],
  },
  products: {
    eyebrow: 'Produtos',
    title: 'Tecnologia aplicada à prática profissional',
    subtitle:
      'Conheça as soluções desenvolvidas pela F2 APPS para simplificar rotinas reais diretamente no ambiente em que você já trabalha.',
    psai: {
      tag: 'IA para Psicólogos · Integrada ao WhatsApp',
      description1:
        'O PSAÍ é uma inteligência artificial para psicólogos integrada ao WhatsApp, desenvolvida para organizar atendimentos e rotina clínica.',
      description2:
        'Tudo isso em um único ambiente, direto no WhatsApp, trazendo mais produtividade, organização e eficiência para psicólogos que desejam otimizar seu atendimento.',
      cta: 'Conheça o PSAÍ',
      listHeading: 'Com o PSAÍ, é possível:',
      features: [
        'Automatizar confirmações de consulta',
        'Gerenciar agendamentos automaticamente',
        'Acompanhar sessões realizadas e faltas',
        'Controlar ganhos e informações financeiras',
        'Organizar pacientes de forma prática e segura',
      ],
      modalSubtitle: 'IA para Psicólogos · WhatsApp',
      modalTitle: 'PS.AÍ — Gestão Clínica pelo WhatsApp',
      modalBody:
        'Desenvolvido para psicólogos que desejam centralizar a rotina clínica sem sair do WhatsApp, o PSAÍ combina automação de mensagens, controle de agenda e visibilidade financeira.',
      modalListTitle: 'O que o PSAÍ automatiza na sua rotina',
      modalEmailLabel: 'Receber apresentação do PSAÍ por e-mail',
      modalEmailPlaceholder: 'seuemail@consultorio.com.br',
      modalSubmit: 'Solicitar apresentação',
      modalSuccessPrefix: 'Solicitação registrada para',
      modalSuccessSuffix:
        'Nossa equipe entrará em contato com os detalhes de acesso ao PSAÍ.',
      closeLabel: 'Fechar',
    },
    caixa: {
      tag: 'PWA Offline-First · Hub de Micro-soluções',
      tagline: 'Caixa de ferramentas práticas para o seu negócio',
      description:
        'Hub de 14 micro-apps rápidos (gerador de assinatura PNG e e-mail, link WhatsApp + QR Code, recibo em PDF, preço de venda e margem, orçamento em PDF, comissão de vendas, times aleatórios, IMC, rateio, humor, última vez, porcentagem, juros e idade) rodando 100% no navegador e offline.',
      tools: [
        {
          label: 'Orçamentos & Recibos',
          detail: 'Emita propostas e recibos A4 em PDF segundos.',
        },
        {
          label: 'Cálculos comerciais',
          detail: 'Comissões, margem líquida e markup sem planilhas.',
        },
        {
          label: 'Ferramentas offline',
          detail: 'Acesse do celular ou computador sem cadastro.',
        },
      ],
      audience:
        'Para freelancers, autônomos, pequenas empresas e profissionais liberais (psicólogos, designers e prestadores de serviço).',
      ctaOpen: 'Abrir CaixaPrática',
      ctaDetails: 'Detalhes',
      modalSubtitle: 'PWA Offline-First · Armazenamento Local',
      modalDescription:
        'Inclui Gerador de Assinatura PNG e E-mail, Link WhatsApp + QR Code, Gerador de Recibo PDF, Preço de Venda & Margem, CalculaComissão, Gerador de Orçamento PDF, Times Aleatórios, IMC, Rateio, Humor, Última Vez, Porcentagem, Juros e Idade — 100% no navegador e offline.',
      modalCtaOpen: 'Acessar hub CaixaPrática',
      modalEmailLabel: 'Receber novidades do CaixaPrática',
      modalEmailPlaceholder: 'seuemail@negocio.com.br',
      modalSubmit: 'Entrar na lista',
      modalSuccessPrefix: 'E-mail cadastrado:',
      modalSuccessSuffix:
        'Avisaremos sempre que novas ferramentas do CaixaPrática forem lançadas.',
    },
    minibio: {
      tag: 'Em construção · Presença Digital',
      description:
        'Produto em construção voltado para organização de informações e presença digital de profissionais, com foco em praticidade, acessibilidade e integração com ferramentas digitais.',
      bullets: [
        '· Centralização de links, serviços e contatos',
        '· Conexão direta com fluxos de atendimento no WhatsApp',
        '· Estrutura leve e objetiva para profissionais autônomos',
      ],
      cta: 'Saiba mais sobre o Mini.Bio',
      modalBody:
        'O Mini.Bio está sendo desenvolvido para oferecer a profissionais e empresas uma página de presença digital objetiva, organizada e integrada diretamente às ferramentas de rotina da F2 APPS.',
      modalEmailLabel: 'Avise-me quando o Mini.Bio for lançado',
      modalEmailPlaceholder: 'seuemail@exemplo.com',
      modalSubmit: 'Entrar na lista',
      modalSuccessPrefix: 'E-mail cadastrado:',
      modalSuccessSuffix: 'Avisaremos assim que o Mini.Bio estiver disponível.',
    },
    emailError: 'Informe um e-mail válido para receber mais informações.',
  },
  benefits: {
    eyebrow: 'Benefícios',
    title: 'Por que escolher a F2 APPS?',
    subtitle:
      'Tecnologia que faz a diferença no seu dia a dia, com foco em praticidade e resultados.',
    items: [
      {
        index: '01.',
        title: 'Economia de Tempo',
        description: 'Processos que antes levavam horas, agora são feitos em minutos.',
      },
      {
        index: '02.',
        title: 'Mais Produtividade',
        description: 'Ferramentas pensadas para acelerar o dia a dia da sua equipe.',
      },
      {
        index: '03.',
        title: 'Segurança e Confiança',
        description: 'Dados protegidos com tecnologia moderna e confiável.',
      },
      {
        index: '04.',
        title: 'Facilidade de Uso',
        description:
          'Interfaces simples e intuitivas que qualquer pessoa domina rapidamente.',
      },
      {
        index: '05.',
        title: 'Resultados Reais',
        description:
          'Soluções focadas em resolver problemas reais de maneira simples e prática.',
      },
      {
        index: '06.',
        title: 'Organização Total',
        description: 'Tudo no lugar certo, ao alcance de poucos cliques.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contato',
    title: 'Tirar minhas dúvidas',
    description:
      'Quer entender como nossas soluções no WhatsApp podem organizar sua rotina profissional ou conhecer melhor o PS.AÍ? Envie sua mensagem para a equipe da F2 APPS.',
    socialMeta: 'Instagram: @F2.APPS · Site oficial: f2apps.com',
    successTitle: 'Mensagem enviada com sucesso',
    successThanks: 'Obrigado,',
    successAbout: 'Recebemos sua dúvida sobre',
    successReply: 'e responderemos em breve através de',
    sendAnother: 'Enviar outra mensagem',
    nameLabel: 'Nome completo',
    namePlaceholder: 'Seu nome',
    nameError: 'Informe seu nome.',
    contactLabel: 'E-mail ou WhatsApp',
    contactPlaceholder: 'email@dominio.com ou (11) 99999-9999',
    contactError: 'Informe um e-mail ou WhatsApp válido (com DDD).',
    interestLabel: 'Assunto de interesse',
    interests: [
      'Sistemas de Gestão',
      'Soluções para Operações',
      'PS.AÍ (Psicólogos)',
      'CaixaPrática',
      'Mini.Bio',
      'Dúvidas Gerais',
    ],
    messageLabel: 'Como podemos ajudar?',
    messagePlaceholder: 'Conte um pouco sobre a sua rotina de atendimentos...',
    messageError: 'Descreva brevemente sua dúvida ou necessidade.',
    submit: 'Enviar dúvida',
  },
  footer: {
    backToTopAria: 'F2 APPS - Voltar ao topo',
    linksAria: 'Links do rodapé',
    rights: 'F2 APPS. Todos os direitos reservados.',
    links: {
      sobre: 'Sobre Nós',
      fundadores: 'O que é F2?',
      solucoes: 'Soluções',
      produtos: 'Produtos',
      beneficios: 'Benefícios',
    },
  },
};

const EN_DICTIONARY: SiteDictionary = {
  locale: 'en',
  nav: {
    mainLabel: 'Main navigation',
    mobileLabel: 'Mobile menu',
    logoAria: 'F2 APPS - Home',
    links: {
      sobre: 'About',
      fundadores: 'Founders',
      solucoes: 'Solutions',
      produtos: 'Products',
      caixaPratica: 'CaixaPrática',
    },
    ctaDesktop: 'Ask a question',
    ctaMobile: 'Ask my questions',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageLabel: 'Language',
  },
  hero: {
    eyebrow: 'Business solutions',
    title: 'Micro and Macro solutions for everyday work',
    description:
      'We build ready-to-use AI-powered systems integrated with WhatsApp, focused on automating customer service, streamlining workflows, and boosting productivity for businesses and independent professionals. Our solutions reduce manual tasks, improve client communication, and bring greater efficiency to your daily operations.',
    ctaPrimary: 'Explore our solutions',
    ctaSecondary: 'Browse products',
    simHeaderTitle: 'WhatsApp-integrated workflow',
    simHeaderSubtitle: 'Organized routine without bloated software',
    simTabsAria: 'WhatsApp automation examples',
    scenarios: [
      {
        id: 'agendamentos',
        label: 'Scheduling',
        title: 'Automatic appointment coordination',
        incoming: 'Hi, could I reschedule my Thursday slot to Friday at 3:00 PM?',
        outgoing:
          'Updated to Friday at 3:00 PM. Your calendar is synced and the session is logged in your appointment tracker.',
        summaryTitle: 'Appointment confirmed',
        summaryDetail: 'Friday · 3:00 PM · Automatic reminder active',
        time: '09:42',
      },
      {
        id: 'confirmacoes',
        label: 'Confirmations',
        title: 'Fewer no-shows and missed appointments',
        incoming: "Confirmed! I'll be there for tomorrow's 10:00 AM session.",
        outgoing:
          'Attendance confirmed. Your tomorrow 10:00 AM appointment is locked into your daily schedule.',
        summaryTitle: 'Attendance rate',
        summaryDetail: 'Automatic confirmation sent 24h in advance',
        time: '14:15',
      },
      {
        id: 'financeiro',
        label: 'Finances',
        title: 'Clear view of sessions and revenue',
        incoming: 'Weekly summary of my sessions and revenue.',
        outgoing:
          'This week you completed 24 sessions, had 2 cancellations, and recorded $4,320.00 in total revenue.',
        summaryTitle: 'Period performance',
        summaryDetail: '24 sessions · Financial tracking up to date',
        time: '18:05',
      },
    ],
  },
  about: {
    eyebrow: 'About Us',
    title: 'Who is F2 APPS',
    logoAlt: 'F2 APPS Logo — Business Solutions',
    pillars: [
      {
        index: '01.',
        title: 'Appointment organization',
        description:
          'Manage bookings, send automatic confirmations, and eliminate missed schedules every day.',
      },
      {
        index: '02.',
        title: 'Standardization and control',
        description:
          'Structure client messages and track every completed session without complex enterprise tools.',
      },
      {
        index: '03.',
        title: 'Financial visibility',
        description:
          'See how much you earn, how many appointments were completed, and your productivity over each period.',
      },
    ],
    paragraphs: [
      'F2 APPS specializes in organizing professional workflows directly inside WhatsApp, building practical tools for people who rely on messaging every day to run their work. Our focus goes beyond automated replies — we help professionals organize schedules, standardize messages, track sessions, and monitor results seamlessly.',
      'With our solutions, you can manage bookings, send automatic reminders, avoid forgotten appointments, and maintain full control over your workday in a simple, accessible way.',
      'We also help professionals track their financial performance by understanding earnings, completed sessions, and overall productivity across weeks and months.',
      'We believe WhatsApp can serve as a complete work hub. That is why we design lightweight structures that organize tasks, save time, and elevate daily management without heavy software.',
    ],
    highlightQuote:
      'Our goal is to turn WhatsApp into an organized workspace, giving professionals greater control, clarity, and efficiency in their daily routine.',
  },
  founders: {
    eyebrow: 'Origin & Leadership',
    title: 'What is F2?',
    intro:
      'The name F2 comes from the story of founders Felipe Fortunato and André Fortunato. It represents two Fortunatos united by a shared vision: building AI-powered digital solutions that automate processes and simplify daily operations for companies and professionals.',
    cta: 'Ask my questions',
    items: [
      {
        name: 'Felipe Fortunato',
        role: 'Business & Design Direction',
        bio: 'Entrepreneur and Senior Marketing Analyst with a degree in Business Administration and a postgraduate degree in Marketing. Leads go-to-market strategy, commercial operations, and UX/UI direction, uniting visual identity with product effectiveness.',
        photo: '/assets/aistudio/Felipe_Fortunato_0e31a3f5.png',
      },
      {
        name: 'André Fortunato',
        role: 'Technology & Engineering',
        bio: 'Systems Analyst with a degree in Systems Analysis and a postgraduate degree in Databases, bringing 27 years of experience at USP. Leads software architecture and engineering for all F2 APPS products.',
        photo: '/assets/aistudio/Andr__Fortunato_SEM_fundo_56d0e9bb.png',
      },
    ],
  },
  solutions: {
    eyebrow: 'Our Solutions',
    title: 'What we build',
    intro1:
      'We build AI-enabled solutions inside WhatsApp tailored to modern professions, focusing on automated client communication, customer organization, and higher productivity.',
    intro2:
      'Every F2 APPS product stems from real market needs, delivering practical tools that help businesses reply automatically, structure information, and improve results effortlessly.',
    cards: [
      {
        index: '01.',
        title: 'Management Systems',
        description:
          'Complete platforms running inside WhatsApp to organize and accelerate your business operations with clarity and efficiency.',
        highlights: [
          'Centralized calendar and clients inside WhatsApp',
          'Tracking of completed sessions and no-shows',
          'Simplified period-based financial control',
        ],
      },
      {
        index: '02.',
        title: 'Operations Solutions',
        description:
          'Our solutions are crafted to streamline internal workflows, combining modern technology and automation in simple, accessible flows.',
        highlights: [
          'Automatic confirmations to prevent missed bookings',
          'Message templates and consistent quick replies',
          'Immediate reduction in manual administrative tasks',
        ],
      },
    ],
  },
  useCases: {
    eyebrow: 'Industry Use Cases',
    title: 'How businesses apply our WhatsApp workflows',
    subtitle:
      'Practical automation blueprints tailored to reduce no-shows, speed up replies, and organize revenue across key industries.',
    items: [
      {
        index: '01.',
        segment: 'Clinics & Psychologists',
        title: 'Automated appointment confirmations and clean schedules',
        description:
          'Cut missed appointments with 24-hour reminders, effortless rescheduling inside WhatsApp, and clear session & payout tracking.',
        solutionHref: '/en/solucoes/whatsapp-clinicas/',
        solutionCta: 'Explore clinic automation',
        toolHref: '/en/caixa-pratica/gerador-recibo/',
        toolLabel: 'Free PDF Receipt Generator',
      },
      {
        index: '02.',
        segment: 'Real Estate & Brokers',
        title: 'Instant lead qualification and property tour scheduling',
        description:
          'Qualify buyer or rental inquiries in the first minute, capture preferred neighborhoods and budget, and route clean briefs to brokers.',
        solutionHref: '/en/solucoes/whatsapp-imobiliarias/',
        solutionCta: 'Explore real estate workflow',
        toolHref: '/en/caixa-pratica/link-whatsapp/',
        toolLabel: 'Free WhatsApp Link + QR Code',
      },
      {
        index: '03.',
        segment: 'Service Providers',
        title: 'Fast quoting, structured follow-ups, and field reliability',
        description:
          'Electricians, technicians, designers, and repair shops answer WhatsApp requests with standardized intake questions and prompt estimates.',
        solutionHref: '/en/solucoes/whatsapp-prestadores/',
        solutionCta: 'Explore service automation',
        toolHref: '/en/caixa-pratica/gerador-orcamento/',
        toolLabel: 'Free PDF Quote Generator',
      },
      {
        index: '04.',
        segment: 'Sales Teams',
        title: 'Healthy pricing, clear commissions, and rapid responses',
        description:
          'Standardize your WhatsApp sales pipeline while reps and managers check net profit margins, markup, and commissions without spreadsheets.',
        solutionHref: '/en/#contato',
        solutionCta: 'Discuss sales workflows',
        toolHref: '/en/caixa-pratica/calcula-comissao/',
        toolLabel: 'Free Commission Calculator',
      },
    ],
  },
  products: {
    eyebrow: 'Products',
    title: 'Technology built for real practice',
    subtitle:
      'Discover the solutions developed by F2 APPS to simplify everyday routines right inside the tools you already use.',
    psai: {
      tag: 'AI for Psychologists · WhatsApp Integrated',
      description1:
        'PSAÍ is an AI assistant for psychologists integrated into WhatsApp, built to organize patient appointments and clinical routines.',
      description2:
        'Everything runs inside one familiar environment on WhatsApp, delivering higher productivity, organization, and efficiency for mental health professionals.',
      cta: 'Discover PSAÍ',
      listHeading: 'With PSAÍ, you can:',
      features: [
        'Automate appointment confirmations',
        'Manage bookings and reschedules automatically',
        'Track completed sessions and cancellations',
        'Monitor earnings and financial records',
        'Organize patient records safely and effortlessly',
      ],
      modalSubtitle: 'AI for Psychologists · WhatsApp',
      modalTitle: 'PS.AÍ — Clinical Management on WhatsApp',
      modalBody:
        'Designed for psychologists who want to manage their clinical routine without leaving WhatsApp, PSAÍ combines smart messaging automation, calendar control, and financial clarity.',
      modalListTitle: 'What PSAÍ automates in your routine',
      modalEmailLabel: 'Receive a PSAÍ overview by email',
      modalEmailPlaceholder: 'you@clinic.com',
      modalSubmit: 'Request overview',
      modalSuccessPrefix: 'Request saved for',
      modalSuccessSuffix:
        'Our team will reach out with access details for PSAÍ.',
      closeLabel: 'Close',
    },
    caixa: {
      tag: 'Offline-First PWA · Micro-App Hub',
      tagline: 'Practical everyday toolkit for your business',
      description:
        'A suite of 14 fast micro-apps (PNG & email signature generator, WhatsApp link + QR code, PDF receipt, selling price & margin, PDF quote generator, sales commission, random teams, BMI, bill splitter, mood tracker, habit timer, percentage, interest, and exact age) running 100% locally in your browser, even offline.',
      tools: [
        {
          label: 'PDF Quotes & Receipts',
          detail: 'Generate clean A4 documents in seconds.',
        },
        {
          label: 'Commercial Math',
          detail: 'Commissions, margins, and markup without spreadsheets.',
        },
        {
          label: 'Offline Tools',
          detail: 'Run on phone or desktop with zero signup.',
        },
      ],
      audience:
        'Built for freelancers, sole proprietors, small teams, and independent professionals.',
      ctaOpen: 'Open CaixaPrática',
      ctaDetails: 'Details',
      modalSubtitle: 'Offline-First PWA · Local Storage',
      modalDescription:
        'Includes Signature Generator, WhatsApp Link + QR Code, PDF Receipt Generator, Selling Price & Margin, CalculaComissão, PDF Quote Generator, Random Teams, BMI, Bill Splitter, Mood Tracker, Last Time, Percentage, Interest, and Age — 100% private in your browser.',
      modalCtaOpen: 'Go to CaixaPrática hub',
      modalEmailLabel: 'Get notified about new CaixaPrática tools',
      modalEmailPlaceholder: 'you@business.com',
      modalSubmit: 'Join list',
      modalSuccessPrefix: 'Email registered:',
      modalSuccessSuffix:
        'We will let you know whenever new CaixaPrática tools launch.',
    },
    minibio: {
      tag: 'In Development · Digital Presence',
      description:
        'Upcoming product focused on organizing professional profiles and digital presence with speed, accessibility, and direct integration with F2 APPS tools.',
      bullets: [
        '· Centralize links, services, and contact info',
        '· Direct connection to WhatsApp client workflows',
        '· Lightweight, clean page for independent professionals',
      ],
      cta: 'Learn more about Mini.Bio',
      modalBody:
        'Mini.Bio is being crafted to give professionals and businesses a clean, focused digital presence page seamlessly connected to F2 APPS routine workflows.',
      modalEmailLabel: 'Notify me when Mini.Bio launches',
      modalEmailPlaceholder: 'you@example.com',
      modalSubmit: 'Join waitlist',
      modalSuccessPrefix: 'Email registered:',
      modalSuccessSuffix: 'We will notify you as soon as Mini.Bio goes live.',
    },
    emailError: 'Please enter a valid email address.',
  },
  benefits: {
    eyebrow: 'Benefits',
    title: 'Why choose F2 APPS?',
    subtitle:
      'Practical technology that makes a real difference in your workday.',
    items: [
      {
        index: '01.',
        title: 'Time Savings',
        description: 'Workflows that used to take hours now take just minutes.',
      },
      {
        index: '02.',
        title: 'Higher Productivity',
        description: 'Tools engineered to speed up your team every single day.',
      },
      {
        index: '03.',
        title: 'Security & Trust',
        description: 'Modern, dependable architecture keeping your data safe.',
      },
      {
        index: '04.',
        title: 'Effortless Usability',
        description:
          'Clean, intuitive interfaces anyone can master in minutes.',
      },
      {
        index: '05.',
        title: 'Real Results',
        description:
          'Solutions designed to solve real operational bottlenecks simply.',
      },
      {
        index: '06.',
        title: 'Total Organization',
        description: 'Everything in its right place, just a couple of clicks away.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Ask my questions',
    description:
      'Want to see how our WhatsApp solutions can organize your workflow or learn more about PS.AÍ? Send a message to the F2 APPS team.',
    socialMeta: 'Instagram: @F2.APPS · Official website: f2apps.com',
    successTitle: 'Message sent successfully',
    successThanks: 'Thank you,',
    successAbout: 'We received your inquiry about',
    successReply: 'and will reply shortly via',
    sendAnother: 'Send another message',
    nameLabel: 'Full name',
    namePlaceholder: 'Your name',
    nameError: 'Please enter your name.',
    contactLabel: 'Email or WhatsApp',
    contactPlaceholder: 'email@domain.com or +1 (555) 000-0000',
    contactError: 'Please enter a valid email or phone number.',
    interestLabel: 'Topic of interest',
    interests: [
      'Management Systems',
      'Operations Solutions',
      'PS.AÍ (Psychologists)',
      'CaixaPrática',
      'Mini.Bio',
      'General Questions',
    ],
    messageLabel: 'How can we help?',
    messagePlaceholder: 'Tell us briefly about your daily workflow...',
    messageError: 'Please describe your question or request briefly.',
    submit: 'Send message',
  },
  footer: {
    backToTopAria: 'F2 APPS - Back to top',
    linksAria: 'Footer links',
    rights: 'F2 APPS. All rights reserved.',
    links: {
      sobre: 'About Us',
      fundadores: 'What is F2?',
      solucoes: 'Solutions',
      produtos: 'Products',
      beneficios: 'Benefits',
    },
  },
};

const ES_DICTIONARY: SiteDictionary = {
  locale: 'es',
  nav: {
    mainLabel: 'Navegación principal',
    mobileLabel: 'Menú móvil',
    logoAria: 'F2 APPS - Inicio',
    links: {
      sobre: 'Nosotros',
      fundadores: 'Fundadores',
      solucoes: 'Soluciones',
      produtos: 'Productos',
      caixaPratica: 'CaixaPrática',
    },
    ctaDesktop: 'Consultar',
    ctaMobile: 'Resolver mis dudas',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    languageLabel: 'Idioma',
  },
  hero: {
    eyebrow: 'Soluciones para negocios',
    title: 'Micro y Macro soluciones para el día a día',
    description:
      'Desarrollamos sistemas listos con inteligencia artificial integrados a WhatsApp, enfocados en automatizar la atención, optimizar procesos y aumentar la productividad de empresas y profesionales. Nuestras soluciones ayudan a reducir tareas operativas, mejorar la comunicación con clientes y generar mayor eficiencia diaria.',
    ctaPrimary: 'Conoce nuestras soluciones',
    ctaSecondary: 'Explorar productos',
    simHeaderTitle: 'Flujo integrado a WhatsApp',
    simHeaderSubtitle: 'Rutina organizada sin sistemas complejos',
    simTabsAria: 'Ejemplos de automatización en WhatsApp',
    scenarios: [
      {
        id: 'agendamentos',
        label: 'Agendamientos',
        title: 'Organización automática de horarios',
        incoming: 'Hola, quisiera cambiar mi cita del jueves al viernes a las 15:00.',
        outgoing:
          'Horario actualizado para el viernes a las 15:00. Agenda sincronizada y registro guardado en el control de sesiones.',
        summaryTitle: 'Cita confirmada',
        summaryDetail: 'Viernes · 15:00 · Recordatorio automático activo',
        time: '09:42',
      },
      {
        id: 'confirmacoes',
        label: 'Confirmaciones',
        title: 'Reducción de inasistencias y olvidos',
        incoming: '¡Confirmado! Asistiré a la sesión de mañana a las 10:00.',
        outgoing:
          'Asistencia confirmada con éxito. Tu cita de mañana a las 10:00 está asegurada en el panel diario.',
        summaryTitle: 'Tasa de asistencia',
        summaryDetail: 'Confirmación automática enviada 24h antes',
        time: '14:15',
      },
      {
        id: 'financeiro',
        label: 'Finanzas',
        title: 'Claridad sobre sesiones e ingresos',
        incoming: 'Resumen semanal de mis sesiones y facturación.',
        outgoing:
          'Esta semana se realizaron 24 sesiones, 2 cancelaciones registradas e ingresos consolidados de $ 4.320,00.',
        summaryTitle: 'Rendimiento del período',
        summaryDetail: '24 sesiones · Control financiero al día',
        time: '18:05',
      },
    ],
  },
  about: {
    eyebrow: 'Sobre Nosotros',
    title: 'Quién es F2 APPS',
    logoAlt: 'Logotipo F2 APPS — Soluciones para Negocios',
    pillars: [
      {
        index: '01.',
        title: 'Organización de citas',
        description:
          'Gestiona compromisos, envía confirmaciones automáticas y evita olvidos en el día a día.',
      },
      {
        index: '02.',
        title: 'Estandarización y control',
        description:
          'Estructura mensajes y realiza seguimiento de cada atención sin depender de sistemas complejos.',
      },
      {
        index: '03.',
        title: 'Rendimiento financiero',
        description:
          'Comprende cuánto estás ganando, cuántas sesiones se realizaron y tu productividad en el período.',
      },
    ],
    paragraphs: [
      'F2 APPS es una empresa especializada en la organización de la rutina profesional mediante WhatsApp, creando soluciones prácticas para quienes utilizan la aplicación cada día para trabajar. Nuestro enfoque va más allá de responder mensajes: ayudamos a organizar citas, estandarizar comunicaciones, controlar atenciones y medir resultados directamente desde WhatsApp.',
      'Con nuestras soluciones es posible gestionar horarios, enviar recordatorios automáticos, evitar olvidos y tener mayor control sobre tu jornada de manera simple y accesible.',
      'También ayudamos a los profesionales a seguir su rendimiento financiero, entendiendo sus ingresos, el volumen de sesiones realizadas y la productividad del período.',
      'Creemos que WhatsApp puede ser una herramienta completa de trabajo. Por eso desarrollamos estructuras que organizan tareas, optimizan el tiempo y mejoran la gestión diaria sin software complejo.',
    ],
    highlightQuote:
      'Nuestro objetivo es transformar WhatsApp en una herramienta de organización, permitiendo a los profesionales tener más control, claridad y eficiencia en su rutina.',
  },
  founders: {
    eyebrow: 'Origen y Liderazgo',
    title: '¿Qué es F2?',
    intro:
      'El nombre F2 nace de la historia de sus fundadores Felipe Fortunato y André Fortunato. Representa la unión de dos Fortunato con una visión común: desarrollar soluciones digitales con inteligencia artificial para automatizar procesos y facilitar la rutina de empresas y profesionales.',
    cta: 'Resolver mis dudas',
    items: [
      {
        name: 'Felipe Fortunato',
        role: 'Dirección de Negocios y Diseño',
        bio: 'Emprendedor y Analista Senior de Marketing, graduado en Administración y con posgrado en Marketing. Responsable de la estrategia de mercado, gestión comercial y dirección UX/UI, integrando identidad visual y eficacia del producto.',
        photo: '/assets/aistudio/Felipe_Fortunato_0e31a3f5.png',
      },
      {
        name: 'André Fortunato',
        role: 'Tecnología y Desarrollo',
        bio: 'Analista de Sistemas graduado y con posgrado en Bases de Datos, con 27 años de experiencia en la USP. Responsable de la arquitectura tecnológica y el desarrollo de todas las soluciones de F2 APPS.',
        photo: '/assets/aistudio/Andr__Fortunato_SEM_fundo_56d0e9bb.png',
      },
    ],
  },
  solutions: {
    eyebrow: 'Nuestras Soluciones',
    title: 'Lo que desarrollamos',
    intro1:
      'Desarrollamos soluciones dentro de WhatsApp para profesionales y negocios con inteligencia artificial, enfocadas en la automatización de la atención, organización de clientes y aumento de productividad.',
    intro2:
      'Cada solución de F2 APPS surge de necesidades reales del mercado, entregando herramientas prácticas que ayudan a responder automáticamente, ordenar datos y mejorar resultados sin fricción.',
    cards: [
      {
        index: '01.',
        title: 'Sistemas de Gestión',
        description:
          'Plataformas completas dentro de WhatsApp para organizar y acelerar las operaciones de tu negocio con claridad y eficiencia.',
        highlights: [
          'Agenda y clientes centralizados en WhatsApp',
          'Seguimiento de sesiones realizadas y ausencias',
          'Control financiero simplificado por período',
        ],
      },
      {
        index: '02.',
        title: 'Soluciones para Operaciones',
        description:
          'Nuestras herramientas están diseñadas para optimizar procesos internos uniendo tecnología y automatización en flujos simples.',
        highlights: [
          'Confirmaciones automáticas para evitar olvidos',
          'Estandarización de mensajes y respuestas rápidas',
          'Reducción inmediata de tareas manuales repetitivas',
        ],
      },
    ],
  },
  useCases: {
    eyebrow: 'Casos de Uso por Sector',
    title: 'Cómo aplican las empresas nuestras soluciones en WhatsApp',
    subtitle:
      'Flujos prácticos diseñados para reducir ausencias, acelerar la atención al cliente y ordenar la facturación según tu rubro.',
    items: [
      {
        index: '01.',
        segment: 'Clínicas y Psicólogos',
        title: 'Confirmación automática de citas y agenda ordenada',
        description:
          'Reduce inasistencias con recordatorios automáticos 24h antes, reprogramaciones simples por WhatsApp y control claro de sesiones y cobros.',
        solutionHref: '/es/solucoes/whatsapp-clinicas/',
        solutionCta: 'Ver automatización para clínicas',
        toolHref: '/es/caixa-pratica/gerador-recibo/',
        toolLabel: 'Generador de Recibos PDF gratis',
      },
      {
        index: '02.',
        segment: 'Inmobiliarias y Corredores',
        title: 'Filtrado inmediato de prospectos y agenda de visitas',
        description:
          'Califica consultas de compra o alquiler en el primer minuto, captura zona y presupuesto, y entrega fichas claras al agente inmobiliario.',
        solutionHref: '/es/solucoes/whatsapp-imobiliarias/',
        solutionCta: 'Ver automatización inmobiliaria',
        toolHref: '/es/caixa-pratica/link-whatsapp/',
        toolLabel: 'Enlace WhatsApp + QR gratis',
      },
      {
        index: '03.',
        segment: 'Proveedores de Servicios',
        title: 'Presupuestos ágiles, seguimiento y agenda técnica puntual',
        description:
          'Electricistas, técnicos, diseñadores y talleres responden por WhatsApp con preguntas guiadas, plazo estimado y propuesta formal.',
        solutionHref: '/es/solucoes/whatsapp-prestadores/',
        solutionCta: 'Ver automatización para servicios',
        toolHref: '/es/caixa-pratica/gerador-orcamento/',
        toolLabel: 'Generador de Presupuestos PDF gratis',
      },
      {
        index: '04.',
        segment: 'Equipos Comerciales',
        title: 'Precios rentables, comisiones claras y cierre veloz',
        description:
          'Estandariza tu embudo comercial en WhatsApp mientras vendedores y gerentes calculan margen neto, markup y comisiones al instante.',
        solutionHref: '/es/#contato',
        solutionCta: 'Hablar sobre flujo comercial',
        toolHref: '/es/caixa-pratica/calcula-comissao/',
        toolLabel: 'CalculaComissão gratis',
      },
    ],
  },
  products: {
    eyebrow: 'Productos',
    title: 'Tecnología aplicada a la práctica profesional',
    subtitle:
      'Conoce las soluciones creadas por F2 APPS para simplificar rutinas reales directamente en el entorno que ya utilizas.',
    psai: {
      tag: 'IA para Psicólogos · Integrada a WhatsApp',
      description1:
        'PSAÍ es una inteligencia artificial para psicólogos integrada a WhatsApp, creada para organizar citas y la rutina clínica.',
      description2:
        'Todo funciona en un solo entorno, directo en WhatsApp, aportando mayor productividad, orden y eficiencia para profesionales que desean optimizar su consulta.',
      cta: 'Conoce PSAÍ',
      listHeading: 'Con PSAÍ es posible:',
      features: [
        'Automatizar confirmaciones de consulta',
        'Gestionar citas y reprogramaciones automáticamente',
        'Registrar sesiones realizadas y ausencias',
        'Controlar ingresos e información financiera',
        'Organizar pacientes de forma práctica y segura',
      ],
      modalSubtitle: 'IA para Psicólogos · WhatsApp',
      modalTitle: 'PS.AÍ — Gestión Clínica por WhatsApp',
      modalBody:
        'Desarrollado para psicólogos que desean centralizar su rutina clínica sin salir de WhatsApp, PSAÍ combina automatización de mensajes, control de agenda y visibilidad financiera.',
      modalListTitle: 'Lo que PSAÍ automatiza en tu rutina',
      modalEmailLabel: 'Recibir presentación de PSAÍ por correo',
      modalEmailPlaceholder: 'tucorreo@consulta.com',
      modalSubmit: 'Solicitar presentación',
      modalSuccessPrefix: 'Solicitud registrada para',
      modalSuccessSuffix:
        'Nuestro equipo se pondrá en contacto con los detalles de acceso a PSAÍ.',
      closeLabel: 'Cerrar',
    },
    caixa: {
      tag: 'PWA Offline-First · Hub de Micro-soluciones',
      tagline: 'Caja de herramientas prácticas para tu negocio',
      description:
        'Hub de 14 micro-apps rápidas (generador de firmas PNG y correo, enlace WhatsApp + QR, recibos PDF, precio de venta y margen, presupuestos en PDF, comisión de ventas, equipos aleatorios, IMC, dividir cuenta, ánimo, última vez, porcentajes, intereses y edad) 100% en el navegador y sin conexión.',
      tools: [
        {
          label: 'Presupuestos y Recibos',
          detail: 'Genera documentos A4 en PDF en segundos.',
        },
        {
          label: 'Cálculos comerciales',
          detail: 'Comisiones, margen neto y markup sin planillas.',
        },
        {
          label: 'Herramientas offline',
          detail: 'Úsalas desde el móvil o PC sin registro.',
        },
      ],
      audience:
        'Para freelancers, autónomos, pequeñas empresas y profesionales independientes.',
      ctaOpen: 'Abrir CaixaPrática',
      ctaDetails: 'Detalles',
      modalSubtitle: 'PWA Offline-First · Almacenamiento Local',
      modalDescription:
        'Incluye Generador de Firmas PNG y Correo, Enlace WhatsApp + QR, Generador de Recibos PDF, Precio de Venta y Margen, CalculaComissão, Presupuestos PDF, Equipos Aleatorios, IMC, Dividir Cuenta, Ánimo, Última Vez, Porcentaje, Intereses y Edad — 100% privado en tu navegador.',
      modalCtaOpen: 'Ir al hub CaixaPrática',
      modalEmailLabel: 'Recibir novedades de CaixaPrática',
      modalEmailPlaceholder: 'tucorreo@negocio.com',
      modalSubmit: 'Unirme a la lista',
      modalSuccessPrefix: 'Correo registrado:',
      modalSuccessSuffix:
        'Te avisaremos cuando se lancen nuevas herramientas de CaixaPrática.',
    },
    minibio: {
      tag: 'En construcción · Presencia Digital',
      description:
        'Producto en desarrollo enfocado en organizar información y presencia digital para profesionales, con practicidad, accesibilidad e integración con herramientas digitales.',
      bullets: [
        '· Centralización de enlaces, servicios y contacto',
        '· Conexión directa con flujos de atención en WhatsApp',
        '· Página ligera y clara para profesionales independientes',
      ],
      cta: 'Más información sobre Mini.Bio',
      modalBody:
        'Mini.Bio está siendo desarrollado para ofrecer a profesionales y empresas una página de presencia digital clara, organizada e integrada con las herramientas diarias de F2 APPS.',
      modalEmailLabel: 'Avísame cuando Mini.Bio esté disponible',
      modalEmailPlaceholder: 'tucorreo@ejemplo.com',
      modalSubmit: 'Unirme a la lista',
      modalSuccessPrefix: 'Correo registrado:',
      modalSuccessSuffix:
        'Te avisaremos en cuanto Mini.Bio esté disponible.',
    },
    emailError: 'Ingresa un correo electrónico válido para continuar.',
  },
  benefits: {
    eyebrow: 'Beneficios',
    title: '¿Por qué elegir F2 APPS?',
    subtitle:
      'Tecnología práctica que marca la diferencia en tu rutina diaria.',
    items: [
      {
        index: '01.',
        title: 'Ahorro de Tiempo',
        description: 'Procesos que antes tomaban horas ahora se hacen en minutos.',
      },
      {
        index: '02.',
        title: 'Mayor Productividad',
        description: 'Herramientas diseñadas para acelerar el trabajo de tu equipo.',
      },
      {
        index: '03.',
        title: 'Seguridad y Confianza',
        description: 'Datos protegidos con tecnología moderna y confiable.',
      },
      {
        index: '04.',
        title: 'Facilidad de Uso',
        description:
          'Interfaces simples e intuitivas que cualquier persona domina rápido.',
      },
      {
        index: '05.',
        title: 'Resultados Reales',
        description:
          'Soluciones enfocadas en resolver problemas cotidianos de forma práctica.',
      },
      {
        index: '06.',
        title: 'Organización Total',
        description: 'Todo en su lugar, al alcance de pocos clics.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contacto',
    title: 'Resolver mis dudas',
    description:
      '¿Quieres saber cómo nuestras soluciones en WhatsApp pueden organizar tu rutina profesional o conocer mejor PS.AÍ? Envía tu mensaje al equipo de F2 APPS.',
    socialMeta: 'Instagram: @F2.APPS · Sitio oficial: f2apps.com',
    successTitle: 'Mensaje enviado con éxito',
    successThanks: 'Gracias,',
    successAbout: 'Recibimos tu consulta sobre',
    successReply: 'y te responderemos pronto a través de',
    sendAnother: 'Enviar otro mensaje',
    nameLabel: 'Nombre completo',
    namePlaceholder: 'Tu nombre',
    nameError: 'Ingresa tu nombre.',
    contactLabel: 'Correo o WhatsApp',
    contactPlaceholder: 'correo@dominio.com o +34 600 000 000',
    contactError: 'Ingresa un correo o número de WhatsApp válido.',
    interestLabel: 'Tema de interés',
    interests: [
      'Sistemas de Gestión',
      'Soluciones para Operaciones',
      'PS.AÍ (Psicólogos)',
      'CaixaPrática',
      'Mini.Bio',
      'Dudas Generales',
    ],
    messageLabel: '¿Cómo podemos ayudarte?',
    messagePlaceholder: 'Cuéntanos brevemente sobre tu rutina diaria...',
    messageError: 'Describe brevemente tu consulta o necesidad.',
    submit: 'Enviar consulta',
  },
  footer: {
    backToTopAria: 'F2 APPS - Volver arriba',
    linksAria: 'Enlaces del pie de página',
    rights: 'F2 APPS. Todos los derechos reservados.',
    links: {
      sobre: 'Sobre Nosotros',
      fundadores: '¿Qué es F2?',
      solucoes: 'Soluciones',
      produtos: 'Productos',
      beneficios: 'Beneficios',
    },
  },
};

export const SITE_DICTIONARIES: Record<SiteLocale, SiteDictionary> = {
  pt: PT_DICTIONARY,
  en: EN_DICTIONARY,
  es: ES_DICTIONARY,
};

const LocaleContext = createContext<SiteLocale>('pt');

export function SiteLocaleProvider({
  locale,
  children,
}: {
  locale: SiteLocale;
  children: React.ReactNode;
}) {
  return React.createElement(LocaleContext.Provider, { value: locale }, children);
}

export function useSiteDictionary(): SiteDictionary {
  const locale = useContext(LocaleContext);
  return SITE_DICTIONARIES[locale] ?? PT_DICTIONARY;
}

export function getInitialSiteLocale(): SiteLocale {
  if (typeof window === 'undefined') return 'pt';
  return detectLocaleFromPath(window.location.pathname);
}
