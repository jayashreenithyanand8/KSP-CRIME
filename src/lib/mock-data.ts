export type Priority = "low" | "medium" | "high" | "critical";
export type CaseStatus = "open" | "investigating" | "pending" | "closed";

export interface FIR {
  id: string;
  firNo: string;
  title: string;
  district: string;
  station: string;
  crimeType: string;
  status: CaseStatus;
  priority: Priority;
  reportedAt: string;
  io: string;
  summary: string;
  suspects: string[];
  victims: string[];
  vehicles?: string[];
  phones?: string[];
}

export interface Suspect {
  id: string;
  name: string;
  aka?: string;
  age: number;
  gender: "M" | "F";
  district: string;
  status: "wanted" | "arrested" | "bail" | "cleared";
  cases: number;
  phone?: string;
  aadhaar?: string;
  photo?: string;
}

export const kpis = {
  totalFirs: 48293,
  activeInvestigations: 1284,
  highPriority: 87,
  aiAlerts: 23,
  pending: 412,
};

export const crimeTrend = [
  { month: "Jan", cases: 3820, solved: 2610 },
  { month: "Feb", cases: 3690, solved: 2540 },
  { month: "Mar", cases: 4120, solved: 2810 },
  { month: "Apr", cases: 3980, solved: 2760 },
  { month: "May", cases: 4310, solved: 2990 },
  { month: "Jun", cases: 4530, solved: 3210 },
  { month: "Jul", cases: 4210, solved: 3080 },
  { month: "Aug", cases: 4680, solved: 3390 },
  { month: "Sep", cases: 4390, solved: 3120 },
  { month: "Oct", cases: 4720, solved: 3410 },
  { month: "Nov", cases: 4510, solved: 3260 },
  { month: "Dec", cases: 4860, solved: 3520 },
];

export const crimeTypeDistribution = [
  { name: "Theft", value: 8420 },
  { name: "Cyber Fraud", value: 6210 },
  { name: "Assault", value: 4180 },
  { name: "Burglary", value: 3690 },
  { name: "Vehicle Theft", value: 2980 },
  { name: "Narcotics", value: 2140 },
  { name: "Missing Person", value: 1820 },
];

export const districtStats = [
  { district: "Bengaluru City", cases: 12480, solved: 8920 },
  { district: "Mysuru", cases: 4230, solved: 3010 },
  { district: "Mangaluru", cases: 3810, solved: 2760 },
  { district: "Hubballi-Dharwad", cases: 3520, solved: 2410 },
  { district: "Belagavi", cases: 3180, solved: 2190 },
  { district: "Kalaburagi", cases: 2740, solved: 1820 },
  { district: "Tumakuru", cases: 2510, solved: 1720 },
  { district: "Shivamogga", cases: 2180, solved: 1490 },
];

export const firs: FIR[] = [
  {
    id: "fir-1",
    firNo: "FIR/2025/BLR/00284",
    title: "Residential burglary — HSR Layout",
    district: "Bengaluru City",
    station: "HSR Layout PS",
    crimeType: "Burglary",
    status: "investigating",
    priority: "high",
    reportedAt: "2025-11-14T09:20:00Z",
    io: "Insp. R. Kavitha",
    summary:
      "Forced entry into 3rd floor apartment. Jewellery and electronics worth ₹8.4L reported missing. CCTV shows two masked persons.",
    suspects: ["sus-1", "sus-4"],
    victims: ["Manoj Kumar S."],
    vehicles: ["KA01AB1234"],
    phones: ["+91 98450 12233"],
  },
  {
    id: "fir-2",
    firNo: "FIR/2025/MYS/00119",
    title: "Cyber fraud — UPI phishing ring",
    district: "Mysuru",
    station: "Vijayanagar PS",
    crimeType: "Cyber Fraud",
    status: "investigating",
    priority: "critical",
    reportedAt: "2025-11-18T14:40:00Z",
    io: "SI. B. Ashwin",
    summary:
      "Coordinated phishing calls impersonating bank officials. 14 victims across Mysuru & Mandya. Total loss ₹42.6L.",
    suspects: ["sus-2", "sus-3"],
    victims: ["Rekha Prasad", "+13 others"],
    phones: ["+91 79754 88120", "+91 63628 91002"],
  },
  {
    id: "fir-3",
    firNo: "FIR/2025/MLR/00072",
    title: "Vehicle theft — Motorbike, Mangaluru",
    district: "Mangaluru",
    station: "Bunder PS",
    crimeType: "Vehicle Theft",
    status: "open",
    priority: "medium",
    reportedAt: "2025-11-20T22:15:00Z",
    io: "Insp. G. Prakash",
    summary:
      "Royal Enfield Classic 350 stolen from parking near Panambur beach. Registration KA19EM7788.",
    suspects: [],
    victims: ["Ajay Salian"],
    vehicles: ["KA19EM7788"],
  },
  {
    id: "fir-4",
    firNo: "FIR/2025/BLR/00301",
    title: "Narcotics seizure — Indiranagar",
    district: "Bengaluru City",
    station: "Indiranagar PS",
    crimeType: "Narcotics",
    status: "closed",
    priority: "high",
    reportedAt: "2025-11-05T02:10:00Z",
    io: "ACP M. Ravi",
    summary:
      "Raid on suspected distribution point. 340g MDMA and ₹6.2L cash recovered. Three arrested.",
    suspects: ["sus-5"],
    victims: [],
  },
  {
    id: "fir-5",
    firNo: "FIR/2025/HBL/00058",
    title: "Assault case — Hubballi market",
    district: "Hubballi-Dharwad",
    station: "Old Hubballi PS",
    crimeType: "Assault",
    status: "pending",
    priority: "medium",
    reportedAt: "2025-11-12T18:30:00Z",
    io: "SI. N. Deepa",
    summary:
      "Altercation between two groups. One critically injured. Multiple eye-witness accounts recorded.",
    suspects: ["sus-6"],
    victims: ["Shrinivas Kulkarni"],
  },
  {
    id: "fir-6",
    firNo: "FIR/2025/BLR/00299",
    title: "Missing person — Whitefield",
    district: "Bengaluru City",
    station: "Whitefield PS",
    crimeType: "Missing Person",
    status: "investigating",
    priority: "high",
    reportedAt: "2025-11-19T07:45:00Z",
    io: "Insp. S. Fathima",
    summary:
      "17-year old female missing since 18 Nov evening. Last seen near ITPL bus stop.",
    suspects: [],
    victims: ["Ananya R."],
  },
];

export const suspects: Suspect[] = [
  {
    id: "sus-1",
    name: "Ravi Shankar",
    aka: "Ravi Anna",
    age: 34,
    gender: "M",
    district: "Bengaluru City",
    status: "wanted",
    cases: 7,
    phone: "+91 98450 12233",
    aadhaar: "XXXX-XXXX-4421",
  },
  {
    id: "sus-2",
    name: "Imran Pasha",
    age: 29,
    gender: "M",
    district: "Mysuru",
    status: "arrested",
    cases: 4,
    phone: "+91 79754 88120",
  },
  {
    id: "sus-3",
    name: "Naveen G.",
    age: 26,
    gender: "M",
    district: "Mandya",
    status: "bail",
    cases: 3,
    phone: "+91 63628 91002",
  },
  {
    id: "sus-4",
    name: "Unknown Male #2",
    age: 30,
    gender: "M",
    district: "Bengaluru City",
    status: "wanted",
    cases: 1,
  },
  {
    id: "sus-5",
    name: "Deepak Reddy",
    age: 31,
    gender: "M",
    district: "Bengaluru City",
    status: "arrested",
    cases: 5,
  },
  {
    id: "sus-6",
    name: "Basavaraj K.",
    age: 40,
    gender: "M",
    district: "Hubballi-Dharwad",
    status: "cleared",
    cases: 2,
  },
];

export const recentActivities = [
  {
    id: 1,
    type: "fir",
    text: "New FIR filed at HSR Layout PS — Burglary",
    time: "12m ago",
    actor: "Insp. R. Kavitha",
  },
  {
    id: 2,
    type: "ai",
    text: "AI flagged 3 cases with matching phone pattern",
    time: "34m ago",
    actor: "Copilot",
  },
  {
    id: 3,
    type: "evidence",
    text: "CCTV footage uploaded to FIR/2025/BLR/00284",
    time: "1h ago",
    actor: "SI. B. Ashwin",
  },
  {
    id: 4,
    type: "arrest",
    text: "Suspect Deepak Reddy arrested — Narcotics case",
    time: "3h ago",
    actor: "ACP M. Ravi",
  },
  {
    id: 5,
    type: "note",
    text: "Witness statement recorded for Hubballi assault case",
    time: "5h ago",
    actor: "SI. N. Deepa",
  },
];

export const aiRecommendations = [
  {
    id: "r1",
    title: "Potential link between 3 cyber fraud FIRs",
    detail:
      "Phone number +91 79754 88120 appears in FIR/2025/MYS/00119, FIR/2025/BLR/00187 and FIR/2025/BLR/00212.",
    confidence: 0.92,
    priority: "critical" as Priority,
  },
  {
    id: "r2",
    title: "Vehicle KA01AB1234 flagged at 2 crime scenes",
    detail:
      "ANPR match near HSR Layout burglary and Koramangala theft in the same week.",
    confidence: 0.84,
    priority: "high" as Priority,
  },
  {
    id: "r3",
    title: "Repeat offender pattern detected",
    detail: "Ravi Shankar (sus-1) linked to 7 open cases across 3 districts.",
    confidence: 0.78,
    priority: "high" as Priority,
  },
];

export const notifications = [
  { id: 1, title: "New AI Alert", body: "Cyber fraud cluster detected in Mysuru", time: "2m", unread: true },
  { id: 2, title: "FIR Assigned", body: "You've been assigned FIR/2025/BLR/00284", time: "1h", unread: true },
  { id: 3, title: "Document processed", body: "OCR complete on witness_statement.pdf", time: "3h", unread: false },
  { id: 4, title: "Case update", body: "Suspect status changed to Arrested", time: "1d", unread: false },
];

export const suggestedPrompts = [
  "Show burglary cases in Mysuru in the last 30 days.",
  "Find suspects linked to phone number +91 98450 12233.",
  "Show cyber fraud cases with losses above ₹5 lakh.",
  "Display all cases involving vehicle KA01AB1234.",
  "Summarize FIR/2025/BLR/00284 with evidence and suspects.",
  "Who are the top 5 repeat offenders in Bengaluru City?",
];

// Graph data
export const graphNodes = [
  { id: "s1", label: "Ravi Shankar", type: "suspect", x: 500, y: 260 },
  { id: "s2", label: "Imran Pasha", type: "suspect", x: 220, y: 180 },
  { id: "s3", label: "Naveen G.", type: "suspect", x: 240, y: 380 },
  { id: "v1", label: "KA01AB1234", type: "vehicle", x: 720, y: 180 },
  { id: "p1", label: "+91 98450 12233", type: "phone", x: 720, y: 360 },
  { id: "p2", label: "+91 79754 88120", type: "phone", x: 60, y: 260 },
  { id: "a1", label: "HSR Layout, BLR", type: "address", x: 900, y: 260 },
  { id: "b1", label: "A/C XXXX-4421", type: "bank", x: 500, y: 60 },
  { id: "c1", label: "FIR/2025/BLR/00284", type: "crime", x: 500, y: 460 },
  { id: "c2", label: "FIR/2025/MYS/00119", type: "crime", x: 120, y: 460 },
  { id: "vic1", label: "Manoj Kumar S.", type: "victim", x: 900, y: 460 },
];

export const graphEdges = [
  { from: "s1", to: "v1", label: "owns" },
  { from: "s1", to: "p1", label: "uses" },
  { from: "s1", to: "a1", label: "resides" },
  { from: "s1", to: "b1", label: "holds" },
  { from: "s1", to: "c1", label: "accused" },
  { from: "s2", to: "p2", label: "uses" },
  { from: "s2", to: "c2", label: "accused" },
  { from: "s3", to: "c2", label: "accused" },
  { from: "s2", to: "s3", label: "known" },
  { from: "s1", to: "s2", label: "call log" },
  { from: "c1", to: "vic1", label: "victim" },
];

export const nodeColors: Record<string, string> = {
  suspect: "#ef4444",
  vehicle: "#f59e0b",
  phone: "#3b82f6",
  address: "#22c55e",
  bank: "#a855f7",
  crime: "#ec4899",
  victim: "#14b8a6",
};

// Karnataka districts approximate coordinates for map placeholder
export const districtHeat = [
  { name: "Bengaluru City", x: 62, y: 62, intensity: 1.0 },
  { name: "Mysuru", x: 42, y: 74, intensity: 0.72 },
  { name: "Mangaluru", x: 20, y: 58, intensity: 0.61 },
  { name: "Hubballi", x: 34, y: 40, intensity: 0.58 },
  { name: "Belagavi", x: 26, y: 28, intensity: 0.5 },
  { name: "Kalaburagi", x: 58, y: 20, intensity: 0.44 },
  { name: "Tumakuru", x: 55, y: 56, intensity: 0.46 },
  { name: "Shivamogga", x: 34, y: 56, intensity: 0.4 },
  { name: "Ballari", x: 54, y: 38, intensity: 0.36 },
  { name: "Vijayapura", x: 40, y: 22, intensity: 0.32 },
];
