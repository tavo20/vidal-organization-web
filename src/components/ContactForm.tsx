"use client";

import { useForm } from "react-hook-form";
import { Send } from "lucide-react";
import { useState } from "react";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = (data: ContactFormData) => {
    console.log("Contact form:", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-gold-300 bg-gold-50 p-12 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold-500/20">
          <Send size={28} className="text-gold-600" />
        </div>
        <h3 className="text-2xl font-bold text-navy-900">
          ¡Mensaje enviado!
        </h3>
        <p className="mt-2 text-navy-600">
          Nuestro equipo se pondrá en contacto contigo pronto.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-navy-900"
        >
          Nombre Completo *
        </label>
        <input
          id="name"
          type="text"
          {...register("name", { required: "El nombre es obligatorio" })}
          className="mt-2 w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-navy-900 transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none"
          placeholder="Tu nombre completo"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-navy-900"
          >
            Correo Electrónico *
          </label>
          <input
            id="email"
            type="email"
            {...register("email", {
              required: "El correo es obligatorio",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Correo inválido",
              },
            })}
            className="mt-2 w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-navy-900 transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none"
            placeholder="tu@correo.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-navy-900"
          >
            Teléfono *
          </label>
          <input
            id="phone"
            type="tel"
            {...register("phone", { required: "El teléfono es obligatorio" })}
            className="mt-2 w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-navy-900 transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none"
            placeholder="+1 (000) 000-0000"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-navy-900"
        >
          Mensaje
        </label>
        <textarea
          id="message"
          rows={4}
          {...register("message")}
          className="mt-2 w-full resize-none rounded-xl border border-navy-200 bg-white px-4 py-3 text-navy-900 transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none"
          placeholder="¿En qué podemos ayudarte?"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-8 py-4 font-semibold text-navy-950 transition-all hover:bg-gold-400 hover:shadow-lg hover:shadow-gold-500/25 sm:w-auto"
      >
        <Send size={18} />
        Enviar Mensaje
      </button>
    </form>
  );
}
