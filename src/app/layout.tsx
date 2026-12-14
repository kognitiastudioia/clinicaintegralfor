import type { Metadata, Viewport } from 'next';
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const SITE_TITLE = 'Clínica Integral Fortaleza | Bienestar y Orientación';
const SITE_DESCRIPTION =
  'Orientación confidencial y acompañamiento residencial y ambulatorio integral para personas adultas y sus familias en espacios rodeados de naturaleza en Chile.';

export const viewport: Viewport = {
  themeColor: '#95C2AE',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/assets/images/logo.png',
    apple: '/assets/images/logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    siteName: 'Clínica Integral Fortaleza',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/assets/aistudio/foto-3_71eeb97e.jpeg',
        alt: 'Casa principal, jardines y piscina exterior de Clínica Integral Fortaleza',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/assets/aistudio/foto-3_71eeb97e.jpeg'],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      name: 'Clínica Integral Fortaleza',
      description:
        'Orientación confidencial y programas residenciales y ambulatorios de bienestar integral para personas adultas y sus familias en Chile.',
      telephone: '+56933645558',
      image: '/assets/aistudio/foto-3_71eeb97e.jpeg',
      areaServed: {
        '@type': 'Country',
        name: 'Chile',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '08:30',
          closes: '21:00',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '¿Quiénes pueden ingresar al programa residencial y ambulatorio?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Nuestros programas residencial y ambulatorio están orientados a personas adultas mayores de 18 años que requieran un acompañamiento profesional estructurado para recuperar su equilibrio y bienestar integral.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Puedo consultar desde otra región?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sí, recibimos consultas de todo Chile mediante orientación telefónica o por videollamada para evaluar el caso y revisar alternativas de seguimiento ambulatorio y residencial.',
          },
        },
        {
          '@type': 'Question',
          name: '¿La atención es confidencial?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sí. Toda consulta se maneja con absoluta privacidad, ética profesional y respeto desde el primer contacto.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Puedo consultar por un familiar?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sí, en muchas ocasiones el primer contacto lo realiza un familiar cercano, pareja o red de apoyo.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Cómo funciona el proceso de ingreso?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Comienza con una orientación inicial confidencial, continúa con una evaluación inicial profesional y luego se presenta una propuesta de acompañamiento residencial o ambulatorio.',
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      className={`scroll-smooth ${plusJakartaSans.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#FAF9F6] text-[#1B3B48] antialiased selection:bg-[#95C2AE]/35 selection:text-[#1B3B48]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
