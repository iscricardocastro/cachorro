import React, { useState } from "react";

const NUMBERS = [
    { label: "452 126 0307", value: "524521260307" },
    { label: "452 690 5607", value: "524526905607" }
];

export default function ContactCard() {
    const [n, setN] = useState(NUMBERS[0].value);
    const [msg, setMsg] = useState("Hola, quiero cotizar una reparación.");

    return (
        <section id="contacto">
            <div className="card p-8">
                <h3 className="text-2xl font-semibold">Contacto</h3>
                <div className="mt-4 flex flex-col md:flex-row gap-4">
                    <select className="rounded-xl border px-4 py-3" value={n} onChange={e => setN(e.target.value)}>
                        {NUMBERS.map(x => <option key={x.value} value={x.value}>{x.label}</option>)}
                    </select>
                    <input
                        className="flex-1 rounded-xl border px-4 py-3"
                        value={msg} onChange={e => setMsg(e.target.value)}
                        placeholder="Escribe tu mensaje para WhatsApp"
                    />
                    <a
                        className="btn-primary"
                        target="_blank" rel="noreferrer"
                        href={`https://wa.me/${n}?text=${encodeURIComponent(msg)}`}
                    >
                        Enviar WhatsApp
                    </a>
                </div>
                <p className="text-sm text-ink-700 mt-3">
                    Facebook:{" "}
                    <a className="text-accent-600 underline" href="https://www.facebook.com/profile.php?id=100047776883552&mibextid=ZbWKwL" target="_blank" rel="noreferrer">
                        Reparaciones Cachorro
                    </a> · Pagos: efectivo y tarjeta.
                </p>
            </div>
        </section>
    );
}