import { Home, Trophy, Brain, CalendarDays } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";

export type Tab = "home" | "quiz" | "ranking" | "schedule";

const items: { id: Tab; label: string; Icon: typeof Home }[] = [
  { id: "home", label: "Início", Icon: Home },
  { id: "quiz", label: "Questões", Icon: Brain },
  { id: "ranking", label: "Ranking", Icon: Trophy },
  { id: "schedule", label: "Cronograma", Icon: CalendarDays },
];

export function BottomNav({ tab, setTab }: { tab: Tab; setTab: Dispatch<SetStateAction<Tab>> }) {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 border-t border-border bg-card/95 backdrop-blur-xl">
      <div className="mx-auto max-w-md grid grid-cols-4 px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {items.map(({ id, label, Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              onClick={() => setTab(id)}
              className="flex flex-col items-center gap-1 py-1.5 px-1 rounded-xl transition-colors"
            >
              <div
                className={`p-2 rounded-xl transition-all ${
                  active
                    ? "bg-gradient-primary text-primary-foreground shadow-glow"
                    : "text-muted-foreground"
                }`}
              >
                <Icon size={18} strokeWidth={2.2} />
              </div>
              <span
                className={`text-[10px] font-medium tracking-wide ${
                  active ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
