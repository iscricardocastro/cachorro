
export default function LeftRail() {
    return (
        <div className="card p-6">
            <div className="flex items-center gap-3">
                <img src="/assets/logo.png" alt="" className="w-10 h-10 rounded-md object-contain" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                <div>
                    <h1 className="font-display text-xl leading-tight pb-1">Reparaciones Cachorro</h1>
                    <p className="text-xs text-ink-500 -mt-1">10 años de experiencia</p>
                </div>
            </div>

            <nav className="mt-6 space-y-2 text-sm">
                <a href="#hero" className="block hover:text-accent-600">Inicio</a>
                <a href="#servicios" className="block hover:text-accent-600">Servicios</a>
                <a href="#mayoreo" className="block hover:text-accent-600">Mayoreo</a>
                <a href="#horarios" className="block hover:text-accent-600">Horarios</a>
                <a href="#ubicacion" className="block hover:text-accent-600">Ubicación</a>
                <a href="#contacto" className="block hover:text-accent-600">Contacto</a>
            </nav>

            <div className="mt-6 space-y-2 text-sm">
                <p className="text-ink-500">Tel: 452 126 0307</p>
                <p className="text-ink-500">Tel: 452 690 5607</p>
                <p className="text-ink-500">Centro · Álvaro Obregón 44</p>
            </div>

            <a
                href="https://wa.me/524521260307?text=Hola,%20quiero%20cotizar%20una%20reparación."
                target="_blank" rel="noreferrer"
                className="btn-primary w-full mt-6"
            >
                Cotizar WhatsApp
            </a>
        </div>
    );
}
