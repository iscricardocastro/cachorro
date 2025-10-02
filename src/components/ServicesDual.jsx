const reparacion = [
    "Cambio de pantalla",
    "Batería",
    "Centro de carga",
    "Limpieza y sellado",
    "Software / formateo",
    "Liberación",
];

const mayoreo = [
    "Pantallas", "Placas de carga", "Flexores main", "Botones",
    "Centros de carga", "Bocinas", "Tapas", "Sensores", "Cargadores",
];

function Pill({ children }) {
    return (
        <li className="group flex items-center gap-2 px-4 py-2 rounded-xl border border-ink-200 bg-white hover:bg-tech-50 hover:border-tech-200 transition">
            <Dot className="w-2.5 h-2.5 text-tech-600" />
            <span className="text-sm text-ink-800">{children}</span>
        </li>
    );
}

export default function ServicesDual() {
    return (
        <section id="servicios" className="py-12">
            <div className="grid md:grid-cols-2 gap-8">
                {/* Reparación */}
                <div className="card p-8">
                    <div className="flex items-center gap-2">
                        <Tool className="w-5 h-5 text-tech-600" />
                        <h3 className="text-2xl font-semibold">Reparación</h3>
                    </div>
                    <p className="mt-1 text-sm text-ink-700">
                        Lista de servicios (precios bajo diagnóstico). <strong>Sin cita previa.</strong>
                    </p>

                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {reparacion.map((i) => (
                            <Pill key={i}>{i}</Pill>
                        ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                        <a
                            href="https://wa.me/524521260307?text=Hola,%20me%20ayudas%20con%20cotizaci%C3%B3n%20de%20reparaci%C3%B3n%3F"
                            target="_blank"
                            rel="noreferrer"
                            className="btn-primary"
                        >
                            Cotizar reparación
                        </a>
                        <span className="chip">Diagnóstico rápido</span>
                        <span className="chip">Piezas premium</span>
                    </div>
                </div>

                {/* Mayoreo */}
                <div id="mayoreo" className="card p-8">
                    <div className="flex items-center gap-2">
                        <Boxes className="w-5 h-5 text-tech-600" />
                        <h3 className="text-2xl font-semibold">Mayoreo a técnicos</h3>
                    </div>
                    <p className="mt-1 text-sm text-ink-700">
                        Refacciones e insumos para talleres. Entrega y existencias sujetas a disponibilidad.
                    </p>

                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {mayoreo.map((i) => (
                            <Pill key={i}>{i}</Pill>
                        ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                        <a
                            href="https://wa.me/524521260307?text=Hola,%20me%20compartes%20lista%20y%20disponibilidad%20de%20mayoreo%3F"
                            target="_blank"
                            rel="noreferrer"
                            className="btn-outline"
                        >
                            Pedir disponibilidad
                        </a>
                        <span className="chip">Factura opcional</span>
                        <span className="chip">Multi–modelos</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* --------- Íconos inline (sin dependencias) --------- */
function Dot(props) {
    return (
        <svg viewBox="0 0 10 10" fill="currentColor" aria-hidden="true" {...props}>
            <circle cx="5" cy="5" r="5" />
        </svg>
    );
}

function Tool(props) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
            <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
                d="M14 7a4 4 0 0 0-6 3.46L3.76 14.7a2 2 0 0 0 2.83 2.83L10.8 14A4 4 0 0 0 14 7z" />
            <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
                d="M16.5 7.5 21 12l-3 3-4.5-4.5" />
        </svg>
    );
}

function Boxes(props) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
            <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
                d="M3 7l9-4 9 4-9 4-9-4z" />
            <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
                d="M3 7v10l9 4V11M21 7v10l-9 4" />
        </svg>
    );
}