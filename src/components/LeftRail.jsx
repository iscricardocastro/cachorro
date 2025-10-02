import { useEffect, useState } from "react";

const LINKS = [
    { href: "#hero", label: "Inicio" },
    { href: "#servicios", label: "Servicios" },
    { href: "#mayoreo", label: "Mayoreo" },
    { href: "#horarios", label: "Horarios" },
    { href: "#ubicacion", label: "Ubicación" },
    { href: "#contacto", label: "Contacto" },
];

export default function LeftRail() {
    const [active, setActive] = useState("#hero");

    // Scrollspy ligero con IntersectionObserver
    useEffect(() => {
        const sections = LINKS.map(l => document.querySelector(l.href)).filter(Boolean);
        if (!sections.length) return;
        const io = new IntersectionObserver(
            (entries) => {
                entries
                    .filter(e => e.isIntersecting)
                    .forEach(e => setActive(`#${e.target.id}`));
            },
            { rootMargin: "-35% 0px -60% 0px", threshold: [0, 0.25, 0.5, 1] }
        );
        sections.forEach(s => io.observe(s));
        return () => io.disconnect();
    }, []);

    return (
        <aside className="sticky top-6">
            <div className="card p-6 md:p-7">
                {/* Branding */}
                <div className="flex items-center gap-3">
                    <img
                        src="/assets/logo.png"
                        alt="Reparaciones Cachorro"
                        className="w-10 h-10 rounded-md object-cover border border-ink-100"
                        onError={(e) => { e.currentTarget.style.display = "none"; }}
                    />
                    <div>
                        <h1 className="font-display text-xl leading-tight">Reparaciones Cachorro</h1>
                        <p className="text-xs text-ink-500 -mt-0.5 flex items-center gap-1.5">
                            <Bolt className="w-3.5 h-3.5 text-tech-600" />
                            10 años de experiencia
                        </p>
                    </div>
                </div>

                {/* Nav */}
                <nav className="mt-6 space-y-1.5" aria-label="Secciones">
                    {LINKS.map(({ href, label }) => {
                        const isActive = active === href;
                        return (
                            <a
                                key={href}
                                href={href}
                                aria-current={isActive ? "page" : undefined}
                                className={`group flex items-center gap-2 rounded-lg px-2 py-2 text-sm transition
                  ${isActive ? "bg-tech-50 text-tech-700" : "hover:bg-ink-50 text-ink-700"}
                `}
                            >
                                <Dot className={`w-2 h-2 ${isActive ? "text-tech-600" : "text-ink-300"} transition`} />
                                <span className="relative">
                                    {label}
                                    <span className={`absolute left-0 -bottom-0.5 h-0.5 bg-tech-600 transition-all
                    ${isActive ? "w-full" : "w-0 group-hover:w-full"}
                  `} />
                                </span>
                            </a>
                        );
                    })}
                </nav>

                {/* Divider */}
                <div className="my-6 h-px bg-ink-100" />

                {/* Datos */}
                <div className="space-y-2 text-sm">
                    <p className="text-ink-600 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-tech-600" /> 452 126 0307
                    </p>
                    <p className="text-ink-600 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-tech-600" /> 452 690 5607
                    </p>
                    <p className="text-ink-600 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-tech-600" /> Centro · Álvaro Obregón 44
                    </p>
                </div>

                {/* CTA */}
                <a
                    href="https://wa.me/524521260307?text=Hola,%20quiero%20cotizar%20una%20reparaci%C3%B3n."
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary w-full mt-6 inline-flex items-center gap-2"
                >
                    <Whatsapp className="w-4 h-4" />
                    Cotizar WhatsApp
                </a>
            </div>
        </aside>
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
function Phone(props) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
            <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
                d="M3 5a2 2 0 0 1 2-2h3l2 4-2 2a14 14 0 0 0 7 7l2-2 4 2v3a2 2 0 0 1-2 2h-1C9.163 21 3 14.837 3 7V5z" />
        </svg>
    );
}
function MapPin(props) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
            <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
                d="M12 21s6-5.686 6-10a6 6 0 1 0-12 0c0 4.314 6 10 6 10Z" />
            <circle cx="12" cy="11" r="2" />
        </svg>
    );
}
function Whatsapp(props) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
            <path d="M12.04 2a9.96 9.96 0 0 0-8.6 15l-1.1 4.02 4.12-1.08A9.96 9.96 0 1 0 12.04 2Zm5.8 14.47c-.23.64-1.17 1.17-1.78 1.32-.47.11-1.08.2-3.15-.67-2.64-1.1-4.33-3.78-4.47-3.95-.13-.17-1.06-1.41-1.06-2.68 0-1.27.67-1.88.91-2.14.23-.26.5-.32.67-.32h.48c.15 0 .36-.06.56.43.2.5.67 1.73.73 1.85.06.12.1.26.02.42-.08.17-.13.27-.25.41-.12.14-.26.32-.37.43-.12.12-.25.25-.11.49.14.23.63 1.03 1.35 1.67.93.83 1.7 1.1 1.95 1.23.25.12.4.11.55-.07.15-.17.64-.75.81-1.01.17-.26.34-.22.56-.13.23.08 1.45.69 1.7.82.25.12.42.19.48.3.06.12.06.68-.17 1.32Z" />
        </svg>
    );
}
function Bolt(props) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
            <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M13 2 3 14h7v8l11-14h-7z" />
        </svg>
    );
}