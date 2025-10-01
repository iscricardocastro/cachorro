// Footer.jsx
export default function Footer() {
    return (
        <footer className="mt-12 border-t bg-white/70 backdrop-blur">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 text-sm text-ink-700 flex items-center justify-between">
                <p>© {new Date().getFullYear()} Reparaciones Cachorro</p>
                <div className="space-x-4">
                    <a href="tel:+524521260307" className="hover:text-accent-600">452 126 0307</a>
                    <a href="tel:+524526905607" className="hover:text-accent-600">452 690 5607</a>
                    <a href="https://wa.me/524521260307" target="_blank" rel="noreferrer" className="hover:text-accent-600">WhatsApp</a>
                </div>
            </div>
        </footer>
    );
}