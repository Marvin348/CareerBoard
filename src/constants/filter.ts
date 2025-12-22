export const FILTER_PUBLISHED = [
  {
    label: "letzte 24 Stunden",
    value: "24h",
  },
  {
    label: "letzte Woche",
    value: "7d",
  },
  {
    label: "letzten Monat",
    value: "30d",
  },
] as const;

export const FILTER_REMOTE = [
  {
    label: "Im Home-Office",
    value: true,
  },
  {
    label: "Vor Ort",
    value: false,
  },
] as const;

export const FILTER_WORK_TYPE = [
  {
    label: "Teilzeit",
    value: "Teilzeit",
  },
  {
    label: "Vollzeit",
    value: "Vollzeit",
  },
  {
    label: "Aushilfe",
    value: "Aushilfe",
  },
  {
    label: "Studierende",
    value: "Studierende",
  },
  {
    label: "Selbstständig",
    value: "Selbstständig",
  },
] as const;

export const FILTER_CAREER_LEVEL = [
  {
    label: "Student / Praktikant",
    value: "Praktikant",
  },
  {
    label: "Berufseinsteiger",
    value: "Berufseinsteiger",
  },
  {
    label: "Mit Berufserfahrung",
    value: "Mit Berufserfahrung",
  },
  {
    label: "Geschäftsführung",
    value: "Geschäftsführung",
  },
  {
    label: "Manager",
    value: "Manager",
  },
] as const;
