export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="mt-12 border-t bg-white/80 backdrop-blur-md">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-ink-700">
                    {/* Marca */}
                    <div className="flex items-center gap-2">
                        <img
                            src="/assets/logo.png"
                            alt="Reparaciones Cachorro"
                            className="w-8 h-8 rounded-md object-cover border border-ink-100 hidden sm:block"
                            onError={(e) => (e.currentTarget.style.display = "none")}
                        />
                        <p className="text-center md:text-left">
                            © {year} <strong className="text-tech-700">Reparaciones Cachorro</strong> — Todos los derechos reservados
                        </p>
                    </div>

                    {/* Enlaces de contacto */}
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <a
                            href="tel:+524521260307"
                            className="hover:text-tech-600 transition"
                        >
                            📞 452 126 0307
                        </a>
                        <a
                            href="tel:+524526905607"
                            className="hover:text-tech-600 transition"
                        >
                            📞 452 690 5607
                        </a>
                        <a
                            href="https://wa.me/524521260307"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 hover:text-tech-600 transition"
                        >
                            💬 WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}