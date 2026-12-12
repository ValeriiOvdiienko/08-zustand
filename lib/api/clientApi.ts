import { nextServer } from "./api";
import type { Note, NoteFormValues, FetchNotehubResponse } from "@/types/note";
import type { User, RegisterRequest, AuthRequest } from "@/types/user";
//
export async function fetchNotes(
  query: string,
  page: number,
  tag?: string,
): Promise<FetchNotehubResponse> {
  const { data } = await nextServer.get<FetchNotehubResponse>("/notes", {
    params: {
      search: query || undefined,
      tag: tag || undefined,
      page,
      perPage: 12,
    },
  });
  return data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const { data } = await nextServer.get<Note>(`/notes/${id}`);
  return data;
}

export async function createNote(value: NoteFormValues): Promise<Note> {
  const { data } = await nextServer.post<Note>("/notes", value);
  return data;
}

export async function deleteNote(id: string): Promise<Note> {
  const { data } = await nextServer.delete<Note>(`/notes/${id}`);
  return data;
}
//
export async function register(payload: RegisterRequest): Promise<User> {
  const { data } = await nextServer.post<User>("/auth/register", payload);
  return data;
}
//
export async function login(payload: AuthRequest): Promise<User> {
  const { data } = await nextServer.post<User>("/auth/login", payload);
  return data;
}
//
export interface CheckSessionResponse {
  success: boolean;
}

export async function checkSession(): Promise<CheckSessionResponse> {
  const { data } = await nextServer.get<CheckSessionResponse>("/auth/session");
  return data;
}
//
export async function getMe(): Promise<User> {
  const { data } = await nextServer.get<User>("/users/me");
  return data;
}
//
export async function logout(): Promise<void> {
  await nextServer.post("/auth/logout");
}
//
export interface UpdateUserRequest {
  username: string;
}

export async function updateMe(payload: UpdateUserRequest): Promise<User> {
  const { data } = await nextServer.patch<User>("/users/me", payload);
  return data;
}
