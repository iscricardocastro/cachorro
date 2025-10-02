import React, { useState } from "react";

const NUMBERS = [
    { label: "452 126 0307", value: "524521260307" },
    { label: "452 690 5607", value: "524526905607" }
];

export default function ContactCard() {
    const [n, setN] = useState(NUMBERS[0].value);
    const [msg, setMsg] = useState("Hola, quiero cotizar una reparación.");

    return (
        <section id="contacto" className="py-12">
            <div className="max-w-4xl mx-auto card p-8">
                {/* Título */}
                <div className="flex items-center gap-2 mb-6">
                    <svg
                        className="w-6 h-6 text-tech-600"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2 8.5A5.5 5.5 0 0 1 7.5 3h9A5.5 5.5 0 0 1 22 8.5v7A5.5 5.5 0 0 1 16.5 21h-9A5.5 5.5 0 0 1 2 15.5v-7Z"
                        />
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M8 10h8M8 14h5"
                        />
                    </svg>
                    <h3 className="text-2xl font-semibold">Contacto</h3>
                </div>

                {/* Formulario */}
                <div className="flex flex-col md:flex-row gap-4">
                    <select
                        className="rounded-xl border border-ink-200 px-4 py-3 bg-white flex-1 focus:ring-2 focus:ring-tech-300"
                        value={n}
                        onChange={(e) => setN(e.target.value)}
                    >
                        {NUMBERS.map((x) => (
                            <option key={x.value} value={x.value}>
                                {x.label}
                            </option>
                        ))}
                    </select>

                    <input
                        className="flex-1 rounded-xl border border-ink-200 px-4 py-3 bg-white focus:ring-2 focus:ring-tech-300"
                        value={msg}
                        onChange={(e) => setMsg(e.target.value)}
                        placeholder="Escribe tu mensaje para WhatsApp"
                    />

                    <a
                        className="btn-primary whitespace-nowrap"
                        target="_blank"
                        rel="noreferrer"
                        href={`https://wa.me/${n}?text=${encodeURIComponent(msg)}`}
                    >
                        Enviar WhatsApp
                    </a>
                </div>

                {/* Información adicional */}
                <div className="mt-4 text-sm text-ink-700 space-y-1">
                    <p>
                        📘 Facebook:{" "}
                        <a
                            className="text-tech-600 underline hover:text-tech-700"
                            href="https://www.facebook.com/profile.php?id=100047776883552&mibextid=ZbWKwL"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Reparaciones Cachorro
                        </a>
                    </p>
                    <p>💳 Pagos: efectivo y tarjeta.</p>
                    <p>
                        🕓 Horario: Lunes a viernes 10:00–15:30 / 17:00–20:00 · Sábado
                        10:00–19:00
                    </p>
                </div>
            </div>
        </section>
    );
}