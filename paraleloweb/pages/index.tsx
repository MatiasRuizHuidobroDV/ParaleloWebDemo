import Head from 'next/head';
import { assetPath } from '../src/utils/assetPath';
import Header from '../src/components/Header';
import VideoIntro from '../src/components/VideoIntro';
import Hero from '../src/components/Hero';
import About from '../src/components/About';
import Services from '../src/components/Services';
import Portfolio from '../src/components/Portfolio';
import Footer from '../src/components/Footer';
import PageDecor from '../src/components/PageDecor';

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-x-clip bg-white">
      <PageDecor />
      <Head>
        <title>PARALELO | Agencia multimedia — diseño, web y audiovisual</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="PARALELO integra diseño gráfico, web, audiovisual y experiencia digital en una sola agencia multimedia argentina."
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="PARALELO | Agencia multimedia" />
        <meta
          property="og:description"
          content="Diseño que vive en mundos paralelos: gráfico, web, audiovisual y motion."
        />
        <meta property="og:locale" content="es_AR" />
        <meta name="theme-color" content="#020617" />
        <link rel="icon" type="image/svg+xml" href={assetPath('logo-icon.svg')} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'PARALELO',
              description:
                'Agencia multimedia argentina: diseño gráfico, web, audiovisual y motion graphics.',
              email: 'somos.paralelo.ar@gmail.com',
              address: { '@type': 'PostalAddress', addressLocality: 'Buenos Aires', addressCountry: 'AR' },
            }),
          }}
        />
      </Head>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-white focus:text-gray-900 focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Saltar al contenido
      </a>
      <Header />
      <VideoIntro />
      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        {/* Testimonials hidden until real client quotes replace the placeholders in src/constants.ts */}
      </main>
      <Footer />
    </div>
  );
}
