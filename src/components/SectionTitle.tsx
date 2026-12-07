import Ecg from "./Ecg";
import Reveal from "./Reveal";

export default function SectionTitle({ eyebrow, title, text, center = false }: { eyebrow?: string; title: string; text?: string; center?: boolean }) {
  return (
    <Reveal className={`mb-10 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand">{eyebrow}</p>}
      <h2 className="text-3xl font-light md:text-4xl">{title}</h2>
      <Ecg className={`mt-3 ${center ? "mx-auto" : ""}`} width={110} />
      {text && <p className="mt-3 text-muted">{text}</p>}
    </Reveal>
  );
}
