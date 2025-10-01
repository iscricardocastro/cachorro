
export default function HeroSplit() {
    return (
        <section id="hero" className="py-10">
            <div className="card p-10 bg-gradient-to-r from-tech-50 to-white border-tech-100">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                        <h2 className="font-display text-4xl md:text-5xl font-bold text-tech-800">
                            Tu celular como nuevo
                        </h2>
                        <p className="mt-3 text-ink-600">
                            Reparación profesional y refacciones al mayoreo para técnicos.
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                            <span className="chip">Pantallas</span>
                            <span className="chip">Baterías</span>
                            <span className="chip">Centros de carga</span>
                        </div>
                        <div className="mt-6 flex gap-3">
                            <a href="#" className="btn-primary">Cotizar por WhatsApp</a>
                            <a href="#servicios" className="btn-outline">Ver servicios</a>
                        </div>
                    </div>
                    <div className="rounded-2xl overflow-hidden border border-tech-100">
                        <img
                            src="/assets/logo.png"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}