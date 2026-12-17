import { Cabecalho } from "@/components/Cabecalho";
import { Contato } from "@/components/sections/Contato";
import { Experiencia } from "@/components/sections/Experiencia";
import { Hero } from "@/components/sections/Hero";
import { Projetos } from "@/components/sections/Projetos";
import { Sobre } from "@/components/sections/Sobre";
import { Universos } from "@/components/sections/Universos";
import { TrocarUniverso } from "@/components/TrocarUniverso";
import { lerTema } from "@/themes/servidor";

export default async function Home() {
  const tema = await lerTema();
  return (
    <>
      <Cabecalho tema={tema} />
      <main>
        <Hero tema={tema} />
        <Projetos tema={tema} />
        <Sobre tema={tema} />
        <Universos tema={tema} />
        <Experiencia tema={tema} />
        <Contato tema={tema} />
      </main>
      <TrocarUniverso tema={tema} />
    </>
  );
}
