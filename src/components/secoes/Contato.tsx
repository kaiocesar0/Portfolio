import { perfil } from "@/content";
import { IgrejinhaSilhueta } from "../decor/Igrejinha";
import { BotaoCopiar } from "../ui/BotaoCopiar";

/**
 * Contato do Sutil: a seção laranja do café, com a igrejinha ao fundo.
 * Nos outros universos o contato é o bloco do rodapé.
 */
export function Contato() {
  const { email } = perfil.links;
  return (
    <section
      id="contato"
      aria-labelledby="titulo-contato"
      className="relative overflow-hidden bg-(--sutil-cafe) text-(--sutil-cafe-texto)"
    >
      <IgrejinhaSilhueta className="absolute right-[5%] bottom-0 h-auto w-[min(34vw,400px)]" />
      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-8 px-5 pt-24 pb-20 sm:px-8 sm:pt-[104px]">
        <h2
          id="titulo-contato"
          className="m-0 max-w-[14ch] font-titulo text-[clamp(44px,7vw,104px)] leading-[.95] font-extrabold tracking-[-0.04em]"
        >
          Bora tomar um café?
        </h2>
        <a
          href={email.href}
          className="inline-flex min-h-16 max-w-full items-center self-start rounded-full bg-(--sutil-cafe-cta) px-6 text-[clamp(17px,2.2vw,28px)] font-bold break-all text-(--sutil-cafe-cta-texto) no-underline transition-transform hover:-translate-y-0.5 motion-reduce:transition-none sm:px-[30px]"
        >
          {email.endereco}
        </a>
        <BotaoCopiar
          texto={email.endereco}
          iconeAntes
          className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-current bg-transparent px-5 font-bold text-inherit"
        >
          Copiar e-mail
        </BotaoCopiar>
      </div>
    </section>
  );
}
