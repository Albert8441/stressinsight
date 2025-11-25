import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function StressInsightLanding() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">SI</div>
            <div>
              <h1 className="text-lg font-semibold">StressInsight</h1>
              <p className="text-xs text-gray-500">Prevención del estrés basada en datos</p>
            </div>
          </div>

          <nav className="flex items-center gap-4">
            <a className="text-sm hover:underline" href="#features">Características</a>
            <a className="text-sm hover:underline" href="#how">Cómo funciona</a>
            <a className="text-sm hover:underline" href="#pricing">Precios</a>
            <a className="text-sm hover:underline" href="#contact">Contacto</a>
            <button onClick={() => setShowLogin(true)} className="ml-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm shadow">Empieza</button>
          </nav>
        </div>
      </header>

      {showLogin && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-sm">
            <h3 className="text-lg font-semibold">Iniciar sesión</h3>
            <input placeholder="Email" className="w-full mt-4 rounded-lg border px-3 py-2 text-sm" />
            <input placeholder="Contraseña" type="password" className="w-full mt-3 rounded-lg border px-3 py-2 text-sm" />
            <button className="w-full mt-4 py-2 rounded-lg bg-indigo-600 text-white">Entrar</button>
            <div className="mt-4 text-center text-xs text-gray-400">o continúa con</div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button className="border rounded-lg py-2 text-sm">Google</button>
              <button className="border rounded-lg py-2 text-sm">Apple</button>
            </div>
            <button onClick={() => setShowLogin(false)} className="mt-4 w-full text-xs text-gray-500 underline">Cerrar</button>
          </div>
        </div>
      )}

      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Asesoramiento preventivo del estrés con IA y analíticas</h2>
            <p className="mt-4 text-lg text-gray-600">Combina tus analíticas de laboratorio y tus hábitos con un motor inteligente que te entrega un plan práctico para reducir el estrés, recuperar energía y mejorar tu calidad de vida.</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#signup" className="px-5 py-3 rounded-2xl bg-indigo-600 text-white font-medium shadow">Crear cuenta</a>
              <a href="#how" className="px-5 py-3 rounded-2xl border border-gray-200 text-sm">Ver cómo funciona</a>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-sm text-gray-600">
              <div className="p-3 bg-white rounded-xl shadow-sm">
                <div className="font-semibold">Integración</div>
                <div className="text-xs">Laboratorios y wearables</div>
              </div>
              <div className="p-3 bg-white rounded-xl shadow-sm">
                <div className="font-semibold">Basado en datos</div>
                <div className="text-xs">Analíticas + cuestionarios</div>
              </div>
              <div className="p-3 bg-white rounded-xl shadow-sm">
                <div className="font-semibold">Práctico</div>
                <div className="text-xs">Pautas accionables</div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="">
            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="font-semibold">Simula tu informe</h3>
              <p className="mt-1 text-xs text-gray-500">Sube un PDF de analítica (prueba en desarrollo) o introduce valores manualmente.</p>

              <form className="mt-4 space-y-3">
                <div>
                  <label className="text-xs text-gray-600">Cortisol (µg/dL)</label>
                  <input placeholder="Ej: 14.2" className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-600">Vitamina D (ng/mL)</label>
                  <input placeholder="Ej: 22" className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" />
                </div>
                <div className="flex gap-2">
                  <button type="button" className="flex-1 px-4 py-2 rounded-lg bg-indigo-600 text-white">Generar informe</button>
                  <button type="button" className="flex-1 px-4 py-2 rounded-lg border">Subir PDF</button>
                </div>
                <p className="text-xs text-gray-400">Los datos subidos serán tratados según nuestra política de privacidad (GDPR-ready).</p>
              </form>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <div className="text-xs text-gray-500">Puntuación de estrés</div>
                <div className="text-2xl font-semibold">68 / 100</div>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <div className="text-xs text-gray-500">Acción recomendada</div>
                <div className="text-2xl font-semibold">Rutina + Suplemento</div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="mt-16 text-center text-sm text-gray-500 pb-12">© {new Date().getFullYear()} StressInsight — Asesoramiento de bienestar basado en datos. No sustituye a un profesional médico.</footer>
    </div>
  );
}