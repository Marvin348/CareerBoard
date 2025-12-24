import { Briefcase, Bookmark, PencilLine } from "lucide-react";

export type SummaryCardConfig = {
  key: "bookmark" | "applied" | "jobNotes";
  label: string;
  meta: string;
  icon: React.ElementType;
};

export const SUMMARY_CARD: SummaryCardConfig[] = [
  {
    key: "bookmark",
    label: "Gespeichert",
    meta: "insgesamt",
    icon: Bookmark,
  },
  {
    key: "applied",
    label: "Beworben",
    meta: "davon diese Woche",
    icon: Briefcase,
  },
  {
    key: "jobNotes",
    label: "Notizen",
    meta: "letzte Änderung vor",
    icon: PencilLine,
  },
];
