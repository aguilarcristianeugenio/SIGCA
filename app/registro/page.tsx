"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Item = { id: string | number; nombre: string };

const DEFAULT_COMPANIES: Item[] = [
  { id: 1, nombre: "ACUÑA CLAUDIO LUIS" },
  { id: 2, nombre: "ADL S.R.L." },
  { id: 3, nombre: "AF BENTOZEO S.A.S" },
  { id: 4, nombre: "ALONSO RIVEROS EDUARDO DANIEL" },
  { id: 5, nombre: "ARAYA BASILIO ELISEO" },
  { id: 6, nombre: "AUSTIN POWDER ARGENTINA SA" },
  { id: 7, nombre: "BOART LONGYEAR ARGENTINA S.A." },
  { id: 8, nombre: "BTZ MINERA S.A." },
  { id: 9, nombre: "BUSTIN SAN JUAN SA" },
  { id: 10, nombre: "BYBSA S.A." },
  { id: 11, nombre: "CALDERON MIGUEL E HIJOS S.A." },
  { id: 12, nombre: "CALERAS MASUT S.R.L." },
  { id: 13, nombre: "CALERAS SAN JUAN S.A." },
  { id: 14, nombre: "CALZINGA S.A.S." },
  { id: 15, nombre: "CANTERAS LA ROCA SAS" },
  { id: 16, nombre: "CARBONATOS PRECIPITADOS ARGENTINOS S.A" },
  { id: 17, nombre: "CARGAS MINERALES SAN JUAN S.A." },
  { id: 18, nombre: "CASPOSO ARGENTINA LTD - SUCURSAL ARGENTINA" },
  { id: 19, nombre: "CASTRO ALFREDO MARIO" },
  { id: 20, nombre: "CASTRO ROBERTO JESUS" },
  { id: 21, nombre: "CATERWEST SA" },
  { id: 22, nombre: "CEFAS S.A." },
  { id: 23, nombre: "CERAS SAN JUAN S.A." },
  { id: 24, nombre: "CIBELES S.A." },
  { id: 25, nombre: "COMPAÑIA MINERA DEL PACIFICO S.A." },
  { id: 26, nombre: "CRISTAMINE S.A." },
  { id: 27, nombre: "DELTA MINING S.A." },
  { id: 28, nombre: "ESTABLECIMIENTO MINERO SOFIA S.A." },
  { id: 29, nombre: "HG PERFORACIONES S.R.L." },
  { id: 30, nombre: "LIEBHERR-ARGENTINA S.A." },
  { id: 31, nombre: "LOMA NEGRA C.I.A.S.A." },
  { id: 32, nombre: "MINAS ARGENTINAS S.A." },
  { id: 33, nombre: "MINERA ANDINA DEL SOL SRL (Veladero)" },
  { id: 34, nombre: "MINERA SUD ARGENTINA S.A." },
  { id: 35, nombre: "RANDSTAD ARGENTINA S.A" },
  { id: 36, nombre: "SAINT-GOBAIN PLACO S.A." },
  { id: 37, nombre: "SERGIO CHICONI S.R.L." },
  { id: 38, nombre: "VICUÑA ARGENTINA S.A." }
];

const DEFAULT_AGREEMENTS: Item[] = [
  { id: 1, nombre: "CCT 36/89 - Cal, Piedra y Afines" },
  { id: 2, nombre: "CCT 37/89 - Fabricantes de Productos Abrasivos" },
  { id: 3, nombre: "CCT 38/89 - Minería Extractiva" },
  { id: 4, nombre: "CCT 54/89 - Cemento Portland - Personal Obrero" },
  { id: 5, nombre: "Convenio Gualcamayo - Minas Argentinas S.A." },
  { id: 6, nombre: "CCT 673/04 E - Mina Veladero" },
  { id: 7, nombre: "Convenio Vicuña - DEPROMINSA" }
];

export default function RegistrationPage() {
  const [companies, setCompanies] = useState<Item[]>(DEFAULT_COMPANIES);
  const [agreements, setAgreements] = useState<Item[]>(DEFAULT_AGREEMENTS);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    text: string;
    type: "error" | "success";
  } | null>(null);

  useEffect(() => {
    try {
      const supabase = createClient();

      Promise.all([
        supabase
          .from("empresas")
          .select("id,nombre")
          .order("nombre"),
        supabase
          .from("convenios")
          .select("id,nombre")
          .order("nombre"),
      ]).then(([companiesResult, agreementsResult]) => {
        if (companiesResult.data && companiesResult.data.length > 0) {
          setCompanies(companiesResult.data);
        }
        if (agreementsResult.data && agreementsResult.data.length > 0) {
          setAgreements(agreementsResult.data);
        }
      }).catch(() => {
        // Mantiene la lista por defecto si hay error de red o RLS
      });
    } catch {
      // Fallback a lista estática por defecto
    }
  }, []);

  async function register(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    const form = event.currentTarget;
    const data = new FormData(form);
    const password = String(data.get("password") || "");

    if (password !== String(data.get("confirmation") || "")) {
      setMessage({
        text: "Las contraseñas no coinciden.",
        type: "error",
      });
      setLoading(false);
      return;
    }

    const email = String(data.get("email") || "")
      .trim()
      .toLowerCase();
    const supabase = createClient();

    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const { data: auth, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${origin}/auth/callback`,
        data: {
          nombre: String(data.get("nombre") || "").trim(),
          apellido: String(data.get("apellido") || "").trim(),
          dni: String(data.get("dni") || "").trim(),
          telefono: String(data.get("telefono") || "").trim(),
          fecha_nacimiento: String(data.get("fecha_nacimiento") || ""),
          compartir_cumpleanos:
            data.get("compartir_cumpleanos") === "on",
          rol: String(data.get("rol") || ""),
          empresa: String(data.get("empresa") || ""),
          convenio: String(data.get("convenio") || ""),
        },
      },
    });

    if (error || !auth.user) {
      setMessage({
        text: error?.message || "No fue posible crear la cuenta.",
        type: "error",
      });
      setLoading(false);
      return;
    }

    await supabase.auth.signOut();
    form.reset();
    setMessage({
      text: "Solicitud enviada. Revisá tu correo electrónico y confirmá la cuenta. La administración de AOMA deberá aprobarla antes del primer ingreso.",
      type: "success",
    });
    setLoading(false);
  }

  return (
    <main className="form-page">
      <section className="form-shell wide">
        <div className="form-brand">
          <Image
            src="/logo-aoma.png"
            width={45}
            height={45}
            alt="AOMA"
          />
          <div>
            <strong>SIGCA</strong>
            <span>AOMA SECCIONAL SAN JUAN</span>
          </div>
        </div>

        <p className="kicker">REGISTRO INSTITUCIONAL</p>
        <h1>Registro</h1>
        <p className="form-intro">
          Completá tus datos. La cuenta quedará pendiente hasta que sea
          revisada por la administración.
        </p>

        <form className="registration-grid" onSubmit={register}>
          <div className="field">
            <label htmlFor="nombre">Nombre</label>
            <input id="nombre" name="nombre" required />
          </div>
          <div className="field">
            <label htmlFor="apellido">Apellido</label>
            <input id="apellido" name="apellido" required />
          </div>
          <div className="field">
            <label htmlFor="dni">DNI</label>
            <input id="dni" name="dni" inputMode="numeric" required />
          </div>
          <div className="field">
            <label htmlFor="telefono">Teléfono</label>
            <input id="telefono" name="telefono" inputMode="tel" required />
          </div>
          <div className="field">
            <label htmlFor="fecha_nacimiento">Fecha de nacimiento</label>
            <input
              id="fecha_nacimiento"
              name="fecha_nacimiento"
              type="date"
              min="1900-01-01"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="email">Correo electrónico</label>
            <input id="email" name="email" type="email" required />
          </div>
          <div className="field">
            <label htmlFor="rol">Función sindical</label>
            <select id="rol" name="rol" required>
              <option value="">Seleccionar</option>
              <option>Dirigente</option>
              <option>Delegado</option>
              <option>Otro</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="empresa">Empresa</label>
            <select id="empresa" name="empresa" required>
              <option value="">Seleccionar</option>
              {companies.map((company) => (
                <option key={company.id} value={company.nombre}>
                  {company.nombre}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="convenio">Convenio</label>
            <select id="convenio" name="convenio" required>
              <option value="">Seleccionar</option>
              {agreements.map((agreement) => (
                <option key={agreement.id} value={agreement.nombre}>
                  {agreement.nombre}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              minLength={6}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="confirmation">Repetir contraseña</label>
            <input
              id="confirmation"
              name="confirmation"
              type="password"
              minLength={8}
              required
            />
          </div>

          <label className="full consent-field">
            <input name="compartir_cumpleanos" type="checkbox" />
            <span>
              Autorizo a SIGCA a informar mi cumpleaños a integrantes
              autorizados del sindicato. No se mostrará mi año de nacimiento.
            </span>
          </label>

          {message && (
            <div className={`form-message ${message.type} full`} role="alert">
              {message.text}
            </div>
          )}

          <button className="submit full" disabled={loading}>
            {loading ? "Enviando..." : "Solicitar cuenta"}
          </button>
        </form>

        <Link className="back-link" href="/acceso">
          ← Volver al ingreso
        </Link>
      </section>
    </main>
  );
}
