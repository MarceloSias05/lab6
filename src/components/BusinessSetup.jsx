import { useState } from 'react';
import { useBusinessStore } from '../store/useBusinessStore';
import { INDUSTRIES, PLATFORMS, TONES, OBJECTIVES } from '../data/industries';
import SelectCard from './SelectCard';

export default function BusinessSetup() {
  const setSetup = useBusinessStore((s) => s.setSetup);
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    name: '',
    industry: null,
    platform: null,
    tone: null,
    objective: null,
    audience: '',
  });

  const update = (field, value) => setData((d) => ({ ...d, [field]: value }));

  const steps = [
    { title: '¿Cómo se llama tu negocio?', key: 'name' },
    { title: '¿Cuál es tu giro?', key: 'industry' },
    { title: '¿Para qué plataforma vas a generar?', key: 'platform' },
    { title: '¿Qué tono te representa?', key: 'tone' },
    { title: '¿Cuál es tu objetivo principal?', key: 'objective' },
  ];

  const current = steps[step];
  const canAdvance = current.key === 'name' ? data.name.trim().length > 1 : !!data[current.key];

  const next = () => {
    if (step < steps.length - 1) setStep(step + 1);
    else setSetup(data);
  };
  const back = () => step > 0 && setStep(step - 1);

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent to-accent-soft flex items-center justify-center font-bold text-white">
            C
          </div>
          <h1 className="text-xl font-bold text-white">ContentBoost B2B</h1>
        </div>

        <div className="flex gap-2 mb-8">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all ${
                i <= step ? 'bg-accent' : 'bg-ink-700'
              }`}
            />
          ))}
        </div>

        <div className="card p-8">
          <div className="text-sm text-gray-400 mb-2">
            Paso {step + 1} de {steps.length}
          </div>
          <h2 className="text-2xl font-bold text-white mb-6">{current.title}</h2>

          {current.key === 'name' && (
            <input
              autoFocus
              type="text"
              value={data.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="Ej. Andamios El Norte"
              className="input text-lg py-3"
              onKeyDown={(e) => e.key === 'Enter' && canAdvance && next()}
            />
          )}

          {current.key === 'industry' && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {INDUSTRIES.map((i) => (
                <SelectCard
                  key={i.id}
                  active={data.industry === i.id}
                  icon={i.icon}
                  title={i.name}
                  onClick={() => update('industry', i.id)}
                />
              ))}
            </div>
          )}

          {current.key === 'platform' && (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {PLATFORMS.map((p) => (
                <SelectCard
                  key={p.id}
                  active={data.platform === p.id}
                  icon={p.icon}
                  title={p.name}
                  onClick={() => update('platform', p.id)}
                />
              ))}
            </div>
          )}

          {current.key === 'tone' && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {TONES.map((t) => (
                <SelectCard
                  key={t.id}
                  active={data.tone === t.id}
                  title={t.name}
                  subtitle={t.desc}
                  onClick={() => update('tone', t.id)}
                />
              ))}
            </div>
          )}

          {current.key === 'objective' && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {OBJECTIVES.map((o) => (
                <SelectCard
                  key={o.id}
                  active={data.objective === o.id}
                  title={o.name}
                  subtitle={o.desc}
                  onClick={() => update('objective', o.id)}
                />
              ))}
            </div>
          )}

          <div className="flex justify-between items-center mt-8">
            <button
              type="button"
              onClick={back}
              disabled={step === 0}
              className="btn-ghost disabled:opacity-40 disabled:cursor-not-allowed"
            >
              ← Atrás
            </button>
            <button
              type="button"
              onClick={next}
              disabled={!canAdvance}
              className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {step === steps.length - 1 ? 'Empezar a generar →' : 'Siguiente →'}
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-gray-500 mt-6">
          Tu configuración se guarda local. Puedes cambiarla cuando quieras.
        </p>
      </div>
    </div>
  );
}
