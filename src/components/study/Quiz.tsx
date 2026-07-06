import { useMemo, useState } from "react";
import { recordAnswer, type Profile } from "@/lib/study-api";
import { getQuestionsFor, type FocusId } from "@/lib/study-data";
import { Check, X, Zap, ArrowRight, RotateCcw, Loader2 } from "lucide-react";

export function Quiz({ focus, onProfileUpdate }: { focus: FocusId; onProfileUpdate: (p: Profile) => void }) {
  const questions = useMemo(() => getQuestionsFor(focus), [focus]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sessionPoints, setSessionPoints] = useState(0);
  const [sessionStreak, setSessionStreak] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const q = questions[index % questions.length];

  async function choose(i: number) {
    if (revealed || submitting) return;
    setSelected(i);
    setRevealed(true);
    setSubmitting(true);
    setError(null);
    const correct = i === q.correctIndex;
    const bonus = correct && sessionStreak >= 2 ? 5 : 0;
    const earned = correct ? q.points + bonus : 0;
    try {
      const profile = await recordAnswer({
        questionId: q.id,
        focus,
        correct,
        points: earned,
      });
      onProfileUpdate(profile);
      if (correct) {
        setSessionPoints((p) => p + earned);
        setSessionStreak((s) => s + 1);
      } else {
        setSessionStreak(0);
      }
    } catch (e: any) {
      setError(e?.message ?? "Erro ao registrar resposta");
    } finally {
      setSubmitting(false);
    }
  }

  function next() {
    setSelected(null);
    setRevealed(false);
    setIndex((i) => i + 1);
  }

  function reset() {
    setSelected(null);
    setRevealed(false);
    setIndex(0);
    setSessionPoints(0);
    setSessionStreak(0);
  }

  return (
    <div className="px-5 pt-10 pb-32 max-w-md mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Questão {(index % questions.length) + 1} de {questions.length}</p>
          <h1 className="font-display text-2xl font-bold mt-0.5">{q.subject}</h1>
        </div>
        <button onClick={reset} className="rounded-full p-2 text-muted-foreground hover:text-foreground" aria-label="Reiniciar">
          <RotateCcw size={18} />
        </button>
      </div>

      <div className="mt-4 rounded-2xl bg-gradient-surface border border-border p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-accent/20 flex items-center justify-center">
            <Zap size={16} className="text-accent" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Sessão</p>
            <p className="font-display font-bold">+{sessionPoints} XP</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Combo</p>
          <p className="font-display font-bold text-accent">🔥 {sessionStreak}x</p>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-md ${
            q.difficulty === "Fácil" ? "bg-success/15 text-success" :
            q.difficulty === "Médio" ? "bg-secondary/15 text-secondary" :
            "bg-destructive/15 text-destructive"
          }`}>{q.difficulty}</span>
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-md bg-accent/15 text-accent">
            +{q.points} XP
          </span>
        </div>
        {q.context && (
          <div className="mb-3 rounded-xl border-l-2 border-primary/60 bg-muted/40 px-3 py-2.5 text-xs italic leading-relaxed text-muted-foreground whitespace-pre-line">
            {q.context}
          </div>
        )}
        <p className="text-base leading-relaxed">{q.prompt}</p>

        <div className="mt-5 grid gap-2.5">
          {q.options.map((opt, i) => {
            const isCorrect = i === q.correctIndex;
            const isSelected = i === selected;
            let cls = "border-border bg-background hover:border-primary";
            if (revealed && isCorrect) cls = "border-success bg-success/10";
            else if (revealed && isSelected && !isCorrect) cls = "border-destructive bg-destructive/10";
            else if (revealed) cls = "border-border bg-background opacity-60";

            return (
              <button
                key={i}
                onClick={() => choose(i)}
                disabled={revealed || submitting}
                className={`text-left rounded-xl border p-3.5 flex items-center gap-3 transition-all ${cls}`}
              >
                <div className={`size-7 rounded-lg border flex items-center justify-center text-xs font-semibold shrink-0 ${
                  revealed && isCorrect ? "border-success bg-success text-success-foreground" :
                  revealed && isSelected && !isCorrect ? "border-destructive bg-destructive text-destructive-foreground" :
                  "border-border bg-card text-muted-foreground"
                }`}>
                  {revealed && isCorrect ? <Check size={14} /> : revealed && isSelected && !isCorrect ? <X size={14} /> : String.fromCharCode(65 + i)}
                </div>
                <span className="text-sm flex-1">{opt}</span>
              </button>
            );
          })}
        </div>

        {revealed && (
          <div className={`mt-4 rounded-xl p-3 text-sm ${
            selected === q.correctIndex ? "bg-success/10 text-foreground" : "bg-muted text-foreground"
          }`}>
            <p className="font-semibold mb-1 flex items-center gap-2">
              {submitting && <Loader2 size={14} className="animate-spin" />}
              {selected === q.correctIndex ? `✓ Correto! +${q.points} XP` : "Resposta correta:"}
            </p>
            <p className="text-muted-foreground text-xs leading-relaxed">{q.explanation}</p>
          </div>
        )}

        {error && (
          <p className="mt-3 text-xs text-destructive bg-destructive/10 border border-destructive/30 rounded-lg px-3 py-2">
            {error}
          </p>
        )}
      </div>

      {revealed && !submitting && (
        <button
          onClick={next}
          className="mt-4 w-full rounded-2xl bg-gradient-primary text-primary-foreground py-4 font-display font-semibold shadow-glow flex items-center justify-center gap-2"
        >
          Próxima questão <ArrowRight size={18} />
        </button>
      )}
    </div>
  );
}
