type LoadingIndicatorProps = {
  /** Se true, ocupa apenas o container pai (não fixa na tela toda) */
  inline?: boolean;
  /** Se true, aplica backdrop translúcido atrás do spinner */
  backdrop?: boolean;
  /** Texto para leitores de tela */
  srText?: string;
};

export default function LoadingIndicator({
  inline = false,
  backdrop = false,
  srText = "Carregando...",
}: LoadingIndicatorProps) {
  // Container: inline => relativo ao pai; overlay => fixa na viewport
  const containerClass = inline
    ? "relative w-full h-full"
    : "fixed inset-0 z-[3000] w-full h-full";

  // Backdrop opcional
  const backdropClass = backdrop ? "bg-black/30" : "";


  const layoutClass = "flex items-start justify-center pt-75";

  return (
    <div className={`${containerClass} ${backdropClass}`}>
      <div className={layoutClass}>
        <div role="status" aria-live="polite" className="relative">
          <span className="sr-only">{srText}</span>
          {/* "Bola" que expande e some, como o sk-scaleout */}
          <div className="w-10 h-10 rounded-full bg-sky-400 animate-ping" />
        </div>
      </div>
    </div>
  );
}
