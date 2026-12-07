/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import {
  SiteLocaleProvider,
  getInitialSiteLocale,
} from './i18n/siteTranslations';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FoundersSection } from './components/FoundersSection';
import { SolutionsSection } from './components/SolutionsSection';
import { UseCasesSection } from './components/UseCasesSection';
import { ProductsSection } from './components/ProductsSection';
import { BenefitsSection } from './components/BenefitsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const locale = getInitialSiteLocale();

  return (
    <SiteLocaleProvider locale={locale}>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#F5F5F4] text-[#171A3B]">
          <Navbar />
          <main>
            <HeroSection />
            <AboutSection />
            <FoundersSection />
            <SolutionsSection />
            <UseCasesSection />
            <ProductsSection />
            <BenefitsSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </SiteLocaleProvider>
  );
}
