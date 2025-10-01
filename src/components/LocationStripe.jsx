
const mapsLink = "https://maps.app.goo.gl/sfrgq8bn5r6xcATYA";
const embedSrc = "https://www.google.com/maps?q=" + encodeURIComponent("Álvaro Obregón 44, Centro, Uruapan Michoacan") + "&output=embed";

export default function LocationStripe() {
    return (
        <section id="ubicacion" >
            <div className="bg-accent-50 border-y">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                    <h3 className="text-2xl font-semibold">Ubicación</h3>
                    <p className="text-sm text-ink-700 mt-1">
                        Álvaro Obregón 44, Col. Centro — <a className="text-accent-600 underline" href={mapsLink} target="_blank" rel="noreferrer">Abrir en Google Maps</a>
                    </p>
                </div>
                <iframe title="Mapa" src={embedSrc} className="w-full h-72 border-t" loading="lazy" />
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex justify-center">
                    <a
                        href="https://wa.me/524521260307?text=Hola,%20llego%20al%20local,%20me%20apoyas?"
                        target="_blank" rel="noreferrer" className="btn-primary"
                    >
                        ¿Cómo llegar? Enviar WhatsApp
                    </a>
                </div>
            </div>
        </section>
    );
}