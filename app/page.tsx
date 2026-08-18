"use client";

import { useMemo, useState } from "react";

type Mode = "price" | "value";

const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 2,
});

function NumericField({
  id,
  label,
  value,
  onChange,
  prefix,
  suffix,
  step = "1",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  prefix?: string;
  suffix?: string;
  step?: string;
}) {
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      <span className="input-shell">
        {prefix && <span className="input-affix prefix">{prefix}</span>}
        <input
          id={id}
          type="number"
          min="0"
          step={step}
          inputMode="decimal"
          placeholder="0"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        {suffix && <span className="input-affix suffix">{suffix}</span>}
      </span>
    </label>
  );
}

export default function Home() {
  const [mode, setMode] = useState<Mode>("price");
  const [hours, setHours] = useState("8");
  const [minutes, setMinutes] = useState("0");
  const [hourlyRate, setHourlyRate] = useState("75");
  const [received, setReceived] = useState("600");

  const totalHours = Math.max(0, Number(hours) || 0) + Math.max(0, Number(minutes) || 0) / 60;
  const result = useMemo(() => {
    if (mode === "price") return totalHours * Math.max(0, Number(hourlyRate) || 0);
    if (totalHours === 0) return 0;
    return Math.max(0, Number(received) || 0) / totalHours;
  }, [mode, totalHours, hourlyRate, received]);

  const clear = () => {
    setHours("");
    setMinutes("");
    if (mode === "price") setHourlyRate("");
    else setReceived("");
  };

  const formattedDuration = `${Math.floor(totalHours)}h ${Math.round((totalHours % 1) * 60)}min`;

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#calculator" aria-label="Hora Certa — início">
          <span className="brand-mark" aria-hidden="true">↗</span>
          <span>HORA CERTA</span>
        </a>
        <span className="top-note">Calculadora para profissionais independentes</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span /> SEU TEMPO TEM VALOR</p>
          <h1>Trabalhe por conta.<br /><em>Cobre com clareza.</em></h1>
          <p className="intro">
            Transforme horas em preço — ou descubra quanto cada hora do seu trabalho realmente rendeu.
          </p>
          <div className="trust-row" aria-label="Características">
            <span>✓ Grátis</span><span>✓ Sem cadastro</span><span>✓ Direto ao ponto</span>
          </div>
        </div>

        <div className="calculator" id="calculator">
          <div className="mode-tabs" role="tablist" aria-label="Tipo de cálculo">
            <button
              className={mode === "price" ? "active" : ""}
              onClick={() => setMode("price")}
              role="tab"
              aria-selected={mode === "price"}
            >
              Quero precificar
            </button>
            <button
              className={mode === "value" ? "active" : ""}
              onClick={() => setMode("value")}
              role="tab"
              aria-selected={mode === "value"}
            >
              Quero analisar
            </button>
          </div>

          <div className="card-content">
            <div className="card-heading">
              <span className="step-number">01</span>
              <div>
                <h2>{mode === "price" ? "Calcule seu preço" : "Descubra seu valor/hora"}</h2>
                <p>{mode === "price" ? "Quanto você deve cobrar por este serviço?" : "Quanto seu trabalho rendeu por hora?"}</p>
              </div>
            </div>

            <div className="time-grid">
              <NumericField id="hours" label="Horas trabalhadas" value={hours} onChange={setHours} suffix="h" />
              <NumericField id="minutes" label="Minutos" value={minutes} onChange={setMinutes} suffix="min" />
            </div>

            {mode === "price" ? (
              <NumericField id="hourly-rate" label="Quanto quero receber por hora" value={hourlyRate} onChange={setHourlyRate} prefix="R$" step="0.01" />
            ) : (
              <NumericField id="received" label="Quanto recebi pelo serviço" value={received} onChange={setReceived} prefix="R$" step="0.01" />
            )}

            <div className="result" aria-live="polite">
              <div className="result-label">
                <span>{mode === "price" ? "Valor sugerido" : "Sua hora valeu"}</span>
                <small>{formattedDuration} de trabalho</small>
              </div>
              <strong>{money.format(result)}</strong>
              <span className="result-unit">{mode === "value" ? "/ hora" : "pelo serviço"}</span>
            </div>

            <button className="clear-button" type="button" onClick={clear}>Limpar valores</button>
          </div>
        </div>
      </section>

      <section className="monthly-reference" aria-labelledby="monthly-title">
        <div className="monthly-number" aria-hidden="true">
          <strong>173</strong>
          <span>horas<br />por mês</span>
        </div>
        <div className="monthly-copy">
          <p className="monthly-kicker">REFERÊNCIA MENSAL</p>
          <h2 id="monthly-title">Quantas horas há em um mês de trabalho?</h2>
          <p>
            Em uma jornada de <strong>40 horas por semana</strong>, a média é de aproximadamente
            <strong> 173 horas por mês</strong>. O cálculo considera o ano inteiro:
            <span className="monthly-formula">40h × 52 semanas ÷ 12 meses = 173,3h</span>
          </p>
        </div>
        <aside className="monthly-tip">
          <span>IMPORTANTE</span>
          <p>Para precificar, desconte pausas, tarefas administrativas e horas sem cobrança. Nem toda hora trabalhada é faturável.</p>
        </aside>
      </section>

      <footer>
        <p>Feito para quem transforma tempo em trabalho.</p>
        <span>Os cálculos são estimativas e não incluem impostos ou custos adicionais.</span>
      </footer>
    </main>
  );
}
