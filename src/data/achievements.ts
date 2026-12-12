export type Achievement = { title: string; detail: string; kind: "Academic" | "Team" | "Event" };

export const achievements: Achievement[] = [
  { kind: "Academic", title: "Dean's Honour Roll", detail: "Recognized on the Dean's Honour Roll in Computer Science at Salim Habib University for three consecutive semesters." },
  { kind: "Team", title: "3rd Place, IEEE InnovateX 2026 (Hardware)", detail: "Represented SHU with Ayesha Zafar at IEEE InnovateX, hosted at BBSUTECH University, Khairpur Mirs. Secured third position overall across Sindh." },
  { kind: "Event", title: "ICCA'25", detail: "Attended the International Conference on Computing & Artificial Intelligence, hosted by Salim Habib University in May 2025." },
  { kind: "Event", title: "CSCube × PonderAlliance", detail: "Participated in the event organized by the ACM SHU Student Chapter." },
];
