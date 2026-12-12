import { cookies } from "next/headers";
import { nextServer } from "./api";
import type { Note, FetchNotehubResponse } from "@/types/note";
import type { User } from "@/types/user";
//
export async function fetchNotes(
  query: string,
  page: number,
  tag?: string,
): Promise<FetchNotehubResponse> {
  const cookieStore = await cookies();

  const { data } = await nextServer.get<FetchNotehubResponse>("/notes", {
    params: {
      search: query || undefined,
      tag: tag || undefined,
      page,
      perPage: 12,
    },
    headers: {
      Cookie: cookieStore.toString(),
    },
  });

  return data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const cookieStore = await cookies();

  const { data } = await nextServer.get<Note>(`/notes/${id}`, {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });

  return data;
}
//
export async function checkSession() {
  const cookieStore = await cookies();
  const res = await nextServer.get("/auth/session", {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return res;
}
//
export async function getMe(): Promise<User> {
  const cookieStore = await cookies();
  const { data } = await nextServer.get<User>("/users/me", {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return data;
}
