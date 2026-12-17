import {
  Alegreya_Sans,
  Figtree,
  Marcellus,
  Public_Sans,
  Saira_Stencil,
  Unbounded,
} from "next/font/google";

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

// Lote e Oficina. Também aparecem nas fatias da seção Universos.
const saira = Saira_Stencil({
  subsets: ["latin"],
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
  saira,
  publicSans,
  marcellus,
  alegreya,
]
  .map((f) => f.variable)
  .join(" ");
