"use client";

import { useForm } from "react-hook-form";
import { Send } from "lucide-react";
import { useState } from "react";

interface ApplyFormData {
  name: string;
  phone: string;
  email: string;
  reason: string;
}

const reasons = [
  "Busco una oportunidad de crecimiento profesional",
  "Quiero independencia financiera",
  "Me interesa la industria de seguros",
  "Un conocido me recomendó",
  "Busco un ingreso adicional",
  "Otro",
];

export function ApplyForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ApplyFormData>();

  const onSubmit = (data: ApplyFormData) => {
    console.log("Apply form:", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-gold-300 bg-gold-50 p-12 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold-500/20">
          <Send size={28} className="text-gold-600" />
        </div>
        <h3 className="text-2xl font-bold text-navy-900">
          ¡Información enviada!
        </h3>
        <p className="mt-2 text-navy-600">
          Nuestro equipo revisará tu solicitud y te contactará pronto.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label
          htmlFor="apply-name"
          className="block text-sm font-medium text-navy-900"
        >
          Nombre Completo *
        </label>
        <input
          id="apply-name"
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
            htmlFor="apply-phone"
            className="block text-sm font-medium text-navy-900"
          >
            Número de Teléfono *
          </label>
          <input
            id="apply-phone"
            type="tel"
            {...register("phone", { required: "El teléfono es obligatorio" })}
            className="mt-2 w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-navy-900 transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none"
            placeholder="+1 (000) 000-0000"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="apply-email"
            className="block text-sm font-medium text-navy-900"
          >
            Correo Electrónico
          </label>
          <input
            id="apply-email"
            type="email"
            {...register("email", {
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
      </div>

      <div>
        <label
          htmlFor="apply-reason"
          className="block text-sm font-medium text-navy-900"
        >
          ¿Por qué estás explorando esta oportunidad?
        </label>
        <select
          id="apply-reason"
          {...register("reason")}
          className="mt-2 w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-navy-900 transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none"
        >
          <option value="">Seleccione una opción</option>
          {reasons.map((reason) => (
            <option key={reason} value={reason}>
              {reason}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-xl border border-navy-100 bg-navy-50 p-4">
        <p className="text-xs leading-relaxed text-navy-500">
          Al enviar este formulario, consientes recibir comunicaciones de Vidal
          Organization / Globe Life American Income Division. Puedes cancelar en
          cualquier momento respondiendo STOP. Consulta nuestra{" "}
          <a href="/privacy" className="text-gold-600 underline">
            Política de Privacidad
          </a>{" "}
          y{" "}
          <a href="/terms" className="text-gold-600 underline">
            Términos de Servicio
          </a>
          .
        </p>
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-8 py-4 font-semibold text-navy-950 transition-all hover:bg-gold-400 hover:shadow-lg hover:shadow-gold-500/25"
      >
        <Send size={18} />
        Enviar Información
      </button>
    </form>
  );
}
