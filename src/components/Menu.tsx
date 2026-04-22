import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";
import { useReveal } from "@/hooks/useReveal";

const tagStyles: Record<string, string> = {
  popular: "bg-accent/15 text-accent border-accent/30",
  nuevo: "bg-blue-100 text-blue-700 border-blue-200",
  vegetariano: "bg-green-100 text-green-700 border-green-200",
  vegano: "bg-emerald-100 text-emerald-700 border-emerald-200",
  "sin-gluten": "bg-amber-100 text-amber-700 border-amber-200",
  picante: "bg-red-100 text-red-700 border-red-200",
};

const tagLabels: Record<string, string> = {
  popular: "★ Popular",
  nuevo: "Nuevo",
  vegetariano: "Veg",
  vegano: "Vegano",
  "sin-gluten": "Sin gluten",
  picante: "Picante",
};

export function Menu() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const { menu, contact } = siteConfig;

  return (
    <section id="menu" className="py-24 bg-surface">
      <div ref={ref} className={`max-w-5xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <span className="inline-block px-3 py-1 bg-brand/5 text-brand text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
            Nuestro menú
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mb-3 tracking-tightest">
            Lo que vas a probar
          </h2>
          <p className="text-ink-muted">
            Menú elaborado con ingredientes locales y recetas tradicionales. Precios en MXN.
          </p>
        </div>

        <div className="space-y-12">
          {menu.map((cat) => (
            <div key={cat.title}>
              <div className="flex items-center gap-3 mb-6 pb-3 border-b border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                  <Icon name={cat.icon} className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-2xl text-ink tracking-tightest">
                  {cat.title}
                </h3>
              </div>
              <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                {cat.items.map((item) => (
                  <div key={item.name} className="card-lift">
                    <div className="flex items-baseline gap-3 mb-1">
                      <h4 className="font-display font-semibold text-base text-ink flex-1">
                        {item.name}
                      </h4>
                      <span className="flex-shrink-0 font-display font-bold text-ink tabular-nums">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-sm text-ink-muted leading-relaxed mb-2">{item.description}</p>
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className={`inline-block px-2 py-0.5 text-[10px] font-semibold rounded-full border uppercase tracking-wider ${tagStyles[t] || "bg-slate-100 text-slate-600 border-slate-200"}`}
                          >
                            {tagLabels[t] || t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola, me gustaría hacer una reserva.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-magnetic inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30"
          >
            <Icon name="calendar" className="w-5 h-5" />
            Reservar mesa
          </a>
        </div>
      </div>
    </section>
  );
}
