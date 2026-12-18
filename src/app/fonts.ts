import {
  Alegreya_Sans,
  Figtree,
  JetBrains_Mono,
  Marcellus,
  Public_Sans,
  Unbounded,
} from "next/font/google";
import localFont from "next/font/local";

// Sutil e Multiverso: Unbounded + Figtree (pré-carregadas, Sutil é o padrão).
const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--ff-unbounded",
  display: "swap",
});
const figtree = Figtree({
  subsets: ["latin"],
  variable: "--ff-figtree",
  display: "swap",
});

// Detalhes em mono nos 4 universos (pílulas, datas, contadores).
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--ff-mono",
  display: "swap",
});

// Lote e Oficina. Também aparecem nas fatias da seção Universos.
// Saira Stencil One saiu da lista do next/font/google (só existe a variável
// "Saira Stencil", mais fina). O arquivo latin vem do Google Fonts (licença
// OFL) e fica no projeto para o Lote ficar igual ao design.
const saira = localFont({
  src: "./fontes/SairaStencilOne-latin.woff2",
  weight: "400",
  variable: "--ff-saira",
  display: "swap",
  preload: false,
});
const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--ff-public",
  display: "swap",
  preload: false,
});
const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--ff-marcellus",
  display: "swap",
  preload: false,
});
const alegreya = Alegreya_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--ff-alegreya",
  display: "swap",
  preload: false,
});

export const variaveisDeFonte = [
  unbounded,
  figtree,
  mono,
  saira,
  publicSans,
  marcellus,
  alegreya,
]
  .map((f) => f.variable)
  .join(" ");
