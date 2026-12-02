import { Metadata } from 'next';
import FAQContent from './FAQContent';
import { BreadcrumbSchema } from '@/components/SchemaMarkup';

export const metadata: Metadata = {
  title: 'FAQ | JIRANI MZALENDO ASILI PARTY',
  description: 'Frequently asked questions about Dr. Isaac Newton Kinity, the JIRANI MZALENDO ASILI PARTY, and our vision for Kenya 2027.',
  keywords: ['FAQ', 'questions', 'Kenya 2027', 'Dr. Kinity', 'JIRANI MZALENDO ASILI PARTY', 'policies'],
  openGraph: {
    title: 'FAQ | JIRANI MZALENDO ASILI PARTY',
    description: 'Find answers to commonly asked questions about our campaign.',
    images: [{ url: '/isaac_kinity-logo.jpeg', width: 784, height: 784 }],
  },
  alternates: { canonical: '/faq' },
};

export default function FAQPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', path: '/' },
          { name: 'FAQ', path: '/faq' },
        ]}
      />
      <FAQContent />
    </>
  );
}
