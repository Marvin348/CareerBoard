import type { JobNote } from "@/store/notes/useNotesStore";

export type JobWithNotes = {
  slug: string;
  company_name: string;
  location: string;
  title: string;
  notes: JobNote[];
};
