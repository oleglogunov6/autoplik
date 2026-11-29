// Сама сторінка: збираємо всі розділи по черзі
import { DICTS } from '@/lib/content';
import Booking from '@/components/Booking';
import Calculator from '@/components/Calculator';
import Contacts from '@/components/Contacts';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Promises from '@/components/Promises';
import { SelectionProvider } from '@/components/SelectionContext';
import StickyBar from '@/components/StickyBar';
import Steps from '@/components/Steps';

export default async function Page({ params }) {
  const { lang } = await params;
  const t = DICTS[lang];
  return (
    <>
      <Header lang={lang} t={t} />
      <SelectionProvider>
        <main>
          <Hero lang={lang} t={t} />
          <Calculator lang={lang} />
          <Steps t={t} />
          <Promises t={t} />
          <Booking lang={lang} />
          <Faq t={t} />
          <Contacts lang={lang} t={t} />
        </main>
      </SelectionProvider>
      <Footer t={t} />
      <StickyBar t={t} />
    </>
  );
}
