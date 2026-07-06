import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { BottomNav, type Tab } from "@/components/study/BottomNav";
import { Auth } from "@/components/study/Auth";
import { ProfileSetup } from "@/components/study/ProfileSetup";
import { Dashboard } from "@/components/study/Dashboard";
import { Quiz } from "@/components/study/Quiz";
import { Ranking } from "@/components/study/Ranking";
import { Schedule } from "@/components/study/Schedule";
import { fetchMyProfile, updateMyProfile, type Profile } from "@/lib/study-api";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "FocusXP — Estude, pontue e suba no ranking" },
      { name: "description", content: "App de estudos com questões, cronograma personalizado pela sua rotina escolar e ranking local, regional, nacional, mundial e entre amigos para ENEM, concursos e vestibulares." },
      { property: "og:title", content: "FocusXP — Estude, pontue e suba no ranking" },
      { property: "og:description", content: "Responda questões, ganhe XP e compita com amigos e estudantes do mundo todo." },
    ],
  }),
  component: App,
});

function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [sessionReady, setSessionReady] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [tab, setTab] = useState<Tab>("home");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setSessionReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_evt, s) => {
      setSession(s);
      if (!s) setProfile(null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session?.user) return;
    setProfileLoading(true);
    fetchMyProfile(session.user.id)
      .then(setProfile)
      .finally(() => setProfileLoading(false));
  }, [session?.user?.id]);

  if (!sessionReady) return <Splash />;
  if (!session) return <Auth />;
  if (profileLoading || !profile) return <Splash />;

  const needsSetup = !profile.focus || !profile.school_status;
  if (needsSetup || editing) {
    return (
      <ProfileSetup
        initial={profile}
        onSave={async (patch) => {
          const updated = await updateMyProfile(profile.id, patch);
          setProfile(updated);
          setEditing(false);
        }}
      />
    );
  }

  async function signOut() {
    await supabase.auth.signOut();
  }

  return (
    <div className="min-h-screen bg-background">
      {tab === "home" && (
        <Dashboard
          profile={profile}
          rank={null}
          onEditProfile={() => setEditing(true)}
          onSignOut={signOut}
          setTab={setTab}
        />
      )}
      {tab === "quiz" && <Quiz focus={profile.focus!} onProfileUpdate={setProfile} />}
      {tab === "ranking" && <Ranking me={profile} />}
      {tab === "schedule" && <Schedule profile={profile} />}
      <BottomNav tab={tab} setTab={setTab} />
    </div>
  );
}

function Splash() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center text-muted-foreground">
      <Loader2 className="animate-spin" />
    </div>
  );
}
