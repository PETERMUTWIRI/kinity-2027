import { Metadata } from 'next';
import PressContent from './PressContent';
import { BreadcrumbSchema } from '@/components/SchemaMarkup';

export const metadata: Metadata = {
  title: 'Press | JIRANI MZALENDO ASILI PARTY',
  description: 'Media resources, press releases, and contact information for journalists covering the JIRANI MZALENDO ASILI PARTY and Dr. Isaac Newton Kinity\'s 2027 presidential campaign.',
  keywords: ['press', 'media', 'press kit', 'journalists', 'interviews', 'Kenya', 'campaign'],
  openGraph: {
    title: 'Press | JIRANI MZALENDO ASILI PARTY',
    description: 'Media resources and press contact for the 2027 presidential campaign.',
    images: [{ url: '/isaac_kinity-logo.jpeg', width: 784, height: 784 }],
  },
  alternates: { canonical: '/press' },
};

export default function PressPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', path: '/' },
          { name: 'Press', path: '/press' },
        ]}
      />
      <PressContent />
    </>
  );
}
