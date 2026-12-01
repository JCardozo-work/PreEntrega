import { Helmet } from "react-helmet-async";

const SITE = "El Pique";
const DEFAULT_DESCRIPTION =
  "Tienda online de artículos de pesca: cañas, reels, señuelos y accesorios para río, laguna y mar.";

//Cambia el <title> y las etiquetas <meta> según la página
export const Seo = ({ title, description = DEFAULT_DESCRIPTION }) => {
  const fullTitle = title ? `${title} | ${SITE}` : `${SITE} | Artículos de pesca`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
    </Helmet>
  );
};
