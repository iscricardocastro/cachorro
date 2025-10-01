
const reparacion = [
    "Cambio de pantalla",
    "Batería",
    "Centro de carga",
    "Limpieza y sellado",
    "Software / formateo",
    "Liberación"
];

const mayoreo = [
    "Pantallas", "Placas de carga", "Flexores main", "Botones",
    "Centros de carga", "Bocinas", "Tapas", "Sensores", "Cargadores"
];

function Pill({ children }) {
    return <li className="px-4 py-2 rounded-xl border bg-white">{children}</li>;
}

export default function ServicesDual() {
    return (
        <section id="servicios">
            <div className="grid md:grid-cols-2 gap-8">
                <div className="card p-8">
                    <h3 className="text-2xl font-semibold">Reparación</h3>
                    <p className="mt-1 text-sm text-ink-700">Lista (precios bajo diagnóstico). Sin cita previa.</p>
                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {reparacion.map(i => <Pill key={i}>{i}</Pill>)}
                    </ul>
                </div>

                <div id="mayoreo" className="card p-8">
                    <h3 className="text-2xl font-semibold">Mayoreo a técnicos</h3>
                    <p className="mt-1 text-sm text-ink-700">Refacciones e insumos para talleres.</p>
                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {mayoreo.map(i => <Pill key={i}>{i}</Pill>)}
                    </ul>
                    <a
                        href="https://wa.me/524521260307?text=Hola,%20me%20compartes%20lista%20y%20disponibilidad%20de%20mayoreo?"
                        target="_blank" rel="noreferrer" className="btn-primary mt-6 inline-flex"
                    >
                        Pedir disponibilidad
                    </a>
                </div>
            </div>
        </section>
    );
}