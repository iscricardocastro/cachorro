
export default function HoursTimeline() {
    return (
        <section id="horarios">
            <div className="card p-8">
                <h3 className="text-2xl font-semibold">Horarios</h3>

                <div className="mt-6 grid md:grid-cols-2 gap-8">
                    <div>
                        <h4 className="font-semibold">Lunes a Viernes</h4>
                        <ol className="relative mt-3 border-l pl-4">
                            <li className="mb-3">
                                <div className="absolute -left-1.5 w-3 h-3 bg-accent-600 rounded-full" />
                                <p className="text-sm">10:00 – 15:30</p>
                            </li>
                            <li>
                                <div className="absolute -left-1.5 w-3 h-3 bg-accent-600 rounded-full" />
                                <p className="text-sm">17:00 – 20:00</p>
                            </li>
                        </ol>
                    </div>

                    <div>
                        <h4 className="font-semibold">Sábado</h4>
                        <ol className="relative mt-3 border-l pl-4">
                            <li className="mb-3">
                                <div className="absolute -left-1.5 w-3 h-3 bg-accent-600 rounded-full" />
                                <p className="text-sm">10:00 – 15:30</p>
                            </li>
                            <li>
                                <div className="absolute -left-1.5 w-3 h-3 bg-accent-600 rounded-full" />
                                <p className="text-sm">17:00 – 19:00</p>
                            </li>
                        </ol>
                    </div>
                </div>

                <p className="mt-4 text-sm text-ink-700">
                    Se labora todos los días excepto <strong>25 de diciembre</strong> y <strong>1 de enero</strong>.
                    Envío por motoenvío disponible (+$100 ida y regreso).
                </p>
            </div>
        </section>
    );
}