export default function HeroSplit() {
    const wa = "524521260307"; // WhatsApp principal
    const msg = encodeURIComponent("Hola, quiero cotizar una reparación. ¿Me apoyas?");

    return (
        <section id="hero" className="py-12 relative">
            {/* blobs decorativos */}
            <div className="pointer-events-none absolute -top-10 -left-10 w-72 h-72 rounded-full bg-tech-100 opacity-40 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-10 -right-10 w-72 h-72 rounded-full bg-tech-200 opacity-40 blur-3xl" />

            <div className="card relative overflow-hidden border-tech-100 bg-gradient-to-r from-tech-50 to-white p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-10 items-center">
                    {/* Copy */}
                    <div>
                        <p className="text-xs tracking-[.18em] uppercase text-tech-600">Reparaciones Cachorro</p>

                        <h1 className="mt-1 font-display text-4xl md:text-5xl font-bold leading-[1.05]">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-tech-700 via-tech-600 to-tech-500">
                                Tu celular como nuevo
                            </span>
                        </h1>

                        <p className="mt-3 text-ink-600">
                            Servicio profesional y refacciones al <strong>mayoreo</strong> para técnicos.
                        </p>

                        {/* Chips */}
                        <div className="mt-4 flex flex-wrap gap-2">
                            <span className="chip">Pantallas</span>
                            <span className="chip">Baterías</span>
                            <span className="chip">Centros de carga</span>
                            <span className="chip">Software</span>
                        </div>

                        {/* CTAs */}
                        <div className="mt-6 flex flex-col sm:flex-row gap-3">
                            <a
                                href={`https://wa.me/${wa}?text=${msg}`}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-primary"
                            >
                                Cotizar por WhatsApp
                            </a>
                            <a href="#servicios" className="btn-outline">
                                Ver servicios
                            </a>
                        </div>

                        {/* Barra de confianza */}
                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                            <Badge icon={<Shield />} text="Garantía refacciones 2 días" />
                            <Badge icon={<Wrench />} text="Garantía reparaciones 15 días" />
                            <Badge icon={<Bolt />} text="10 años de experiencia" />
                        </div>
                    </div>

                    {/* Imagen / mockup */}
                    <div className="relative">
                        <div className="rounded-2xl overflow-hidden border border-ink-100 shadow-sm">
                            {/* Pon una foto real en /public/assets/hero-cachorro.jpg; fallback a logo */}
                            <picture>
                                <source srcSet="/assets/logo.png" />
                                <img
                                    src="/assets/logo.png"
                                    alt="Reparaciones Cachorro"
                                    loading="eager"
                                    onError={(e) => { e.currentTarget.src = "/assets/logo.png"; }}
                                />
                            </picture>
                        </div>

                        {/* Badge superpuesto */}
                        <div className="absolute -bottom-4 left-4">
                            <div className="px-4 py-2 rounded-xl border bg-white/90 backdrop-blur shadow-sm flex items-center gap-2 text-sm">
                                <Dot className="w-2 h-2 text-safe-500" />
                                <span className="text-ink-800">Atención sin cita previa</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* --------- Mini componentes (solo JSX + Tailwind) --------- */

function Badge({ icon, text }) {
    return (
        <div className="flex items-center gap-2 rounded-xl border border-ink-100 bg-white/80 px-3 py-2">
            <span className="text-tech-600">{icon}</span>
            <span className="text-ink-700">{text}</span>
        </div>
    );
}

function Dot(props) {
    return (
        <svg viewBox="0 0 10 10" fill="currentColor" aria-hidden="true" {...props}>
            <circle cx="5" cy="5" r="5" />
        </svg>
    );
}

function Shield(props) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
            <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M12 3 19 6v6a9 9 0 1 1-14 0V6l7-3z" />
        </svg>
    );
}

function Wrench(props) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
            <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
                d="M14.7 6.3a4 4 0 1 0-5.4 5.4l-6 6a2 2 0 1 0 2.8 2.8l6-6a4 4 0 0 0 2.6-.9" />
        </svg>
    );
}

function Bolt(props) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
            <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M13 2 3 14h7v8l11-14h-7z" />
        </svg>
    );
}