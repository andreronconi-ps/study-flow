import { FOCUSES } from "@/lib/study-data";
import type { Profile } from "@/lib/study-api";
import { Flame, Target, TrendingUp, Trophy, Brain, CalendarDays, ChevronRight, Settings2, LogOut } from "lucide-react";
import type { Tab } from "./BottomNav";

type Props = {
  profile: Profile;
  rank: number | null;
  onEditProfile: () => void;
  onSignOut: () => void;
  setTab: (t: Tab) => void;
};

export function Dashboard({ profile, rank, onEditProfile, onSignOut, setTab }: Props) {
  const f = FOCUSES.find((x) => x.id === profile.focus)!;
  const points = profile.total_points;
  const nextLevelAt = Math.max(Math.ceil(points / 5000) * 5000, 5000);
  const levelProgress = ((points % 5000) / 5000) * 100;
  const level = Math.floor(points / 5000) + 1;
  const accuracy = profile.questions_answered > 0
    ? Math.round((profile.correct_answers / profile.questions_answered) * 100)
    : 0;

  return (
    <div className="px-5 pt-10 pb-32 max-w-md mx-auto">
      <div className="flex items-center justify-between">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">Bem-vindo de volta</p>
          <h1 className="font-display text-2xl font-bold mt-0.5 truncate">{profile.display_name}</h1>
        </div>
        <div className="flex gap-2 shrink-0">
          <button onClick={onEditProfile} className="rounded-full border border-border bg-card p-2.5 text-muted-foreground hover:text-foreground" aria-label="Editar perfil">
            <Settings2 size={18} />
          </button>
          <button onClick={onSignOut} className="rounded-full border border-border bg-card p-2.5 text-muted-foreground hover:text-foreground" aria-label="Sair">
            <LogOut size={18} />
          </button>
        </div>
      </div>

      <button onClick={onEditProfile} className="mt-5 w-full rounded-2xl border border-border bg-gradient-surface p-4 flex items-center gap-3 text-left">
        <div className="text-2xl">{f.emoji}</div>
        <div className="flex-1">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Foco atual</p>
          <p className="font-display font-semibold">{f.label}</p>
        </div>
        <ChevronRight size={18} className="text-muted-foreground" />
      </button>

      <div className="mt-4 rounded-2xl bg-gradient-primary p-5 shadow-glow text-primary-foreground relative overflow-hidden">
        <div className="absolute -right-8 -top-8 size-32 rounded-full bg-white/10 blur-2xl" />
        <div className="relative">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs opacity-80">Nível {level}</p>
              <p className="font-display text-4xl font-bold mt-1 leading-none">
                {points.toLocaleString("pt-BR")}
                <span className="text-base font-medium opacity-80 ml-1">XP</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs opacity-80">Nacional</p>
              <p className="font-display text-2xl font-bold mt-1">{rank ? `#${rank}` : "—"}</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="h-2 rounded-full bg-white/20 overflow-hidden">
              <div className="h-full bg-white rounded-full transition-all" style={{ width: `${levelProgress}%` }} />
            </div>
            <p className="text-[11px] opacity-80 mt-1.5">
              {nextLevelAt - points} XP para o nível {level + 1}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        <StatCard icon={<Flame size={16} className="text-accent" />} label="Sequência" value={`${profile.current_streak}d`} />
        <StatCard icon={<Target size={16} className="text-secondary" />} label="Questões" value={String(profile.questions_answered)} />
        <StatCard icon={<TrendingUp size={16} className="text-success" />} label="Acerto" value={profile.questions_answered ? `${accuracy}%` : "—"} />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <ActionCard onClick={() => setTab("quiz")} icon={<Brain size={20} />} title="Responder" subtitle="Ganhe XP agora" accent />
        <ActionCard onClick={() => setTab("ranking")} icon={<Trophy size={20} />} title="Ranking" subtitle="Veja sua posição" />
        <ActionCard onClick={() => setTab("schedule")} icon={<CalendarDays size={20} />} title="Cronograma" subtitle="Plano da semana" />
        <ActionCard icon={<Target size={20} />} title="Simulado" subtitle="Em breve" disabled />
      </div>

      {profile.questions_answered === 0 && (
        <div className="mt-6 rounded-2xl border border-primary/30 bg-primary/5 p-4">
          <p className="text-[10px] uppercase tracking-wider text-primary font-semibold">Comece agora</p>
          <p className="font-display font-semibold mt-1">Responda sua primeira questão</p>
          <p className="text-xs text-muted-foreground mt-1">
            A cada acerto você ganha XP e entra no ranking local, regional, nacional e mundial.
          </p>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-3">
      <div className="flex items-center gap-1.5">{icon}<span className="text-[10px] text-muted-foreground uppercase tracking-wider">{label}</span></div>
      <p className="font-display text-xl font-bold mt-1.5">{value}</p>
    </div>
  );
}

function ActionCard({ icon, title, subtitle, onClick, accent, disabled }: {
  icon: React.ReactNode; title: string; subtitle: string; onClick?: () => void; accent?: boolean; disabled?: boolean;
}) {
  return (
    <button onClick={onClick} disabled={disabled}
      className={`text-left rounded-2xl p-4 border transition-all disabled:opacity-50 ${
        accent ? "bg-gradient-primary border-transparent text-primary-foreground shadow-glow"
               : "bg-card border-border hover:border-primary"
      }`}>
      <div className={`size-9 rounded-xl flex items-center justify-center ${accent ? "bg-white/20" : "bg-muted"}`}>
        {icon}
      </div>
      <p className="font-display font-semibold mt-3">{title}</p>
      <p className={`text-xs mt-0.5 ${accent ? "opacity-80" : "text-muted-foreground"}`}>{subtitle}</p>
    </button>
  );
}
