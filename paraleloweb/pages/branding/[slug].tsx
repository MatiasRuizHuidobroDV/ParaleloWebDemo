import Head from 'next/head';
import type { GetStaticPaths, GetStaticProps } from 'next';
import { BRANDING_CASES } from '../../src/branding';
import { assetPath } from '../../src/utils/assetPath';
import BrandingCasePage from '../../src/components/BrandingCasePage';

type Props = { slug: string };

export const getStaticPaths: GetStaticPaths = () => ({
  paths: BRANDING_CASES.map((c) => ({ params: { slug: c.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => ({
  props: { slug: String(params?.slug) },
});

export default function BrandingCase({ slug }: Props) {
  const brand = BRANDING_CASES.find((c) => c.slug === slug)!;
  return (
    <>
      <Head>
        <title>{`${brand.name} | Branding — PARALELO`}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={brand.summary} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${brand.name} | Branding — PARALELO`} />
        <meta property="og:description" content={brand.summary} />
        <meta property="og:locale" content="es_AR" />
        <meta name="theme-color" content={brand.accent} />
        <link rel="icon" type="image/svg+xml" href={assetPath('logo-icon.svg')} />
      </Head>
      <BrandingCasePage slug={slug} />
    </>
  );
}
