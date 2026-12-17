/**
 * Endereço público do site, usado nas URLs absolutas (Open Graph, sitemap).
 * Defina NEXT_PUBLIC_SITE_URL quando houver domínio próprio; na Vercel, sem
 * ela, vale o domínio de produção do projeto.
 */
export const URL_DO_SITE = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
);

export const DESCRICAO =
  "Kaio Cabral, dev full stack e Assessor de Tecnologia na Defensoria Pública de Santa Catarina. Construo software de ponta a ponta, do problema à entrega.";
