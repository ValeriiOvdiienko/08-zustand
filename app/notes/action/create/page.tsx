import css from "./CreateNote.module.css";
import NoteForm from "@/components/NoteForm/NoteForm";
import type { Metadata } from "next";
//
export const metadata: Metadata = {
  title: "Create note",
  description:
    "This is a NoteHub page where you can create your first or a new note.",
  openGraph: {
    title: "Create note",
    description:
      "This is a NoteHub page where you can create your first or a new note.",
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1200,
        height: 630,
        alt: "NoteHub app picture",
      },
    ],
    url: "https://notehub.com/notes/action/create",
  },
};
//
export default function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}
