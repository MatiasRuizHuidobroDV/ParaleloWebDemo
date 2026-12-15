import Head from 'next/head';
import Header from '../src/components/Header';
import Hero from '../src/components/Hero';
import About from '../src/components/About';
import Services from '../src/components/Services';
import Portfolio from '../src/components/Portfolio';
import Footer from '../src/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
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
      </Head>
      <Header />
      <main>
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
