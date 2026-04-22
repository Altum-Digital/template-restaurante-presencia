import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";
import { useReveal } from "@/hooks/useReveal";

export function Chef() {
  const { chef, business } = siteConfig;
  const { ref, inView } = useReveal<HTMLDivElement>();

  if (!chef) return null;

  return (
    <section className="py-24 bg-white">
      <div ref={ref} className={`max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center reveal ${inView ? "reveal-in" : ""}`}>
        <div className="order-2 md:order-1">
          <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
            Detrás de la cocina
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mb-4 tracking-tightest">
            {chef.name}
          </h2>
          <p className="font-display font-semibold text-accent text-lg mb-5">{chef.title}</p>
          <p className="text-ink-muted leading-relaxed mb-6">{chef.bio}</p>
          <div className="flex items-center gap-4 p-5 bg-surface rounded-xl border border-slate-200">
            <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
              <Icon name="chef" className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold text-sm text-ink">Cocina al frente cada servicio</p>
              <p className="text-xs text-ink-muted">
                En {business.name} los platillos salen con su toque personal.
              </p>
            </div>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl shadow-black/10">
              <img src={chef.photoUrl} alt={chef.name} className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-brand text-white rounded-xl shadow-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent/20 text-accent flex items-center justify-center">
                <Icon name="award" className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Guía México Gastronómico</p>
                <p className="text-xs text-slate-300">Mención 2024</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
