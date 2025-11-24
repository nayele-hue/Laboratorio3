'use client';
import { useState } from 'react';

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const mail = `mailto:soporte@musicapp.com?subject=${encodeURIComponent(
      `Mensaje de ${formData.nombre}`
    )}&body=${encodeURIComponent(
      `Nombre: ${formData.nombre}\nEmail: ${formData.email}\nMensaje:\n${formData.mensaje}`
    )}`;

    window.location.href = mail;

    setFormData({ nombre: '', email: '', mensaje: '' });
  };

  return (
    <main className="min-h-screen bg-green-100 flex items-start justify-start p-10 font-sans">
      
      <div className="bg-white w-full max-w-lg p-8 border border-green-300 shadow-lg">
        <h1 className="text-2xl font-bold text-green-800 mb-3">Formulario de Contacto</h1>
        
        <p className="text-green-700 text-sm mb-6">
          Completa la información y envía tu mensaje.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-green-900 font-semibold mb-1">Nombre</label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className="w-full border border-green-400 p-2 bg-green-50 focus:outline-none focus:border-green-700"
              placeholder="Escribe tu nombre"
              required
            />
          </div>

          <div>
            <label className="block text-green-900 font-semibold mb-1">Correo</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-green-400 p-2 bg-green-50 focus:outline-none focus:border-green-700"
              placeholder="correo@ejemplo.com"
              required
            />
          </div>

          <div>
            <label className="block text-green-900 font-semibold mb-1">Mensaje</label>
            <textarea
              name="mensaje"
              value={formData.mensaje}
              onChange={handleChange}
              rows={5}
              className="w-full border border-green-400 p-2 bg-green-50 resize-none focus:outline-none focus:border-green-700"
              placeholder="Escribe tu mensaje aquí"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-green-700 text-white py-2 px-6 hover:bg-green-800 transition-all"
          >
            Enviar Mensaje
          </button>

        </form>
      </div>

    </main>
  );
}
