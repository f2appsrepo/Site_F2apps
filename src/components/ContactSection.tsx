import React, { useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { InView } from './motion-primitives/in-view';
import { BrandGeometricFrames } from './BrandGeometricFrames';

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [interest, setInterest] = useState('Sistemas de Gestão');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome.';
    }
    const cleanContact = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    const isPhone = cleanContact.replace(/\D/g, '').length >= 10;
    if (!cleanContact || (!isEmail && !isPhone)) {
      nextErrors.contact = 'Informe um e-mail ou WhatsApp válido (com DDD).';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Descreva brevemente sua dúvida ou necessidade.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setContact('');
    setInterest('Sistemas de Gestão');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <BrandGeometricFrames
        variant="light"
        className="absolute -bottom-24 -left-24 hidden h-64 w-64 opacity-25 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <InView className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-[#4E556B]">
              Contato
            </p>
            <h2 className="mt-2 text-balance font-[Poppins] text-3xl font-bold tracking-tight text-[#171A3B] sm:text-4xl">
              Tirar minhas dúvidas
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#4E556B]">
              Quer entender como nossas soluções no WhatsApp podem organizar sua rotina
              profissional ou conhecer melhor o PS.AÍ? Envie sua mensagem para a equipe da
              F2 APPS.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#171A3B]/10 pt-6 text-sm text-[#171A3B]">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#4E556B]" aria-hidden="true" />
                <a
                  href="mailto:contato.f2apps@gmail.com"
                  className="font-medium underline-offset-4 hover:underline"
                >
                  contato.f2apps@gmail.com
                </a>
              </div>
              <p className="text-xs text-[#4E556B]">
                Instagram: @F2.APPS · Site oficial: f2apps.com
              </p>
            </div>
          </InView>

          <InView
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-[#171A3B]/12 bg-[#F5F5F4] p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-4 py-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#7FC6A4]/25 text-[#171A3B]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-[Poppins] text-xl font-bold text-[#171A3B]">
                    Mensagem enviada com sucesso
                  </h3>
                  <p className="mx-auto max-w-md text-sm leading-relaxed text-[#4E556B]">
                    Obrigado, <strong>{name}</strong>. Recebemos sua dúvida sobre{' '}
                    <strong>{interest}</strong> e responderemos em breve através de{' '}
                    <strong>{contact}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-2 inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-[#171A3B]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#171A3B] transition-colors hover:bg-[#171A3B] hover:text-white"
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-sm font-semibold text-[#171A3B]"
                      >
                        Nome completo
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Seu nome"
                        className="min-h-[44px] w-full rounded-lg border border-[#171A3B]/15 bg-white px-4 text-sm text-[#171A3B] placeholder:text-[#7E869D] focus:border-[#171A3B] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-info"
                        className="mb-1.5 block text-sm font-semibold text-[#171A3B]"
                      >
                        E-mail ou WhatsApp
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="email@dominio.com ou (11) 99999-9999"
                        className="min-h-[44px] w-full rounded-lg border border-[#171A3B]/15 bg-white px-4 text-sm text-[#171A3B] placeholder:text-[#7E869D] focus:border-[#171A3B] focus:outline-none"
                      />
                      {errors.contact && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.contact}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="mb-1.5 block text-sm font-semibold text-[#171A3B]"
                    >
                      Assunto de interesse
                    </label>
                    <select
                      id="contact-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="min-h-[44px] w-full rounded-lg border border-[#171A3B]/15 bg-white px-4 text-sm text-[#171A3B] focus:border-[#171A3B] focus:outline-none"
                    >
                      <option value="Sistemas de Gestão">Sistemas de Gestão</option>
                      <option value="Soluções para Operações">
                        Soluções para Operações
                      </option>
                      <option value="PS.AÍ (Psicólogos)">PS.AÍ (Psicólogos)</option>
                      <option value="CaixaPrática">CaixaPrática</option>
                      <option value="Mini.Bio">Mini.Bio</option>
                      <option value="Dúvidas Gerais">Dúvidas Gerais</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-sm font-semibold text-[#171A3B]"
                    >
                      Como podemos ajudar?
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Conte um pouco sobre a sua rotina de atendimentos..."
                      className="w-full rounded-lg border border-[#171A3B]/15 bg-white p-4 text-sm text-[#171A3B] placeholder:text-[#7E869D] focus:border-[#171A3B] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg bg-[#7FC6A4] px-6 py-3 text-sm font-semibold text-[#171A3B] transition-colors duration-150 hover:bg-[#6AB591] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171A3B]"
                  >
                    <span>Enviar dúvida</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </InView>
        </div>
      </div>
    </section>
  );
}
