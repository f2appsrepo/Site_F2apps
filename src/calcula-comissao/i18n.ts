import { SiteLocale } from '../i18n/locale';

export interface CommissionDictionary {
  locale: SiteLocale;
  intlLocale: string;
  currencyCode: string;
  currencyUnitHint: string;
  nav: {
    guides: string;
    moreTools: string;
    themeLight: string;
    themeDark: string;
    toLightAria: string;
    toDarkAria: string;
    languageLabel: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
  };
  form: {
    heading: string;
    subheading: string;
    totalSalesLabel: string;
    totalSalesPlaceholder: string;
    percentLabel: string;
    percentPlaceholder: string;
    percentHelper: string;
    goalLabel: string;
    goalPlaceholder: string;
    bonusLabel: string;
    bonusPlaceholder: string;
    calculateBtn: string;
    clearBtn: string;
    newCalcBtn: string;
  };
  errors: {
    nonNegative: string;
    salesRequired: string;
    salesInvalid: string;
    salesNegative: string;
    percentRequired: string;
    percentInvalid: string;
    percentNegative: string;
    goalRequired: string;
    goalInvalid: string;
    goalNegative: string;
    bonusRequired: string;
    bonusInvalid: string;
    bonusNegative: string;
  };
  result: {
    heading: string;
    copyBtn: string;
    copiedBtn: string;
    whatsappBtn: string;
    goalMetMsg: string;
    goalMissedMsg: string;
    missingPrefix: string;
    missingSuffix: string;
    commissionLabel: string;
    bonusLabel: string;
    goalStatusLabel: string;
    goalHitShort: string;
    goalMissShort: string;
    goalHitHint: string;
    goalMissHint: string;
    ofWord: string;
    goalWord: string;
    summaryTitle: string;
    summarySales: string;
    summaryCommission: string;
    summaryGoal: string;
    summaryBonus: string;
    summaryStatus: string;
    summaryTotal: string;
  };
  privacyNote: string;
  faq: {
    heading: string;
    step1Title: string;
    step1Body: string;
    step2Title: string;
    step2Body: string;
    faqHeading: string;
    q1: string;
    a1: string;
    q2: string;
    a2: string;
  };
  footer: {
    copy: string;
    about: string;
    privacy: string;
    terms: string;
    contact: string;
    visitSite: string;
    close: string;
    closeAria: string;
    modals: {
      sobre: { title: string; paragraphs: string[] };
      privacidade: { title: string; paragraphs: string[] };
      termos: { title: string; paragraphs: string[] };
      contato: { title: string; paragraphs: string[] };
    };
  };
}

export const COMMISSION_DICTIONARIES: Record<SiteLocale, CommissionDictionary> = {
  pt: {
    locale: 'pt',
    intlLocale: 'pt-BR',
    currencyCode: 'BRL',
    currencyUnitHint: 'Valores em Real (R$)',
    nav: {
      guides: 'Guias práticos',
      moreTools: 'Mais ferramentas',
      themeLight: 'Claro',
      themeDark: 'Escuro',
      toLightAria: 'Alternar para tema claro',
      toDarkAria: 'Alternar para tema escuro',
      languageLabel: 'Idioma',
    },
    hero: {
      badge: 'Ferramenta gratuita',
      title: 'CalculaComissão',
      subtitle: 'Calcule comissões em segundos.',
      description:
        'Descubra quanto você ou sua equipe têm a receber em vendas e premiações.',
    },
    form: {
      heading: 'Dados da venda e meta',
      subheading: 'Preencha os 4 campos abaixo para calcular comissão e bônus.',
      totalSalesLabel: 'Valor total das vendas',
      totalSalesPlaceholder: 'R$ 25.000,00',
      percentLabel: 'Percentual de comissão',
      percentPlaceholder: '5%',
      percentHelper: 'Aceita decimais (ex: 4,5%)',
      goalLabel: 'Meta de vendas para ganhar bônus',
      goalPlaceholder: 'R$ 20.000,00',
      bonusLabel: 'Premiação por atingir a meta',
      bonusPlaceholder: 'R$ 300,00',
      calculateBtn: 'Calcular comissão',
      clearBtn: 'Limpar campos',
      newCalcBtn: 'Novo cálculo',
    },
    errors: {
      nonNegative: 'Informe um valor maior ou igual a zero.',
      salesRequired: 'Informe o valor total das vendas.',
      salesInvalid: 'Digite um valor numérico válido.',
      salesNegative: 'O valor das vendas não pode ser negativo.',
      percentRequired: 'Informe o percentual de comissão.',
      percentInvalid: 'Digite um percentual válido (ex: 5 ou 5,5).',
      percentNegative: 'O percentual de comissão não pode ser negativo.',
      goalRequired: 'Informe a meta de vendas (use 0 se não houver meta).',
      goalInvalid: 'Digite um valor numérico válido para a meta.',
      goalNegative: 'A meta de vendas não pode ser negativa.',
      bonusRequired: 'Informe a premiação da meta (use 0 se não houver bônus).',
      bonusInvalid: 'Digite um valor numérico válido para a premiação.',
      bonusNegative: 'O valor da premiação não pode ser negativo.',
    },
    result: {
      heading: 'TOTAL A RECEBER',
      copyBtn: 'Copiar resultado',
      copiedBtn: 'Resumo copiado',
      whatsappBtn: 'Enviar no WhatsApp',
      goalMetMsg: 'Meta atingida! Bônus incluído.',
      goalMissedMsg: 'Meta não atingida. Você receberá apenas sua comissão.',
      missingPrefix: 'Faltaram',
      missingSuffix: 'em vendas para alcançar a meta de',
      commissionLabel: 'Comissão calculada',
      bonusLabel: 'Premiação recebida',
      goalStatusLabel: 'Situação da meta',
      goalHitShort: 'Meta atingida',
      goalMissShort: 'Meta não atingida',
      goalHitHint: 'Bônus somado ao total',
      goalMissHint: 'Apenas comissão aplicada',
      ofWord: 'de',
      goalWord: 'Meta',
      summaryTitle: 'Resumo — CalculaComissão (F2apps)',
      summarySales: 'Vendas totais',
      summaryCommission: 'Comissão',
      summaryGoal: 'Meta de vendas',
      summaryBonus: 'Premiação recebida',
      summaryStatus: 'Situação da meta',
      summaryTotal: 'TOTAL A RECEBER',
    },
    privacyNote: '100% local no seu navegador — nenhum dado sai do seu dispositivo',
    faq: {
      heading: 'Como funciona o cálculo de comissão e premiação',
      step1Title: '1. Comissão sobre vendas',
      step1Body:
        'Multiplicamos o valor total das vendas pelo percentual de comissão e dividimos por 100. Exemplo: R$ 25.000,00 × 5% = R$ 1.250,00.',
      step2Title: '2. Bônus por meta atingida',
      step2Body:
        'Se o valor vendido for igual ou superior à meta definida, a premiação integral é somada ao total a receber. Caso contrário, o bônus permanece zerado.',
      faqHeading: 'Perguntas frequentes',
      q1: 'Posso usar percentuais com vírgula ou casas decimais?',
      a1: 'Sim. Basta digitar valores como 2,5 ou 7,75 no campo de percentual de comissão.',
      q2: 'E se a comissão não tiver premiação por meta?',
      a2: 'Informe 0 tanto na meta de vendas quanto na premiação para calcular apenas o valor percentual sobre as vendas.',
    },
    footer: {
      copy: 'CalculaComissão é uma ferramenta digital desenvolvida pela F2apps.',
      about: 'Sobre a F2apps',
      privacy: 'Política de privacidade',
      terms: 'Termos de uso',
      contact: 'Contato',
      visitSite: 'Visitar site da F2apps',
      close: 'Fechar',
      closeAria: 'Fechar janela',
      modals: {
        sobre: {
          title: 'Sobre a F2apps',
          paragraphs: [
            'A F2apps desenvolve micro e macro soluções digitais focadas no dia a dia de profissionais, equipes comerciais e pequenas empresas.',
            'O CalculaComissão faz parte do hub CaixaPrática: ferramentas rápidas, gratuitas e acessíveis em qualquer dispositivo sem precisar instalar programas pesados.',
          ],
        },
        privacidade: {
          title: 'Política de privacidade',
          paragraphs: [
            'O CalculaComissão opera 100% localmente no navegador do seu dispositivo. Nenhum valor de venda, percentual, meta ou premiação é enviado para servidores externos.',
            'Não exigimos cadastro, login ou cookies de rastreamento comercial. Ao atualizar ou fechar a página, os números informados são descartados.',
          ],
        },
        termos: {
          title: 'Termos de uso',
          paragraphs: [
            'O CalculaComissão é uma ferramenta gratuita de apoio ao cálculo de comissões e bonificações comerciais com base nos parâmetros informados pelo usuário.',
            'Os resultados têm caráter informativo e não substituem acordos trabalhistas, políticas internas de remuneração ou validações contábeis oficiais.',
          ],
        },
        contato: {
          title: 'Contato F2apps',
          paragraphs: [
            'Tem sugestões de melhorias ou precisa de soluções sob medida para sua operação comercial ou equipe de vendas?',
            'Fale diretamente com a equipe da F2apps pelo e-mail abaixo ou conheça nossos outros produtos na página inicial.',
          ],
        },
      },
    },
  },
  en: {
    locale: 'en',
    intlLocale: 'en-US',
    currencyCode: 'USD',
    currencyUnitHint: 'Currency ($)',
    nav: {
      guides: 'Guides',
      moreTools: 'All tools',
      themeLight: 'Light',
      themeDark: 'Dark',
      toLightAria: 'Switch to light theme',
      toDarkAria: 'Switch to dark theme',
      languageLabel: 'Language',
    },
    hero: {
      badge: 'Free tool',
      title: 'CalculaComissão',
      subtitle: 'Calculate sales commissions in seconds.',
      description:
        'Instantly see how much you or your sales team have earned across commissions and goal bonuses.',
    },
    form: {
      heading: 'Sales & Goal Details',
      subheading: 'Fill in the 4 fields below to compute your commission and bonus.',
      totalSalesLabel: 'Total sales amount',
      totalSalesPlaceholder: '$25,000.00',
      percentLabel: 'Commission rate',
      percentPlaceholder: '5%',
      percentHelper: 'Supports decimals (e.g. 4.5%)',
      goalLabel: 'Sales target for bonus',
      goalPlaceholder: '$20,000.00',
      bonusLabel: 'Bonus for reaching target',
      bonusPlaceholder: '$300.00',
      calculateBtn: 'Calculate commission',
      clearBtn: 'Clear fields',
      newCalcBtn: 'New calculation',
    },
    errors: {
      nonNegative: 'Please enter a value greater than or equal to zero.',
      salesRequired: 'Please enter the total sales amount.',
      salesInvalid: 'Enter a valid numeric amount.',
      salesNegative: 'Total sales cannot be negative.',
      percentRequired: 'Please enter the commission percentage.',
      percentInvalid: 'Enter a valid percentage (e.g. 5 or 5.5).',
      percentNegative: 'Commission percentage cannot be negative.',
      goalRequired: 'Enter the sales target (use 0 if there is no target).',
      goalInvalid: 'Enter a valid numeric value for the target.',
      goalNegative: 'Sales target cannot be negative.',
      bonusRequired: 'Enter the bonus amount (use 0 if there is no bonus).',
      bonusInvalid: 'Enter a valid numeric value for the bonus.',
      bonusNegative: 'Bonus amount cannot be negative.',
    },
    result: {
      heading: 'TOTAL PAYOUT',
      copyBtn: 'Copy result',
      copiedBtn: 'Copied!',
      whatsappBtn: 'Share on WhatsApp',
      goalMetMsg: 'Target reached! Bonus included.',
      goalMissedMsg: 'Target not reached. You will receive only your commission.',
      missingPrefix: 'You needed',
      missingSuffix: 'more in sales to hit the target of',
      commissionLabel: 'Calculated commission',
      bonusLabel: 'Bonus earned',
      goalStatusLabel: 'Target status',
      goalHitShort: 'Target reached',
      goalMissShort: 'Target not met',
      goalHitHint: 'Bonus added to total',
      goalMissHint: 'Commission only',
      ofWord: 'of',
      goalWord: 'Target',
      summaryTitle: 'Summary — CalculaComissão (F2apps)',
      summarySales: 'Total sales',
      summaryCommission: 'Commission',
      summaryGoal: 'Sales target',
      summaryBonus: 'Bonus earned',
      summaryStatus: 'Target status',
      summaryTotal: 'TOTAL PAYOUT',
    },
    privacyNote: '100% local in your browser — no data ever leaves your device',
    faq: {
      heading: 'How sales commission and bonus calculation works',
      step1Title: '1. Commission on total sales',
      step1Body:
        'We multiply total sales by your commission percentage and divide by 100. Example: $25,000.00 × 5% = $1,250.00.',
      step2Title: '2. Target bonus rule',
      step2Body:
        'If total sales are greater than or equal to your target, the full bonus is added to the final payout. Otherwise, the bonus remains zero.',
      faqHeading: 'Frequently asked questions',
      q1: 'Can I enter decimal commission rates?',
      a1: 'Yes. Enter values such as 2.5 or 7.75 in the commission rate field.',
      q2: 'What if there is no goal bonus?',
      a2: 'Enter 0 in both the sales target and bonus fields to compute only the sales commission.',
    },
    footer: {
      copy: 'CalculaComissão is a free digital utility developed by F2apps.',
      about: 'About F2apps',
      privacy: 'Privacy policy',
      terms: 'Terms of use',
      contact: 'Contact',
      visitSite: 'Visit F2apps website',
      close: 'Close',
      closeAria: 'Close modal',
      modals: {
        sobre: {
          title: 'About F2apps',
          paragraphs: [
            'F2apps develops practical micro and macro digital tools tailored for sales reps, small teams, and independent professionals.',
            'CalculaComissão is part of the CaixaPrática toolkit: fast, free web utilities ready on any device without heavy installs.',
          ],
        },
        privacidade: {
          title: 'Privacy policy',
          paragraphs: [
            'CalculaComissão runs 100% locally in your browser. No sales figures, rates, targets, or bonuses are transmitted to any server.',
            'There are no accounts, logins, or tracking cookies. Closing or refreshing the tab clears all entries.',
          ],
        },
        termos: {
          title: 'Terms of use',
          paragraphs: [
            'CalculaComissão is provided free of charge as a quick calculation aid based on the parameters entered by the user.',
            'Outputs are informational and do not replace formal employment agreements, compensation plans, or accounting audits.',
          ],
        },
        contato: {
          title: 'Contact F2apps',
          paragraphs: [
            'Have feature suggestions or need custom digital workflows for your sales operation?',
            'Reach out directly to the F2apps team via the email below or explore our other products.',
          ],
        },
      },
    },
  },
  es: {
    locale: 'es',
    intlLocale: 'es-419',
    currencyCode: 'USD',
    currencyUnitHint: 'Valores monetarios ($)',
    nav: {
      guides: 'Guías prácticas',
      moreTools: 'Más herramientas',
      themeLight: 'Claro',
      themeDark: 'Oscuro',
      toLightAria: 'Cambiar a tema claro',
      toDarkAria: 'Cambiar a tema oscuro',
      languageLabel: 'Idioma',
    },
    hero: {
      badge: 'Herramienta gratuita',
      title: 'CalculaComissão',
      subtitle: 'Calcula comisiones en segundos.',
      description:
        'Descubre al instante cuánto tienes por cobrar en ventas y bonificaciones por metas.',
    },
    form: {
      heading: 'Datos de venta y meta',
      subheading: 'Completa los 4 campos para calcular tu comisión y bono.',
      totalSalesLabel: 'Monto total de ventas',
      totalSalesPlaceholder: '$25,000.00',
      percentLabel: 'Porcentaje de comisión',
      percentPlaceholder: '5%',
      percentHelper: 'Acepta decimales (ej: 4.5%)',
      goalLabel: 'Meta de ventas para bono',
      goalPlaceholder: '$20,000.00',
      bonusLabel: 'Premio por alcanzar la meta',
      bonusPlaceholder: '$300.00',
      calculateBtn: 'Calcular comisión',
      clearBtn: 'Limpiar campos',
      newCalcBtn: 'Nuevo cálculo',
    },
    errors: {
      nonNegative: 'Ingresa un valor mayor o igual a cero.',
      salesRequired: 'Ingresa el monto total de ventas.',
      salesInvalid: 'Ingresa un monto numérico válido.',
      salesNegative: 'El monto de ventas no puede ser negativo.',
      percentRequired: 'Ingresa el porcentaje de comisión.',
      percentInvalid: 'Ingresa un porcentaje válido (ej: 5 o 5.5).',
      percentNegative: 'El porcentaje de comisión no puede ser negativo.',
      goalRequired: 'Ingresa la meta de ventas (usa 0 si no hay meta).',
      goalInvalid: 'Ingresa un valor numérico válido para la meta.',
      goalNegative: 'La meta de ventas no puede ser negativa.',
      bonusRequired: 'Ingresa el premio de la meta (usa 0 si no hay bono).',
      bonusInvalid: 'Ingresa un valor numérico válido para el premio.',
      bonusNegative: 'El valor del premio no puede ser negativo.',
    },
    result: {
      heading: 'TOTAL A RECIBIR',
      copyBtn: 'Copiar resultado',
      copiedBtn: '¡Copiado!',
      whatsappBtn: 'Enviar por WhatsApp',
      goalMetMsg: '¡Meta alcanzada! Bono incluido.',
      goalMissedMsg: 'Meta no alcanzada. Recibirás únicamente tu comisión.',
      missingPrefix: 'Faltaron',
      missingSuffix: 'en ventas para alcanzar la meta de',
      commissionLabel: 'Comisión calculada',
      bonusLabel: 'Bonificación recibida',
      goalStatusLabel: 'Estado de la meta',
      goalHitShort: 'Meta alcanzada',
      goalMissShort: 'Meta no alcanzada',
      goalHitHint: 'Bono sumado al total',
      goalMissHint: 'Solo comisión aplicada',
      ofWord: 'de',
      goalWord: 'Meta',
      summaryTitle: 'Resumen — CalculaComissão (F2apps)',
      summarySales: 'Ventas totales',
      summaryCommission: 'Comisión',
      summaryGoal: 'Meta de ventas',
      summaryBonus: 'Bonificación recibida',
      summaryStatus: 'Estado de la meta',
      summaryTotal: 'TOTAL A RECIBIR',
    },
    privacyNote: '100% local en tu navegador — ningún dato sale de tu dispositivo',
    faq: {
      heading: 'Cómo funciona el cálculo de comisión y bono',
      step1Title: '1. Comisión sobre ventas',
      step1Body:
        'Multiplicamos el total de ventas por el porcentaje de comisión y dividimos entre 100. Ejemplo: $25,000.00 × 5% = $1,250.00.',
      step2Title: '2. Bono por meta cumplida',
      step2Body:
        'Si el valor vendido es igual o superior a la meta definida, la bonificación completa se suma al total a recibir.',
      faqHeading: 'Preguntas frecuentes',
      q1: '¿Puedo usar porcentajes con decimales?',
      a1: 'Sí. Solo ingresa valores como 2.5 o 7.75 en el campo de porcentaje.',
      q2: '¿Y si no hay premio por meta?',
      a2: 'Ingresa 0 tanto en la meta como en el premio para calcular solo la comisión porcentual.',
    },
    footer: {
      copy: 'CalculaComissão es una herramienta digital desarrollada por F2apps.',
      about: 'Sobre F2apps',
      privacy: 'Política de privacidad',
      terms: 'Términos de uso',
      contact: 'Contacto',
      visitSite: 'Visitar sitio de F2apps',
      close: 'Cerrar',
      closeAria: 'Cerrar ventana',
      modals: {
        sobre: {
          title: 'Sobre F2apps',
          paragraphs: [
            'F2apps desarrolla micro y macro soluciones digitales pensadas para vendedores, equipos comerciales y pequeñas empresas.',
            'CalculaComissão forma parte de CaixaPrática: herramientas rápidas, gratuitas y accesibles en cualquier dispositivo sin instalaciones pesadas.',
          ],
        },
        privacidade: {
          title: 'Política de privacidad',
          paragraphs: [
            'CalculaComissão funciona 100% de forma local en tu navegador. Ningún dato de ventas, porcentaje o meta se envía a servidores externos.',
            'No requiere registro ni cookies de seguimiento comercial. Al cerrar o recargar la pestaña todo se descarta.',
          ],
        },
        termos: {
          title: 'Términos de uso',
          paragraphs: [
            'CalculaComissão es una herramienta gratuita de apoyo para estimar comisiones comerciales según los datos ingresados.',
            'Los resultados son informativos y no sustituyen acuerdos laborales ni liquidaciones contables oficiales.',
          ],
        },
        contato: {
          title: 'Contacto F2apps',
          paragraphs: [
            '¿Tienes sugerencias o necesitas herramientas a medida para tu equipo de ventas?',
            'Escríbenos directamente al correo de abajo o conoce nuestros otros productos en el sitio principal.',
          ],
        },
      },
    },
  },
};
