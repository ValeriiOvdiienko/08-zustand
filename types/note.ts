export type allowedTags = "Todo" | "Work" | "Personal" | "Meeting" | "Shopping";
//
export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  tag: allowedTags;
}
//
export interface NoteFormValues {
  title: string;
  content: string;
  tag: string | allowedTags;
}
export interface FetchNotehubResponse {
  notes: Note[];
  totalPages: number;
}
