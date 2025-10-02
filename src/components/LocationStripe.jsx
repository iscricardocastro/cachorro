const mapsLink = "https://maps.app.goo.gl/sfrgq8bn5r6xcATYA";
const embedSrc =
    "https://www.google.com/maps?q=" +
    encodeURIComponent("Álvaro Obregón 44, Centro, Uruapan, Michoacán") +
    "&output=embed";

export default function LocationStripe() {
    return (
        <section id="ubicacion" className="relative">
            <div className="bg-tech-50 border-y">
                {/* Header */}
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 text-center">
                    <div className="inline-flex items-center justify-center gap-2 mb-3">
                        <MapPin className="w-6 h-6 text-tech-600" />
                        <h3 className="text-2xl font-semibold text-ink-800">Ubicación</h3>
                    </div>
                    <p className="text-sm md:text-base text-ink-600">
                        📍 Álvaro Obregón 44, Col. Centro, Uruapan Michoacán
                        <br />
                        <a
                            className="text-tech-600 underline hover:text-tech-700"
                            href={mapsLink}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Abrir en Google Maps
                        </a>
                    </p>
                </div>

                {/* Mapa */}
                <div className="relative w-full">
                    <iframe
                        title="Mapa"
                        src={embedSrc}
                        className="w-full h-80 md:h-96 border-t shadow-sm"
                        loading="lazy"
                    />
                </div>

                {/* CTA */}
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 text-center">
                    <a
                        href="https://wa.me/524521260307?text=Hola,%20llego%20al%20local,%20me%20apoyas?"
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary inline-flex items-center gap-2"
                    >
                        <Navigation className="w-5 h-5" />
                        ¿Cómo llegar? Enviar WhatsApp
                    </a>
                </div>
            </div>
        </section>
    );
}

/* ---------- Íconos SVG inline ---------- */
function MapPin(props) {
    return (
        <svg
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            viewBox="0 0 24 24"
            aria-hidden="true"
            {...props}
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 21s6-5.686 6-10a6 6 0 1 0-12 0c0 4.314 6 10 6 10Z"
            />
            <circle cx="12" cy="11" r="2" />
        </svg>
    );
}

function Navigation(props) {
    return (
        <svg
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            viewBox="0 0 24 24"
            aria-hidden="true"
            {...props}
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m3 11 18-8-8 18-2-8-8-2Z"
            />
        </svg>
    );
}