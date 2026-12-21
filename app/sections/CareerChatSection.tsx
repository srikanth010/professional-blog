import CareerChat from "@/components/CareerChat";

export function CareerChatSection() {
  return (
    <section id="chat" className="section pb-12 pt-24 sm:pt-28">
      <div className="mb-8 flex items-center gap-5">
        <video
          playsInline
          autoPlay
          muted
          loop
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none h-20 w-20 shrink-0 rounded-full object-cover sm:h-24 sm:w-24"
        >
          <source src="/avatar.mp4" type="video/mp4" />
        </video>
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl">Ask about my work</h2>
          <p className="mt-1 text-sm text-muted">
            An LLM-backed chat I set up for this site. Fine for quick
            questions; for anything important, email me.
          </p>
        </div>
      </div>
      <CareerChat inline />
    </section>
  );
}
