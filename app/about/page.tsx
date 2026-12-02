import { Metadata } from 'next';
import AboutLanding from './AboutLanding';
import { BreadcrumbSchema } from '@/components/SchemaMarkup';

export const metadata: Metadata = {
  title: 'Our Movement | JIRANI MZALENDO ASILI PARTY',
  description: 'Learn about the JIRANI MZALENDO ASILI PARTY, Dr. Isaac Newton Kinity, and our mission to transform Kenya through integrity, economic development, and service to all Kenyans.',
  keywords: ['JIRANI MZALENDO ASILI PARTY', 'Isaac Newton Kinity', 'Kenya', 'political party', 'vision 2027', 'integrity'],
  openGraph: {
    title: 'Our Movement | JIRANI MZALENDO ASILI PARTY',
    description: 'Learn about the JIRANI MZALENDO ASILI PARTY and our mission to transform Kenya.',
    images: [
      {
        url: '/isaac_kinity-logo.jpeg',
        width: 784,
        height: 784,
        alt: 'JIRANI MZALENDO ASILI PARTY - Kenya 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Movement | JIRANI MZALENDO ASILI PARTY',
    description: 'Learn about the JIRANI MZALENDO ASILI PARTY and our mission to transform Kenya.',
    images: ['/isaac_kinity-logo.jpeg'],
  },
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', path: '/' },
          { name: 'Our Movement', path: '/about' },
        ]}
      />
      <AboutLanding />
    </>
  );
}
