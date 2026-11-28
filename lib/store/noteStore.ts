import { create } from "zustand";
import { persist } from "zustand/middleware";
import { NoteFormValues } from "@/types/note";

interface DraftStore {
  draft: NoteFormValues;
  setDraft: (note: Partial<NoteFormValues>) => void;
  clearDraft: () => void;
}

const initialDraft = {
  title: "",
  content: "",
  tag: "Todo",
};

export const useDraftStore = create<DraftStore>()(
  persist(
    (set) => ({
      draft: { ...initialDraft },
      setDraft: (note) =>
        set((state) => ({
          draft: { ...state.draft, ...note },
        })),
      clearDraft: () => set({ draft: { ...initialDraft } }),
    }),
    { name: "note-draft", partialize: (state) => ({ draft: state.draft }) },
  ),
);
