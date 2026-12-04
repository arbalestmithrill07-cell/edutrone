/**
 * Deterministic demo data for the Phase 1 prototype.
 * Phase 2 replaces these with Supabase queries of the same shape.
 */

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(42);
const pick = <T,>(arr: readonly T[]) => arr[Math.floor(rand() * arr.length)];
const between = (min: number, max: number) => Math.round(min + rand() * (max - min));

const FIRST = ["Ava", "Liam", "Mia", "Noah", "Zara", "Ethan", "Sofia", "Lucas", "Amara", "Kai", "Isla", "Mateo", "Priya", "Leo", "Hana", "Omar", "Chloe", "Diego", "Nia", "Ryan", "Aiko", "Elijah", "Maya", "Jonah", "Lina", "Arjun", "Grace", "Felix", "Yara", "Samuel"] as const;
const LAST = ["Santos", "Nguyen", "Okafor", "Patel", "Kim", "Garcia", "Reyes", "Chen", "Silva", "Haddad", "Cruz", "Bennett", "Tanaka", "Mensah", "Rossi", "Ali", "Dubois", "Moreno", "Hughes", "Park"] as const;

export const TODAY = new Date("2026-12-04T09:00:00");

export type Role = "admin" | "teacher" | "counselor" | "student" | "guardian";

export const teachers = [
  { id: "t1", name: "Ms. Elena Brooks", subject: "Mathematics" },
  { id: "t2", name: "Mr. David Osei", subject: "Science" },
  { id: "t3", name: "Ms. Rina Takahashi", subject: "English" },
  { id: "t4", name: "Mr. Carlos Mendes", subject: "History" },
  { id: "t5", name: "Ms. Fatima Noor", subject: "Computer Science" },
  { id: "t6", name: "Mr. Tom Whitaker", subject: "Art & Design" },
];

export const rooms = ["A101", "A102", "B201", "B202", "Lab 1", "Lab 2", "Studio"];

export type ClassItem = {
  id: string;
  name: string;
  subject: string;
  teacherId: string;
  room: string;
  day: number; // 0 = Mon
  start: string;
  end: string;
  students: number;
  color: number;
};

const SLOTS = [
  ["08:00", "09:00"],
  ["09:15", "10:15"],
  ["10:30", "11:30"],
  ["12:30", "13:30"],
  ["13:45", "14:45"],
] as const;

export const classes: ClassItem[] = [
  "Algebra I",
  "Geometry",
  "Biology",
  "Chemistry",
  "English Literature",
  "Creative Writing",
  "World History",
  "Civics",
  "Intro to Python",
  "Web Design",
  "Drawing Studio",
  "Statistics",
].map((name, i) => {
  const teacher = teachers[Math.floor(i / 2) % teachers.length];
  return {
    id: `c${i + 1}`,
    name,
    subject: teacher.subject,
    teacherId: teacher.id,
    room: rooms[i % rooms.length],
    day: i % 5,
    start: SLOTS[Math.floor(i / 5) % SLOTS.length][0],
    end: SLOTS[Math.floor(i / 5) % SLOTS.length][1],
    students: between(14, 28),
    color: i % 4,
  };
});
// add repeated weekly sessions so the timetable looks full
export const timetable: ClassItem[] = classes.flatMap((c, i) => [
  c,
  { ...c, id: `${c.id}-b`, day: (c.day + 2) % 5, start: SLOTS[(i + 2) % 5][0], end: SLOTS[(i + 2) % 5][1] },
]);

export type Student = {
  id: string;
  name: string;
  gradeLevel: number;
  guardian: string;
  email: string;
  attendance: number;
  avgGrade: number;
  completion: number;
  engagement: number;
  riskScore: number;
  riskReasons: string[];
  classIds: string[];
  balance: number;
  enrolledAt: string;
};

export const students: Student[] = Array.from({ length: 120 }, (_, i) => {
  const first = FIRST[i % FIRST.length];
  const last = LAST[(i * 7) % LAST.length];
  const struggling = rand() < 0.12;
  const attendance = struggling ? between(62, 82) : between(85, 100);
  const avgGrade = struggling ? between(48, 70) : between(70, 98);
  const completion = struggling ? between(40, 72) : between(78, 100);
  const engagement = struggling ? between(20, 55) : between(55, 98);
  const risk = Math.round(
    Math.max(0, Math.min(100, (100 - attendance) * 1.4 + (85 - avgGrade) * 0.9 + (100 - completion) * 0.6 + (70 - engagement) * 0.4)),
  );
  const reasons: string[] = [];
  if (attendance < 85) reasons.push(`Attendance ${attendance}%`);
  if (avgGrade < 70) reasons.push(`Avg grade ${avgGrade}%`);
  if (completion < 75) reasons.push(`${100 - completion}% assignments missing`);
  if (engagement < 50) reasons.push("Low portal engagement");
  const classIds = Array.from(new Set(Array.from({ length: 4 }, () => pick(classes).id)));
  const daysAgo = between(1, 400);
  return {
    id: `s${i + 1}`,
    name: `${first} ${last}`,
    gradeLevel: between(6, 12),
    guardian: `${pick(["Maria", "James", "Aisha", "Wei", "Grace", "Robert", "Fatou", "Hiro"])} ${last}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@students.demo`,
    attendance,
    avgGrade,
    completion,
    engagement,
    riskScore: risk,
    riskReasons: reasons,
    classIds,
    balance: rand() < 0.2 ? between(1, 6) * 150 : 0,
    enrolledAt: new Date(TODAY.getTime() - daysAgo * 86400000).toISOString(),
  };
});

export const atRiskStudents = students.filter((s) => s.riskScore >= 35).sort((a, b) => b.riskScore - a.riskScore);

export type AppStage = "Inquiry" | "Applied" | "Documents" | "Interview" | "Accepted" | "Enrolled";
export const appStages: AppStage[] = ["Inquiry", "Applied", "Documents", "Interview", "Accepted", "Enrolled"];

export type Application = {
  id: string;
  name: string;
  program: string;
  stage: AppStage;
  submitted: string;
  docs: { label: string; done: boolean }[];
  source: string;
  tuition: number;
};

export const programs = ["Middle School (6–8)", "High School (9–12)", "STEM Academy", "After-school Tutoring", "Summer Coding Camp"];

export const applications: Application[] = Array.from({ length: 34 }, (_, i) => {
  const stage = appStages[Math.min(5, Math.floor(rand() * 6.4))];
  const idx = appStages.indexOf(stage);
  return {
    id: `a${i + 1}`,
    name: `${pick(FIRST)} ${pick(LAST)}`,
    program: pick(programs),
    stage,
    submitted: new Date(TODAY.getTime() - between(0, 60) * 86400000).toISOString(),
    docs: [
      { label: "Application form", done: idx >= 1 },
      { label: "Birth certificate", done: idx >= 2 || rand() < 0.3 },
      { label: "Previous report card", done: idx >= 3 || rand() < 0.3 },
      { label: "Guardian consent (COPPA)", done: idx >= 3 },
      { label: "Immunization record", done: idx >= 4 },
    ],
    source: pick(["Website", "Enrollment chatbot", "Referral", "Open day", "Social"]),
    tuition: pick([4800, 6200, 7500, 1200, 900]),
  };
});

export const funnel = appStages.map((stage, i) => ({
  stage,
  count: [148, 96, 71, 52, 41, 36][i],
}));

export const revenueByMonth = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month, i) => ({
  month,
  billed: [182000, 214000, 236000, 228000, 241000, 248000][i],
  collected: [171000, 198000, 225000, 219000, 226000, 201000][i],
}));

export const enrollmentTrend = Array.from({ length: 12 }, (_, i) => ({
  week: `W${i + 1}`,
  enrollments: between(4, 14) + Math.floor(i / 2),
}));

/** 90 days of daily attendance rate (school days only). */
export const attendanceDaily = Array.from({ length: 91 }, (_, i) => {
  const d = new Date(TODAY.getTime() - (90 - i) * 86400000);
  const dow = d.getDay();
  const weekend = dow === 0 || dow === 6;
  return {
    date: d.toISOString().slice(0, 10),
    dow,
    rate: weekend ? null : between(86, 99),
  };
});

export type Assignment = {
  id: string;
  title: string;
  classId: string;
  due: string;
  points: number;
  submitted: number;
  total: number;
  avg: number;
  rubric: string[];
};

export const assignments: Assignment[] = [
  ["Linear equations worksheet", "c1"],
  ["Triangle proofs", "c2"],
  ["Cell structure lab report", "c3"],
  ["Periodic table quiz", "c4"],
  ["Essay: The Giver", "c5"],
  ["Short story draft", "c6"],
  ["Industrial Revolution timeline", "c7"],
  ["Mock election reflection", "c8"],
  ["Python loops exercises", "c9"],
  ["Personal portfolio page", "c10"],
  ["Still life sketch", "c11"],
  ["Survey data analysis", "c12"],
].map(([title, classId], i) => {
  const cls = classes.find((c) => c.id === classId)!;
  return {
    id: `as${i + 1}`,
    title,
    classId,
    due: new Date(TODAY.getTime() + between(-14, 10) * 86400000).toISOString(),
    points: pick([20, 50, 100]),
    submitted: between(Math.floor(cls.students * 0.6), cls.students),
    total: cls.students,
    avg: between(68, 92),
    rubric: ["Understanding", "Accuracy", "Presentation", "Effort"],
  };
});

export const gradeDistribution = [
  { band: "A", count: 34 },
  { band: "B", count: 41 },
  { band: "C", count: 27 },
  { band: "D", count: 12 },
  { band: "F", count: 6 },
];

export const gradeTrend = ["Sep", "Oct", "Nov", "Dec"].map((m, i) => ({
  month: m,
  average: [78, 80, 79, 82][i],
  target: 80,
}));

export type Announcement = { id: string; title: string; body: string; audience: string; date: string; channel: string[]; author: string };
export const announcements: Announcement[] = [
  { id: "an1", title: "Winter concert — Dec 18", body: "Join us in the main hall at 6pm for performances from every grade.", audience: "All families", date: "2026-12-02", channel: ["Email", "Portal"], author: "Admin office" },
  { id: "an2", title: "Report cards publish Dec 12", body: "Term 1 report cards will be available in the parent portal.", audience: "Guardians", date: "2026-11-29", channel: ["Email", "SMS", "Portal"], author: "Admin office" },
  { id: "an3", title: "Science fair sign-ups open", body: "Grades 6–9 can register projects until Jan 10.", audience: "Students 6–9", date: "2026-11-25", channel: ["Portal"], author: "Mr. David Osei" },
  { id: "an4", title: "Snow day procedure reminder", body: "Closures are announced by SMS before 6:30am.", audience: "All families", date: "2026-11-20", channel: ["SMS", "Email"], author: "Admin office" },
];

export type Message = { id: string; from: string; student: string; preview: string; time: string; unread: boolean };
export const messages: Message[] = [
  { id: "m1", from: "Maria Santos", student: "Ava Santos", preview: "Thank you for the update on Ava's essay! Could we schedule…", time: "9:12 AM", unread: true },
  { id: "m2", from: "Wei Chen", student: "Kai Chen", preview: "Kai will be absent Friday for a dental appointment.", time: "8:47 AM", unread: true },
  { id: "m3", from: "Aisha Okafor", student: "Zara Okafor", preview: "Is there extra help available for Algebra this week?", time: "Yesterday", unread: false },
  { id: "m4", from: "Robert Patel", student: "Priya Patel", preview: "Payment for December tuition has been sent.", time: "Yesterday", unread: false },
  { id: "m5", from: "Grace Kim", student: "Leo Kim", preview: "Leo really enjoyed the Python unit — any resources for…", time: "Mon", unread: false },
];

export type Invoice = { id: string; student: string; amount: number; due: string; status: "Paid" | "Due" | "Overdue" };
export const invoices: Invoice[] = students.slice(0, 18).map((s, i) => ({
  id: `INV-${2026120 + i}`,
  student: s.name,
  amount: pick([650, 800, 1250, 620]),
  due: new Date(TODAY.getTime() + between(-20, 20) * 86400000).toISOString(),
  status: i % 5 === 0 ? "Overdue" : i % 3 === 0 ? "Due" : "Paid",
}));

export type Automation = {
  id: string;
  name: string;
  trigger: string;
  conditions: string[];
  actions: string[];
  enabled: boolean;
  runs: number;
  lastRun: string;
  template?: boolean;
};
export const automations: Automation[] = [
  { id: "au1", name: "Absence alert to guardian", trigger: "Student marked absent", conditions: ["Absence is unexcused"], actions: ["Send SMS to guardian", "Log to student timeline"], enabled: true, runs: 214, lastRun: "Today 9:04 AM", template: true },
  { id: "au2", name: "At-risk intervention", trigger: "Risk score rises above 60", conditions: ["Student is active"], actions: ["Create task for counselor", "Run AI step: draft guardian note", "Notify homeroom teacher"], enabled: true, runs: 18, lastRun: "Yesterday", template: true },
  { id: "au3", name: "New application follow-up", trigger: "Application submitted", conditions: [], actions: ["Send welcome email", "Create checklist", "Book tour invite"], enabled: true, runs: 96, lastRun: "Today 8:30 AM", template: true },
  { id: "au4", name: "Tuition overdue reminder", trigger: "Invoice 3 days overdue", conditions: ["Balance > $0"], actions: ["Send email with payment link", "Send SMS after 7 days"], enabled: true, runs: 42, lastRun: "Dec 2", template: true },
  { id: "au5", name: "Weekly parent update", trigger: "Every Friday 3:00 PM", conditions: ["Guardian opted in"], actions: ["Run AI step: weekly summary", "Queue for teacher review", "Send email"], enabled: false, runs: 11, lastRun: "Nov 28", template: true },
  { id: "au6", name: "Missing assignment nudge", trigger: "Assignment past due", conditions: ["No submission"], actions: ["Send portal notification to student"], enabled: true, runs: 327, lastRun: "Today 7:00 AM" },
];

export const automationRuns = [
  { id: "r1", automation: "Absence alert to guardian", status: "success", time: "Today 9:04 AM", detail: "SMS delivered to +1 •••• 2231" },
  { id: "r2", automation: "New application follow-up", status: "success", time: "Today 8:30 AM", detail: "Welcome email sent to applicant" },
  { id: "r3", automation: "Missing assignment nudge", status: "success", time: "Today 7:00 AM", detail: "23 notifications queued" },
  { id: "r4", automation: "Absence alert to guardian", status: "failed", time: "Today 6:58 AM", detail: "Twilio: invalid phone number — retried 3×" },
  { id: "r5", automation: "At-risk intervention", status: "success", time: "Yesterday", detail: "Task created for Ms. Patel (Counselor)" },
  { id: "r6", automation: "Tuition overdue reminder", status: "retrying", time: "Dec 2", detail: "Resend rate-limited — next retry in 5 min" },
] as const;

export function kpis() {
  const active = students.length;
  const attendance = Math.round(students.reduce((a, s) => a + s.attendance, 0) / active * 10) / 10;
  const completion = Math.round(students.reduce((a, s) => a + s.completion, 0) / active);
  const avgGrade = Math.round(students.reduce((a, s) => a + s.avgGrade, 0) / active * 10) / 10;
  return [
    { key: "enrollments", label: "New enrollments", value: "36", delta: "+12%", positive: true, hint: "last 30 days" },
    { key: "active", label: "Active students", value: String(active), delta: "+4", positive: true, hint: "vs last month" },
    { key: "attendance", label: "Attendance", value: `${attendance}%`, delta: "+0.8 pts", positive: true, hint: "30-day avg" },
    { key: "completion", label: "Assignment completion", value: `${completion}%`, delta: "-1.2 pts", positive: false, hint: "this term" },
    { key: "grade", label: "Avg grade", value: `${avgGrade}%`, delta: "+2.1 pts", positive: true, hint: "this term" },
    { key: "risk", label: "At-risk students", value: String(atRiskStudents.length), delta: "-3", positive: true, hint: "vs last week" },
  ];
}

export const classById = (id: string) => classes.find((c) => c.id.split("-")[0] === id.split("-")[0]);
export const teacherById = (id: string) => teachers.find((t) => t.id === id);
