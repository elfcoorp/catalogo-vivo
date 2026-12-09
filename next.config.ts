import type { NextConfig } from "next";

/**
 * LIGAS CORTAS PARA WHATSAPP — 10 de diciembre de 2026.
 *
 * WhatsApp suelta la liga a las 198 letras: lo que sigue llega como texto
 * suelto y el chat se abre con el mensaje mocho (está medido; ver
 * herramientas/mensaje-duenos.mjs del ERP).
 *
 * Una liga a la ficha de una máquina ya no cabe junto con el saludo:
 *   /producto/linea-tomate-grape-4x12  son 33 letras, y encodeURIComponent
 *   las vuelve más porque escapa las diagonales.
 *
 * Por eso cada máquina que se manda por nombre tiene su atajo de 3 o 4
 * letras. /g/grape pesa 8 en vez de 33, y el mensaje vuelve a caber.
 * Al agregar una máquina al catálogo NO hay que tocar esto: sólo se le pone
 * atajo a la que se vaya a mandar por WhatsApp apuntando a su ficha.
 */
const ATAJOS: Record<string, string> = {
  grape: "linea-tomate-grape-4x12",
  saladette: "linea-tomate-saladette-2x13",
  aweta: "linea-aweta-pepino-europeo",
  tripack: "linea-tripack-pepino-europeo",
  "6x50": "clasificadora-6x50-inoxidable",
  "4x21": "clasificadora-ciu-4x21-tomate",
  "2x7": "linea-ciu-2x7-tomate-aguacate",
  roma: "linea-tomate-roma-4x24",
  citricos: "linea-citricos",
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(ATAJOS).map(([atajo, slug]) => ({
      source: "/g/" + atajo,
      destination: "/producto/" + slug,
      permanent: false, // la ?c= del contacto se va sola con el redirect
    }));
  },
};

export default nextConfig;
