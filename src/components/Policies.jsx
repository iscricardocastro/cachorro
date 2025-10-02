export default function Policies() {
    return (
        <section id="garantias" className="py-12">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                {/* Título */}
                <header className="mb-8 text-center">
                    <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
                        Garantías y Políticas
                    </h2>
                    <p className="mt-2 text-sm text-ink-500">
                        Transparencia y respaldo en cada compra y reparación.
                    </p>
                </header>

                {/* Tarjetas */}
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Refacciones */}
                    <article className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm hover:shadow-md transition">
                        <div className="flex items-center gap-2">
                            <Shield className="w-5 h-5 text-tech-600" />
                            <h3 className="text-lg font-semibold">Refacciones (venta)</h3>
                        </div>

                        <ul className="mt-4 space-y-2 text-sm text-ink-700">
                            <Li>Garantía de <strong>2 días</strong> máximo (contando el día de compra).</Li>
                            <Li>Si no puedes acudir, envía <strong>video</strong> dentro del periodo.</Li>
                            <Li>Se aceptan pantallas con pegamento; se evaluará cobertura.</Li>
                            <Li>No válida si la pantalla está <strong>estrellada, mojada</strong> o hay <strong>mala instalación</strong> (tornillos/suciedad causando manchas).</Li>
                            <Li>Valor máximo de garantía: <strong>$1,000 MXN</strong>. Si lo supera, se otorga <strong>descuento de $1,000</strong> en la siguiente pantalla.</Li>
                            <Li>Reparación profesional y refacciones <strong>originales/premium</strong>.</Li>
                        </ul>
                    </article>

                    {/* Reparaciones */}
                    <article className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm hover:shadow-md transition">
                        <div className="flex items-center gap-2">
                            <Wrench className="w-5 h-5 text-tech-600" />
                            <h3 className="text-lg font-semibold">Reparaciones (servicio)</h3>
                        </div>

                        <ul className="mt-4 space-y-2 text-sm text-ink-700">
                            <Li>Garantía de <strong>15 días</strong>.</Li>
                            <Li>El <strong>sello de garantía</strong> no debe estar roto.</Li>
                            <Li>El equipo no debe estar <strong>mojado</strong> ni con <strong>humedad</strong>.</Li>
                            <Li>No aplica si el equipo está <strong>golpeado o roto</strong>.</Li>
                        </ul>
                    </article>
                </div>

                {/* Nota */}
                <div className="mt-6 rounded-xl border border-ink-100 bg-ink-50 p-4 text-xs text-ink-600">
                    <span className="font-medium">Importante:</span> La evaluación final se realiza en el local.
                    Conserva tu ticket/folio para validar la garantía.
                </div>
            </div>
        </section>
    );
}

/* ---------- Pequeños componentes internos (SVG + li estilizado) ---------- */

function Li({ children }) {
    return (
        <li className="flex items-start gap-2">
            <Check className="mt-1 w-4 h-4 text-tech-600 shrink-0" />
            <span>{children}</span>
        </li>
    );
}

function Check(props) {
    return (
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
            <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.2 7.2a1 1 0 0 1-1.4 0L3.3 9.2a1 1 0 1 1 1.4-1.4l3.6 3.6 6.5-6.5a1 1 0 0 1 1.4 0z" />
        </svg>
    );
}

function Shield(props) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
            <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
                d="M12 3l7 3v6a9 9 0 1 1-14 0V6l7-3z" />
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