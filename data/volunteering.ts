export interface VolunteeringExperience {
  id: string;
  role: string;
  organization: string;
  university: string;
  period: string;
  heading: string;
  description: string[];
  projects?: string[];
}

export const volunteeringExperiences: VolunteeringExperience[] = [
  {
    id: "treasurer-ieee-wie-kdu",
    role: "Treasurer",
    organization: "IEEE Women in Engineering – KDU",
    university: "General Sir John Kotelawala Defence University",
    period: "February 2026 – Present",
    heading: "Leadership & Financial Management",
    description: [
      "Serving as the Treasurer of IEEE WIE KDU for the 2026–2027 term, overseeing financial planning, budgeting, expense management, record keeping, and financial reporting to ensure effective financial coordination for student initiatives and activities.",
    ],
    projects: [
      "IEEE Annual General Meeting 2026",
      "LUMORA’26 – Annual Gathering of IEEE WIE KDU",
      "RICERCA 3.0 – Research Awareness Session Series",
      "ASCENDIA 2026 – IEEE Women in Engineering Day Celebration",
      "Tech Pulse 2026 – Session III",
      "CYPHER 4.0 – National-Level Inter-University CTF Competition",
    ],
  },
];
