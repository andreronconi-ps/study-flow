import { supabase } from "@/integrations/supabase/client";
import type { FocusId } from "./study-data";

export type Profile = {
  id: string;
  display_name: string;
  focus: FocusId | null;
  city: string | null;
  state: string | null;
  country: string | null;
  school_status: "studying" | "finished" | null;
  school_start: string | null;
  school_end: string | null;
  school_days: number[] | null;
  commitments: string | null;
  total_points: number;
  questions_answered: number;
  correct_answers: number;
  current_streak: number;
  last_activity_date: string | null;
};

export async function fetchMyProfile(userId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();
  if (error) throw error;
  return data as Profile | null;
}

export async function updateMyProfile(userId: string, patch: Partial<Profile>) {
  const { data, error } = await supabase
    .from("profiles")
    .update(patch)
    .eq("id", userId)
    .select()
    .single();
  if (error) throw error;
  return data as Profile;
}

export async function recordAnswer(args: {
  questionId: string;
  focus: FocusId;
  correct: boolean;
  points: number;
}) {
  const { data, error } = await supabase.rpc("record_answer", {
    _question_id: args.questionId,
    _focus: args.focus,
    _correct: args.correct,
    _points: args.points,
  });
  if (error) throw error;
  return data as Profile;
}

export type Scope = "local" | "regional" | "nacional" | "mundial" | "amigos";

export async function fetchRanking(opts: {
  focus: FocusId;
  scope: Scope;
  me: Profile;
  friendIds: string[];
}) {
  const { data, error } = await (supabase.rpc as any)("get_ranking", {
    _focus: opts.focus,
    _scope: opts.scope,
    _friend_ids: opts.friendIds,
  });
  if (error) throw error;
  return (data ?? []) as Array<{
    id: string;
    display_name: string;
    city: string | null;
    state: string | null;
    country: string | null;
    total_points: number;
    focus: FocusId;
  }>;
}

export async function fetchFriends(_userId: string) {
  const { data, error } = await (supabase.rpc as any)("get_friends");
  if (error) throw error;
  return (data ?? []) as Array<{
    id: string;
    display_name: string;
    city: string | null;
    state: string | null;
    country: string | null;
    total_points: number;
    focus: FocusId | null;
  }>;
}

export async function searchUsersByName(name: string, _excludeId: string) {
  const term = name.trim();
  if (term.length < 2) return [];
  const { data, error } = await (supabase.rpc as any)("search_users", { _name: term });
  if (error) throw error;
  return (data ?? []) as Array<{
    id: string;
    display_name: string;
    city: string | null;
    state: string | null;
    country: string | null;
    total_points: number;
  }>;
}

export async function addFriend(myId: string, otherId: string) {
  // enforce user_id < friend_id (DB check)
  const [a, b] = myId < otherId ? [myId, otherId] : [otherId, myId];
  const { error } = await supabase
    .from("friendships")
    .insert({ user_id: a, friend_id: b });
  if (error && !error.message.includes("duplicate")) throw error;
}

export async function removeFriend(myId: string, otherId: string) {
  const [a, b] = myId < otherId ? [myId, otherId] : [otherId, myId];
  const { error } = await supabase
    .from("friendships")
    .delete()
    .eq("user_id", a)
    .eq("friend_id", b);
  if (error) throw error;
}

