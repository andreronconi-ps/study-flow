import { useState } from "react";
import { FOCUSES, type FocusId } from "@/lib/study-data";
import type { Profile } from "@/lib/study-api";
import { Sparkles, Loader2, GraduationCap, Briefcase } from "lucide-react";

type Step = "focus" | "routine" | "location";

export function ProfileSetup({
  initial,
  onSave,
}: {
  initial: Profile;
  onSave: (patch: Partial<Profile>) => Promise<void>;
}) {
  const [step, setStep] = useState<Step>(initial.focus ? "routine" : "focus");
  const [focus, setFocus] = useState<FocusId | null>(initial.focus);
  const [schoolStatus, setSchoolStatus] = useState<"studying" | "finished" | null>(initial.school_status);
  const [schoolStart, setSchoolStart] = useState(initial.school_start?.slice(0, 5) ?? "07:30");
  const [schoolEnd, setSchoolEnd] = useState(initial.school_end?.slice(0, 5) ?? "12:30");
  const [schoolDays, setSchoolDays] = useState<number[]>(initial.school_days ?? [1, 2, 3, 4, 5]);
  const [commitments, setCommitments] = useState(initial.commitments ?? "");
  const [city, setCity] = useState(initial.city ?? "");
  const [state, setState] = useState(initial.state ?? "");
  const [country, setCountry] = useState(initial.country ?? "Brasil");
  const [name, setName] = useState(initial.display_name ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function toggleDay(d: number) {
    setSchoolDays((cur) => (cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d].sort()));
  }

  async function handleFinish() {
    if (!focus) return;
    setSaving(true);
    setError(null);
    try {
      await onSave({
        display_name: name.trim() || "Estudante",
        focus,
        school_status: schoolStatus,
        school_start: schoolStatus === "studying" ? schoolStart : null,
        school_end: schoolStatus === "studying" ? schoolEnd : null,
        school_days: schoolStatus === "studying" ? schoolDays : null,
        commitments: commitments.trim() || null,
        city: city.trim() || null,
        state: state.trim() || null,
        country: country.trim() || "Brasil",
      });
    } catch (e: any) {
      setError(e?.message ?? "Erro ao salvar");
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1 px-6 pt-12 pb-10 max-w-md mx-auto w-full">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
          <Sparkles size={12} className="text-accent" />
          <span>Configuração inicial · {step === "focus" ? "1" : step === "routine" ? "2" : "3"} de 3</span>
        </div>

        {step === "focus" && (
          <>
            <h1 className="font-display mt-5 text-3xl font-bold leading-tight">
              Qual é o seu <span className="text-transparent bg-clip-text bg-gradient-primary">foco</span>?
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Suas questões, cronograma e ranking serão personalizados.
            </p>
            <div className="mt-6 grid gap-3">
              {FOCUSES.map((f) => (
                <button
                  key={f.id}
                  onClick={() => { setFocus(f.id); setStep("routine"); }}
                  className={`text-left rounded-2xl border p-4 transition-all ${
                    focus === f.id ? "border-primary shadow-glow bg-gradient-surface" : "border-border bg-card hover:border-primary"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{f.emoji}</div>
                    <div className="flex-1">
                      <div className="font-display font-semibold">{f.label}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{f.description}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {step === "routine" && (
          <>
            <h1 className="font-display mt-5 text-3xl font-bold leading-tight">Sua rotina</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Vamos montar um cronograma que cabe no seu dia.
            </p>

            <p className="mt-6 text-xs uppercase tracking-wider text-muted-foreground font-semibold">Você está na escola?</p>
            <div className="mt-2 grid grid-cols-2 gap-3">
              <StatusCard
                active={schoolStatus === "studying"}
                onClick={() => setSchoolStatus("studying")}
                icon={<GraduationCap size={18} />}
                title="Estudando"
                subtitle="Escola/faculdade"
              />
              <StatusCard
                active={schoolStatus === "finished"}
                onClick={() => setSchoolStatus("finished")}
                icon={<Briefcase size={18} />}
                title="Já terminei"
                subtitle="Tempo livre"
              />
            </div>

            {schoolStatus === "studying" && (
              <>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-border bg-card p-3">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Entrada</p>
                    <input type="time" value={schoolStart} onChange={(e) => setSchoolStart(e.target.value)}
                      className="mt-1 w-full bg-transparent font-display text-xl font-bold outline-none" />
                  </div>
                  <div className="rounded-2xl border border-border bg-card p-3">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Saída</p>
                    <input type="time" value={schoolEnd} onChange={(e) => setSchoolEnd(e.target.value)}
                      className="mt-1 w-full bg-transparent font-display text-xl font-bold outline-none" />
                  </div>
                </div>
                <p className="mt-5 text-xs uppercase tracking-wider text-muted-foreground font-semibold">Dias com aula</p>
                <div className="mt-2 flex gap-1.5">
                  {[
                    { d: 1, l: "Seg" }, { d: 2, l: "Ter" }, { d: 3, l: "Qua" }, { d: 4, l: "Qui" },
                    { d: 5, l: "Sex" }, { d: 6, l: "Sáb" }, { d: 7, l: "Dom" },
                  ].map(({ d, l }) => (
                    <button
                      key={d}
                      onClick={() => toggleDay(d)}
                      className={`flex-1 rounded-xl py-2.5 text-xs font-medium border transition-all ${
                        schoolDays.includes(d)
                          ? "bg-gradient-primary text-primary-foreground border-transparent shadow-glow"
                          : "bg-card text-muted-foreground border-border"
                      }`}
                    >{l}</button>
                  ))}
                </div>
              </>
            )}

            <p className="mt-5 text-xs uppercase tracking-wider text-muted-foreground font-semibold">Outros compromissos (opcional)</p>
            <textarea
              value={commitments}
              onChange={(e) => setCommitments(e.target.value)}
              placeholder="Ex.: trabalho das 14h às 18h, academia 19h…"
              rows={2}
              className="mt-2 w-full rounded-2xl border border-border bg-card p-3 text-sm outline-none focus:border-primary"
            />

            <button
              onClick={() => setStep("location")}
              disabled={!schoolStatus}
              className="mt-6 w-full rounded-2xl bg-gradient-primary text-primary-foreground py-3.5 font-display font-semibold shadow-glow disabled:opacity-50"
            >
              Próximo
            </button>
          </>
        )}

        {step === "location" && (
          <>
            <h1 className="font-display mt-5 text-3xl font-bold leading-tight">Quase lá</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Sua localização define o ranking <strong>local</strong>, <strong>regional</strong> e <strong>nacional</strong>.
            </p>

            <div className="mt-6 grid gap-3">
              <Labeled label="Nome de exibição">
                <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40}
                  className="w-full bg-transparent outline-none text-sm" />
              </Labeled>
              <Labeled label="Cidade">
                <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Ex.: São Paulo" maxLength={60}
                  className="w-full bg-transparent outline-none text-sm" />
              </Labeled>
              <div className="grid grid-cols-2 gap-3">
                <Labeled label="Estado">
                  <input value={state} onChange={(e) => setState(e.target.value)} placeholder="SP" maxLength={4}
                    className="w-full bg-transparent outline-none text-sm uppercase" />
                </Labeled>
                <Labeled label="País">
                  <input value={country} onChange={(e) => setCountry(e.target.value)} maxLength={40}
                    className="w-full bg-transparent outline-none text-sm" />
                </Labeled>
              </div>
            </div>

            {error && (
              <p className="mt-3 text-xs text-destructive bg-destructive/10 border border-destructive/30 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              onClick={handleFinish}
              disabled={saving || !focus}
              className="mt-6 w-full rounded-2xl bg-gradient-primary text-primary-foreground py-3.5 font-display font-semibold shadow-glow flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {saving && <Loader2 size={16} className="animate-spin" />}
              Concluir
            </button>
            <button
              onClick={() => setStep("routine")}
              className="mt-3 w-full text-xs text-muted-foreground"
            >Voltar</button>
          </>
        )}
      </div>
    </div>
  );
}

function StatusCard({ active, onClick, icon, title, subtitle }: {
  active: boolean; onClick: () => void; icon: React.ReactNode; title: string; subtitle: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`text-left rounded-2xl border p-4 transition-all ${
        active ? "border-primary bg-gradient-surface shadow-glow" : "border-border bg-card"
      }`}
    >
      <div className={`size-9 rounded-xl flex items-center justify-center ${active ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
        {icon}
      </div>
      <p className="font-display font-semibold mt-3">{title}</p>
      <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
    </button>
  );
}

function Labeled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card px-4 py-3 focus-within:border-primary">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <div className="mt-1">{children}</div>
    </div>
  );
}
