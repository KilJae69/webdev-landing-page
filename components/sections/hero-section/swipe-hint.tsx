export default function SwipeHint() {
  return (
    <div
      className="
        pointer-events-none absolute -top-7 left-1/2 z-30 -translate-x-1/2
        lg:hidden text-white/70
      "
      aria-hidden="true"
    >
      <div className="rounded-full bg-black/20 px-2.5 py-1 backdrop-blur-sm">
        <div className="flex items-center gap-1.5">
          {/* left chevrons */}
          <svg
            className="size-3 opacity-80 animate-[hint-left_1.6s_ease-in-out_infinite] motion-reduce:animate-none"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>

          {/* dot that gently slides */}
          <div className="relative">
            <div className="size-2.5 rounded-full bg-white/80" />
            <div className="absolute inset-0 -z-10 animate-[hint-pulse_1.6s_ease-in-out_infinite] motion-reduce:animate-none" />
          </div>

          {/* right chevrons */}
          <svg
            className="size-3 opacity-80 animate-[hint-right_1.6s_ease-in-out_infinite] motion-reduce:animate-none"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M9 6l6 6-6 6" />
          </svg>
        </div>
      </div>

      {/* screen-reader helper */}
      <span className="sr-only">Prevucite vodoravno da vidite više stavki</span>

      {/* local keyframes; small and self-contained */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
@keyframes hint-left { 
  0%, 100% { transform: translateX(6px); opacity: .5 }
  50% { transform: translateX(0); opacity: 1 }
}
@keyframes hint-right { 
  0%, 100% { transform: translateX(-6px); opacity: .5 }
  50% { transform: translateX(0); opacity: 1 }
}
@keyframes hint-pulse {
  0%, 100% { transform: translateX(-4px) }
  50% { transform: translateX(4px) }
}
        `,
        }}
      />
    </div>
  );
}