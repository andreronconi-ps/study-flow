import { useEffect, useMemo, useState } from "react";
import { SCOPES, type FocusId } from "@/lib/study-data";
import { fetchRanking, fetchFriends, searchUsersByName, addFriend, type Profile, type Scope } from "@/lib/study-api";
import { Crown, Medal, Users, Globe2, MapPin, Map, Flag, Loader2, UserPlus, Search } from "lucide-react";

const SCOPE_ICONS: Record<Scope, typeof MapPin> = {
  local: MapPin, regional: Map, nacional: Flag, mundial: Globe2, amigos: Users,
};

type Row = {
  id: string;
  display_name: string;
  city: string | null;
  state: string | null;
  country: string | null;
  total_points: number;
};

export function Ranking({ me }: { me: Profile }) {
  const [scope, setScope] = useState<Scope>("nacional");
  const [rows, setRows] = useState<Row[]>([]);
  const [friendIds, setFriendIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const friends = await fetchFriends(me.id);
      const ids = friends.map((f) => f.id);
      setFriendIds(ids);
      const data = await fetchRanking({ focus: me.focus!, scope, me, friendIds: ids });
      setRows(data as Row[]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [scope, me.id, me.focus, me.total_points]);

  const sorted = useMemo(() => {
    // ensure 'me' appears with up-to-date points
    const others = rows.filter((r) => r.id !== me.id);
    const mine: Row = {
      id: me.id, display_name: me.display_name, city: me.city, state: me.state, country: me.country, total_points: me.total_points,
    };
    return [...others, mine].sort((a, b) => b.total_points - a.total_points);
  }, [rows, me]);

  const meIndex = sorted.findIndex((p) => p.id === me.id);
  const top3 = sorted.slice(0, 3);
  const rest = sorted.slice(3);

  return (
    <div className="px-5 pt-10 pb-32 max-w-md mx-auto">
      <div>
        <p className="text-xs text-muted-foreground">Sua posição</p>
        <h1 className="font-display text-2xl font-bold mt-0.5">Ranking</h1>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto -mx-5 px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {SCOPES.map((s) => {
          const Icon = SCOPE_ICONS[s.id];
          const active = scope === s.id;
          return (
            <button key={s.id} onClick={() => setScope(s.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium border transition-all ${
                active ? "bg-gradient-primary text-primary-foreground border-transparent shadow-glow"
                       : "bg-card text-muted-foreground border-border hover:text-foreground"
              }`}>
              <Icon size={13} />{s.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 rounded-2xl border border-primary/30 bg-gradient-surface p-4 flex items-center gap-3">
        <div className="font-display text-2xl font-bold text-primary w-10 text-center">
          {meIndex >= 0 ? `#${meIndex + 1}` : "—"}
        </div>
        <div className="size-11 rounded-full bg-gradient-primary flex items-center justify-center font-display font-bold text-primary-foreground">
          {initials(me.display_name)}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-display font-semibold truncate">{me.display_name}</p>
          <p className="text-xs text-muted-foreground truncate">{[me.city, me.state].filter(Boolean).join(", ") || "—"}</p>
        </div>
        <div className="text-right">
          <p className="font-display font-bold">{me.total_points.toLocaleString("pt-BR")}</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">XP</p>
        </div>
      </div>

      {scope === "amigos" && (
        <div className="mt-4">
          <button
            onClick={() => setShowAdd((v) => !v)}
            className="w-full rounded-2xl border border-border bg-card p-3 flex items-center justify-center gap-2 text-sm font-medium hover:border-primary"
          >
            <UserPlus size={16} /> {showAdd ? "Fechar" : "Adicionar amigo"}
          </button>
          {showAdd && <AddFriend me={me} onAdded={() => { setShowAdd(false); load(); }} />}
        </div>
      )}

      {loading ? (
        <div className="mt-6 flex justify-center py-8 text-muted-foreground"><Loader2 className="animate-spin" /></div>
      ) : (
        <>
          {top3.length === 3 && (
            <div className="mt-6 grid grid-cols-3 gap-2 items-end">
              <Podium row={top3[1]} place={2} height="h-24" isMe={top3[1].id === me.id} />
              <Podium row={top3[0]} place={1} height="h-32" isMe={top3[0].id === me.id} highlight />
              <Podium row={top3[2]} place={3} height="h-20" isMe={top3[2].id === me.id} />
            </div>
          )}

          <div className="mt-6 rounded-2xl border border-border bg-card overflow-hidden">
            {sorted.length === 0 ? (
              <div className="p-8 text-center text-sm text-muted-foreground">
                {scope === "amigos"
                  ? "Adicione amigos para ver o ranking aqui."
                  : "Ninguém pontuou aqui ainda. Responda questões para abrir o ranking!"}
              </div>
            ) : rest.length === 0 ? (
              <div className="p-6 text-center text-xs text-muted-foreground">Pódio completo acima.</div>
            ) : (
              rest.map((p, i) => (
                <div key={p.id}
                  className={`flex items-center gap-3 p-3 ${i !== rest.length - 1 ? "border-b border-border" : ""} ${p.id === me.id ? "bg-primary/10" : ""}`}>
                  <div className="w-7 text-center font-display font-semibold text-muted-foreground text-sm">{i + 4}</div>
                  <div className={`size-9 rounded-full flex items-center justify-center font-display font-bold text-xs ${
                    p.id === me.id ? "bg-gradient-primary text-primary-foreground"
                    : friendIds.includes(p.id) ? "bg-secondary/20 text-secondary" : "bg-muted text-foreground"
                  }`}>
                    {initials(p.display_name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate flex items-center gap-1.5">
                      {p.display_name}
                      {friendIds.includes(p.id) && p.id !== me.id && (
                        <span className="text-[9px] uppercase tracking-wider text-secondary">amigo</span>
                      )}
                    </p>
                    <p className="text-[11px] text-muted-foreground truncate">{[p.city, p.state, p.country].filter(Boolean).join(" · ")}</p>
                  </div>
                  <div className="font-display font-semibold text-sm">{p.total_points.toLocaleString("pt-BR")}</div>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}

function AddFriend({ me, onAdded }: { me: Profile; onAdded: () => void }) {
  const [term, setTerm] = useState("");
  const [results, setResults] = useState<Row[]>([]);
  const [busy, setBusy] = useState(false);

  async function search() {
    setBusy(true);
    try {
      const r = await searchUsersByName(term, me.id);
      setResults(r as Row[]);
    } finally { setBusy(false); }
  }

  async function add(id: string) {
    await addFriend(me.id, id);
    onAdded();
  }

  return (
    <div className="mt-3 rounded-2xl border border-border bg-card p-3">
      <div className="flex gap-2">
        <div className="flex-1 flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
          <Search size={14} className="text-muted-foreground" />
          <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Buscar por nome"
            className="flex-1 bg-transparent outline-none text-sm" />
        </div>
        <button onClick={search} disabled={busy || term.length < 2}
          className="rounded-xl bg-gradient-primary text-primary-foreground px-4 text-sm font-medium disabled:opacity-50">
          Buscar
        </button>
      </div>
      <div className="mt-3 grid gap-2">
        {results.map((r) => (
          <div key={r.id} className="flex items-center gap-2 p-2 rounded-xl border border-border">
            <div className="size-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold">{initials(r.display_name)}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{r.display_name}</p>
              <p className="text-[10px] text-muted-foreground truncate">{[r.city, r.state].filter(Boolean).join(", ")}</p>
            </div>
            <button onClick={() => add(r.id)} className="text-xs font-medium text-primary px-2 py-1">+ Adicionar</button>
          </div>
        ))}
        {!busy && term.length >= 2 && results.length === 0 && (
          <p className="text-xs text-muted-foreground text-center py-2">Nenhum estudante encontrado.</p>
        )}
      </div>
    </div>
  );
}

function Podium({ row, place, height, isMe, highlight }: { row: Row; place: 1 | 2 | 3; height: string; isMe: boolean; highlight?: boolean }) {
  const colorByPlace = {
    1: "from-[oklch(0.88_0.17_85)] to-[oklch(0.7_0.18_50)]",
    2: "from-[oklch(0.85_0.02_270)] to-[oklch(0.6_0.02_270)]",
    3: "from-[oklch(0.7_0.13_50)] to-[oklch(0.5_0.13_40)]",
  } as const;
  return (
    <div className="flex flex-col items-center">
      {place === 1 && <Crown size={20} className="text-accent mb-1" />}
      <div className={`size-14 rounded-full bg-gradient-to-br ${colorByPlace[place]} flex items-center justify-center font-display font-bold text-base shadow-card ${highlight ? "ring-2 ring-accent ring-offset-2 ring-offset-background" : ""}`}>
        {initials(row.display_name)}
      </div>
      <p className={`font-display text-xs font-semibold mt-2 truncate max-w-full ${isMe ? "text-primary" : ""}`}>
        {row.display_name.split(" ")[0]}
      </p>
      <p className="text-[10px] text-muted-foreground">{row.total_points.toLocaleString("pt-BR")}</p>
      <div className={`mt-2 w-full ${height} rounded-t-xl bg-gradient-to-b ${colorByPlace[place]} opacity-90 flex items-start justify-center pt-2`}>
        <Medal size={14} className="text-white/80" />
      </div>
    </div>
  );
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "?") + (parts[1]?.[0] ?? "")).toUpperCase();
}
