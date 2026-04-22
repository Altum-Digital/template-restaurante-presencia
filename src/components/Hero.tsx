import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";
import { useCounter } from "@/hooks/useCounter";

export function Hero() {
  const { business, contact } = siteConfig;
  const years = useCounter(business.yearsExperience ?? 10, 1400);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white pt-28 pb-20">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand/90 via-brand/40 to-transparent pointer-events-none" />

      {/* Accent glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <span className="inline-block px-3 py-1 bg-accent/15 text-accent text-xs font-semibold rounded-full border border-accent/30 mb-5 uppercase tracking-wider">
            {business.cuisineType}
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tightest mb-5">
            {business.tagline}
          </h1>
          <p className="text-slate-200 text-lg leading-relaxed mb-8 max-w-lg">
            {business.shortDescription}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola, me gustaría hacer una reserva.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-accent hover:brightness-110 text-white font-semibold rounded-xl transition inline-flex items-center gap-2 shadow-lg shadow-accent/30"
            >
              <Icon name="calendar" className="w-5 h-5" />
              Reservar mesa
            </a>
            <a
              href="#menu"
              className="px-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-xl transition inline-flex items-center gap-2 backdrop-blur"
            >
              Ver el menú
              <Icon name="arrow" className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-10 flex items-center gap-8 text-sm">
            <div ref={years.ref}>
              <p className="text-3xl font-display font-bold text-white tabular-nums">{years.value}+</p>
              <p className="text-slate-300 text-xs uppercase tracking-wider">Años de tradición</p>
            </div>
            <div className="h-10 w-px bg-white/15" />
            <div>
              <p className="text-3xl font-display font-bold text-white">{business.priceRange}</p>
              <p className="text-slate-300 text-xs uppercase tracking-wider">Rango de precios</p>
            </div>
          </div>
        </div>

        <div className="relative hidden md:block animate-fade-up" style={{ animationDelay: "0.15s" }}>
          <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1000&q=80"
              alt={business.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 bg-white text-brand rounded-xl shadow-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
              <Icon name="star" className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold text-sm">4.9 / 5 en Google</p>
              <p className="text-xs text-ink-muted">Más de 500 reseñas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
