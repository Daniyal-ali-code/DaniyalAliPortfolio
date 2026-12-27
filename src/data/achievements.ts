export type Achievement = { title: string; detail: string; kind: "Academic" | "Team" | "Event" };

export const achievements: Achievement[] = [
  { kind: "Academic", title: "Dean's Honour Roll", detail: "Recognized on the Dean's Honour Roll in Computer Science at Salim Habib University for three consecutive semesters." },
  { kind: "Team", title: "Third Place — Hardware Project Competition", detail: "Secured third position in the hardware project competition at an All-Sindh IEEE technical symposium hosted at BBSUTSD, Khairpur." },
];
