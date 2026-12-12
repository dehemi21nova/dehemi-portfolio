export interface EducationEntry {
  id: string;
  qualification: string;
  institution: string;
  period?: string;
  description: string;
}

export const educationEntries: EducationEntry[] = [
  {
    id: "bsc-information-technology",
    qualification: "BSc (Hons) in Information Technology",
    institution: "General Sir John Kotelawala Defence University",
    period: "2024 – Present",
    description:
      "Currently reading for a Bachelor's Degree in Information Technology.",
  },
  {
    id: "diploma-psychology",
    qualification: "Diploma in Psychology",
    institution: "IMBS Green Campus",
    period: "2026 – Present",
    description:
      "Currently pursuing a diploma focusing on applied psychology and human behavior.",
  },
  {
    id: "diploma-english",
    qualification: "Diploma in English",
    institution: "Britishway English Academy",
    period: "2023",
    description: "Completed a Diploma in English.",
  },
  {
    id: "secondary-education-al",
    qualification: "Secondary Education (A/L) – Non-stream",
    institution: "Central College Kuliyapitiya",
    period: "2013 – 2021",
    description:
      "G.C.E. Advanced Level results: 1C, 1S, 1B. Subjects: Mathematics, Physics and ICT.",
  },
  {
    id: "secondary-education-ol",
    qualification: "Secondary Education (O/L)",
    institution: "Central College Kuliyapitiya",
    description:
      "G.C.E. Ordinary Level results: 5A passes, 3B passes and 1C pass.",
  },
  {
    id: "primary-education",
    qualification: "Primary Education",
    institution: "Kuli / Hettipola Model Primary School",
    description: "Passed the Grade 5 Scholarship Examination.",
  },
];
