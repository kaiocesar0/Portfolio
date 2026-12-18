import { navegacao, perfil } from "@/content";
import type { TemaId } from "@/themes/ids";
import { LinkExterno } from "../LinkExterno";
import { Faixa } from "../decor/Faixa";
import { IgrejinhaContorno } from "../decor/Igrejinha";
import { Logo } from "../marca/Logo";
import { BotaoCopiar } from "../ui/BotaoCopiar";
import { Icone } from "../ui/Icone";

const paginas = navegacao.map((n) => ({
  href: `#${n.id}`,
  rotulo: n.id === "experiencia" ? "Experiências" : n.rotulo,
}));

/** Rodapé. Fora do Sutil, ele é também a seção de contato (#contato). */
export function Rodape({ tema }: { tema: TemaId }) {
  const { email, linkedin, github } = perfil.links;
  const ehContato = tema !== "sutil";
  return (
    <footer
      id={ehContato ? "contato" : undefined}
      className="border-t border-linha bg-superficie"
    >
      <div className="mx-auto grid max-w-[1240px] gap-8 px-5 pt-14 pb-9 sm:grid-cols-2 sm:px-8 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
        <div className="flex flex-col gap-3">
          <Logo
            variante="assinatura"
            tamanho={40}
            titulo="Kaio Cabral"
            className="text-texto"
          />
          <p className="m-0 max-w-[34ch] text-[15px] leading-normal text-texto-2">
            {perfil.frase}
          </p>
          {ehContato && <IgrejinhaContorno className="text-texto opacity-35" />}
        </div>

        <ColunaRodape titulo="Páginas">
          {paginas.map((p) => (
            <li key={p.href}>
              <a href={p.href} className={linkRodape}>
                {p.rotulo}
              </a>
            </li>
          ))}
        </ColunaRodape>

        <ColunaRodape titulo="Redes">
          {[linkedin, github].map((rede) => (
            <li key={rede.href}>
              <LinkExterno href={rede.href} className={linkRodape}>
                {rede.rotulo}
                <Icone nome="externo" tamanho={13} />
              </LinkExterno>
            </li>
          ))}
        </ColunaRodape>

        <div>
          <h2 className={tituloColuna}>Contato</h2>
          <BotaoCopiar
            texto={email.endereco}
            rotulo={`Copiar e-mail ${email.endereco}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-linha bg-fundo px-3.5 text-sm font-semibold break-all text-texto"
          >
            {email.endereco}
          </BotaoCopiar>
        </div>
      </div>
      <p className="mx-auto my-0 max-w-[1240px] border-t border-linha px-5 pt-4 pb-24 font-mono text-xs text-texto-2 sm:px-8 sm:pb-[88px]">
        © 2026 Kaio Cabral · feito com café em São José, SC
      </p>
      <Faixa className="h-2" />
    </footer>
  );
}

const tituloColuna =
  "m-0 mb-2.5 font-mono text-[12.5px] font-bold text-texto-2";
const linkRodape =
  "inline-flex min-h-11 items-center gap-1.5 text-texto no-underline hover:underline";

function ColunaRodape({
  titulo,
  children,
}: {
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className={tituloColuna}>{titulo}</h2>
      <ul className="m-0 flex list-none flex-col p-0">{children}</ul>
    </div>
  );
}
