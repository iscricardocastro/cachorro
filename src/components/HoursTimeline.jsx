export default function HoursTimeline() {
    return (
        <section id="horarios" className="py-12">
            <div className="card p-8 md:p-10">
                {/* Título */}
                <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-tech-600" />
                    <h3 className="text-2xl font-semibold tracking-tight">Horarios</h3>
                </div>

                {/* Grid */}
                <div className="mt-8 grid md:grid-cols-2 gap-8">
                    {/* L-V */}
                    <div>
                        <h4 className="font-semibold text-ink-900">Lunes a Viernes</h4>
                        <ol className="relative mt-3 border-l border-ink-200 pl-5">
                            <TimelineItem>10:00 – 15:30</TimelineItem>
                            <TimelineItem>17:00 – 20:00</TimelineItem>
                        </ol>
                    </div>

                    {/* Sábado */}
                    <div>
                        <h4 className="font-semibold text-ink-900">Sábado</h4>
                        <ol className="relative mt-3 border-l border-ink-200 pl-5">
                            <TimelineItem>10:00 – 15:30</TimelineItem>
                            <TimelineItem>17:00 – 19:00</TimelineItem>
                        </ol>
                    </div>
                </div>

                {/* Chips informativos */}
                <div className="mt-6 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-tech-100 text-tech-700 text-xs font-medium">
                        <Calendar className="w-4 h-4" /> Abierto todo el año
                    </span>
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink-100 text-ink-700 text-xs font-medium">
                        <Truck className="w-4 h-4" /> Motoenvío disponible (+$100 ida y regreso)
                    </span>
                </div>

                {/* Nota */}
                <div className="mt-4 text-sm text-ink-700">
                    Se labora todos los días excepto <strong>25 de diciembre</strong> y <strong>1 de enero</strong>.
                </div>
            </div>
        </section>
    );
}

/* ---------- Subcomponentes e íconos inline (sin dependencias) ---------- */

function TimelineItem({ children }) {
    return (
        <li className="mb-3 last:mb-0">
            <span className="absolute -left-1.5 mt-1.5 w-3 h-3 rounded-full bg-tech-600" />
            <p className="text-sm text-ink-800">{children}</p>
        </li>
    );
}

function Clock(props) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
            <circle cx="12" cy="12" r="9" strokeWidth="1.6" />
            <path d="M12 7v5l3 2" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function Calendar(props) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
            <rect x="3" y="5" width="18" height="16" rx="2" strokeWidth="1.6" />
            <path d="M16 3v4M8 3v4M3 10h18" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    );
}

function Truck(props) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
            <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7z" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="7" cy="18" r="2" />
            <circle cx="17" cy="18" r="2" />
        </svg>
    );
}