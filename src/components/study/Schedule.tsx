import { useMemo } from "react";
import { getSchedule, FOCUSES } from "@/lib/study-data";
import type { Profile } from "@/lib/study-api";
import { BookOpen, FileQuestion, Repeat, ClipboardCheck, Clock, GraduationCap } from "lucide-react";

const typeMeta = {
  Teoria: { Icon: BookOpen, color: "text-secondary", bg: "bg-secondary/15" },
  Questões: { Icon: FileQuestion, color: "text-accent", bg: "bg-accent/15" },
  Revisão: { Icon: Repeat, color: "text-primary", bg: "bg-primary/15" },
  Simulado: { Icon: ClipboardCheck, color: "text-success", bg: "bg-success/15" },
} as const;

export function Schedule({ profile }: { profile: Profile }) {
  const schedule = useMemo(
    () => getSchedule(profile.focus!, {
      schoolStatus: profile.school_status,
      schoolStart: profile.school_start,
      schoolEnd: profile.school_end,
      schoolDays: profile.school_days,
    }),
    [profile.focus, profile.school_status, profile.school_start, profile.school_end, profile.school_days],
  );
  const f = FOCUSES.find((x) => x.id === profile.focus)!;

  const today = new Date().toLocaleDateString("pt-BR", { weekday: "long" });
  const todayLabel = today.charAt(0).toUpperCase() + today.slice(1).replace("-feira", "");

  const totalBlocks = schedule.reduce((acc, d) => acc + d.blocks.length, 0);

  return (
    <div className="px-5 pt-10 pb-32 max-w-md mx-auto">
      <div>
        <p className="text-xs text-muted-foreground">Plano de estudos para</p>
        <h1 className="font-display text-2xl font-bold mt-0.5">{f.label} {f.emoji}</h1>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock size={14} /><span className="text-[10px] uppercase tracking-wider">Semana</span>
          </div>
          <p className="font-display text-2xl font-bold mt-2">{totalBlocks}</p>
          <p className="text-xs text-muted-foreground">blocos de estudo</p>
        </div>
        <div className="rounded-2xl bg-gradient-primary p-4 text-primary-foreground shadow-glow">
          <p className="text-[10px] uppercase tracking-wider opacity-80">Hoje</p>
          <p className="font-display text-2xl font-bold mt-2 capitalize">{todayLabel}</p>
          <p className="text-xs opacity-80">com base na sua rotina</p>
        </div>
      </div>

      {profile.school_status === "studying" && profile.school_start && profile.school_end && (
        <div className="mt-4 rounded-2xl border border-secondary/30 bg-secondary/5 p-3 flex items-center gap-2 text-xs">
          <GraduationCap size={14} className="text-secondary" />
          <span className="text-muted-foreground">
            Aulas {profile.school_start.slice(0,5)}–{profile.school_end.slice(0,5)} · cronograma encaixado fora desse horário
          </span>
        </div>
      )}

      <div className="mt-6 space-y-4">
        {schedule.map((day) => (
          <div key={day.day} className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="px-4 py-3 border-b border-border flex items-center justify-between">
              <p className="font-display font-semibold">{day.day}</p>
              <p className="text-[11px] text-muted-foreground">{day.blocks.length} blocos</p>
            </div>
            <div className="divide-y divide-border">
              {day.blocks.map((b, i) => {
                const meta = typeMeta[b.type];
                return (
                  <div key={i} className="flex items-center gap-3 p-3.5">
                    <div className="font-display text-sm font-bold w-14 text-muted-foreground tabular-nums">{b.time}</div>
                    <div className={`size-9 rounded-xl ${meta.bg} flex items-center justify-center ${meta.color}`}>
                      <meta.Icon size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{b.subject}</p>
                      <p className="text-[11px] text-muted-foreground">{b.type} · {b.duration}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
