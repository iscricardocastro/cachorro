
const refacciones = [
    "Pantallas", "Placas de carga", "Flexores main", "Botones", "Centros de carga",
    "Bocinas", "Tapas", "Sensores", "Cargadores"
];

export default function Wholesale() {
    return (
        <section id="mayoreo">
            <div className="card p-8">
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Mayoreo para técnicos</h2>
                <p className="mt-2 text-sm text-ink-700">Venta al por mayor y servicio profesional a talleres.</p>
                <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {refacciones.map(x => (
                        <li key={x} className="px-4 py-3 rounded-xl border bg-white flex items-center">{x}</li>
                    ))}
                </ul>
                <div className="mt-6">
                    <a href="https://wa.me/524521260307?text=Hola,%20quiero%20lista%20de%20refacciones%20mayoreo."
                        target="_blank" rel="noreferrer"
                        className="btn-primary">Solicitar disponibilidad por WhatsApp</a>
                </div>
            </div>
        </section>
    );
}