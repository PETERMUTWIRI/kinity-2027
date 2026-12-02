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
        url: '/images/about/party-overview.jpg',
        width: 1200,
        height: 630,
        alt: 'JIRANI MZALENDO ASILI PARTY - Kenya\'s Hope 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Movement | JIRANI MZALENDO ASILI PARTY',
    description: 'Learn about the JIRANI MZALENDO ASILI PARTY and our mission to transform Kenya.',
    images: ['/images/about/party-overview.jpg'],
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
