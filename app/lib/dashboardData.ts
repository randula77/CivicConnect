// Sample data. Replace with the signed-in user's data once the backend exists.

export type Stat = { label: string; value: string; note: string };

export type Report = {
  id: string;
  title: string;
  reported: string;
  status: "Submitted" | "Assigned" | "In progress" | "Fixed";
};

export const user = {
  firstName: "Kasun",
  lastName: "Nilupul",
  town: "Hakmana",
  district: "Matara",
};

export const stats: Stat[] = [
  { label: "My open reports", value: "3", note: "1 updated today" },
  { label: "Fixed for me", value: "7", note: "since joining" },
  { label: "Issues near me", value: "24", note: "within 5 km" },
  { label: "Projects I support", value: "2", note: "LKR 7,500 given" },
];

export const myReports: Report[] = [
  {
    id: "CC-2026-1182",
    title: "Broken streetlight – Kumbalgoda junction",
    reported: "2 days ago",
    status: "Assigned",
  },
  {
    id: "CC-2026-1104",
    title: "Blocked drain near Hakmana bus stand",
    reported: "6 days ago",
    status: "In progress",
  },
  {
    id: "CC-2026-1051",
    title: "Garbage pile – Beliatta Road",
    reported: "9 days ago",
    status: "Submitted",
  },
];
