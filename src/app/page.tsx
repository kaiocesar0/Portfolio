import { Cabecalho } from "@/components/Cabecalho";
import { Secoes } from "@/components/sections/Secoes";
import { TrocarUniverso } from "@/components/TrocarUniverso";
import { lerTema } from "@/themes/servidor";

export default async function Home() {
  const tema = await lerTema();
  return (
    <>
      <Cabecalho tema={tema} />
      <main>
        <Secoes tema={tema} />
      </main>
      <TrocarUniverso tema={tema} />
    </>
  );
}
