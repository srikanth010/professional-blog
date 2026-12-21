import ContactForm from "@/components/ContactForm";

export function Contact() {
  return (
    <section id="contact" className="section scroll-mt-20 pb-24">
      <div className="grid gap-10 border-t border-card-border pt-10 md:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl">Get in touch</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Planning an AEM migration, need a tech lead, or want to compare
            notes on AEMaaCS? Send me a message.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Open to contract, full-time and consulting work.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
