import { SvgBruto } from "./SvgBruto";
import { igrejinha } from "./svgs";

/** Igrejinha da Pampulha em traço duplo desalinhado. */
export default function Igrejinha() {
  return <SvgBruto dados={igrejinha} className="block h-auto w-full" />;
}
