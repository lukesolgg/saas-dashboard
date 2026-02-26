// ─── Types ───
export interface MetricCard {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: string;
}

export interface RevenueData {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface CustomerData {
  id: string;
  name: string;
  email: string;
  plan: "Free" | "Starter" | "Pro" | "Enterprise";
  mrr: number;
  status: "Active" | "Churned" | "Trial";
  joinedAt: string;
  avatar: string;
}

export interface Transaction {
  id: string;
  customer: string;
  email: string;
  amount: number;
  status: "Completed" | "Pending" | "Failed";
  date: string;
  type: "Subscription" | "One-time" | "Refund";
}

export interface TrafficSource {
  name: string;
  value: number;
}

export interface DailyActiveUsers {
  date: string;
  users: number;
}

// ─── Mock Data ───

export const metrics: MetricCard[] = [
  {
    title: "Total Revenue",
    value: "$48,295",
    change: "+12.5%",
    changeType: "positive",
    icon: "revenue",
  },
  {
    title: "Active Users",
    value: "2,847",
    change: "+8.2%",
    changeType: "positive",
    icon: "users",
  },
  {
    title: "Conversion Rate",
    value: "3.24%",
    change: "-0.4%",
    changeType: "negative",
    icon: "conversion",
  },
  {
    title: "Avg. Order Value",
    value: "$64.50",
    change: "+2.1%",
    changeType: "positive",
    icon: "order",
  },
];

export const revenueData: RevenueData[] = [
  { month: "Jan", revenue: 32000, expenses: 18000, profit: 14000 },
  { month: "Feb", revenue: 28500, expenses: 17200, profit: 11300 },
  { month: "Mar", revenue: 35200, expenses: 19500, profit: 15700 },
  { month: "Apr", revenue: 38800, expenses: 20100, profit: 18700 },
  { month: "May", revenue: 42100, expenses: 21800, profit: 20300 },
  { month: "Jun", revenue: 39500, expenses: 20500, profit: 19000 },
  { month: "Jul", revenue: 44200, expenses: 22400, profit: 21800 },
  { month: "Aug", revenue: 41800, expenses: 21200, profit: 20600 },
  { month: "Sep", revenue: 46500, expenses: 23100, profit: 23400 },
  { month: "Oct", revenue: 43900, expenses: 22700, profit: 21200 },
  { month: "Nov", revenue: 48295, expenses: 24500, profit: 23795 },
  { month: "Dec", revenue: 51200, expenses: 25800, profit: 25400 },
];

export const trafficSources: TrafficSource[] = [
  { name: "Organic Search", value: 42 },
  { name: "Direct", value: 28 },
  { name: "Social Media", value: 16 },
  { name: "Referral", value: 9 },
  { name: "Email", value: 5 },
];

export const planDistribution: TrafficSource[] = [
  { name: "Free", value: 1240 },
  { name: "Starter", value: 890 },
  { name: "Pro", value: 520 },
  { name: "Enterprise", value: 197 },
];

export const dailyActiveUsers: DailyActiveUsers[] = Array.from(
  { length: 30 },
  (_, i) => ({
    date: `${i + 1} Nov`,
    users: Math.floor(1800 + Math.random() * 1200 + i * 15),
  })
);

export const transactions: Transaction[] = [
  { id: "TXN-001", customer: "Sarah Johnson", email: "sarah@company.com", amount: 299, status: "Completed", date: "2026-02-25", type: "Subscription" },
  { id: "TXN-002", customer: "Michael Chen", email: "m.chen@startup.io", amount: 149, status: "Completed", date: "2026-02-25", type: "Subscription" },
  { id: "TXN-003", customer: "Emma Williams", email: "emma@agency.co", amount: 499, status: "Pending", date: "2026-02-24", type: "Subscription" },
  { id: "TXN-004", customer: "James Rodriguez", email: "james@tech.dev", amount: -79, status: "Completed", date: "2026-02-24", type: "Refund" },
  { id: "TXN-005", customer: "Lisa Park", email: "lisa@design.co", amount: 99, status: "Completed", date: "2026-02-23", type: "One-time" },
  { id: "TXN-006", customer: "David Kim", email: "d.kim@corp.com", amount: 299, status: "Failed", date: "2026-02-23", type: "Subscription" },
  { id: "TXN-007", customer: "Rachel Green", email: "rachel@media.io", amount: 149, status: "Completed", date: "2026-02-22", type: "Subscription" },
  { id: "TXN-008", customer: "Tom Wilson", email: "tom@saas.app", amount: 499, status: "Completed", date: "2026-02-22", type: "Subscription" },
  { id: "TXN-009", customer: "Nina Patel", email: "nina@fintech.co", amount: 149, status: "Pending", date: "2026-02-21", type: "Subscription" },
  { id: "TXN-010", customer: "Alex Turner", email: "alex@web3.xyz", amount: 99, status: "Completed", date: "2026-02-21", type: "One-time" },
];

export const customers: CustomerData[] = [
  { id: "CUS-001", name: "Sarah Johnson", email: "sarah@company.com", plan: "Pro", mrr: 299, status: "Active", joinedAt: "2025-08-15", avatar: "SJ" },
  { id: "CUS-002", name: "Michael Chen", email: "m.chen@startup.io", plan: "Starter", mrr: 149, status: "Active", joinedAt: "2025-09-22", avatar: "MC" },
  { id: "CUS-003", name: "Emma Williams", email: "emma@agency.co", plan: "Enterprise", mrr: 499, status: "Active", joinedAt: "2025-06-10", avatar: "EW" },
  { id: "CUS-004", name: "James Rodriguez", email: "james@tech.dev", plan: "Free", mrr: 0, status: "Churned", joinedAt: "2025-11-05", avatar: "JR" },
  { id: "CUS-005", name: "Lisa Park", email: "lisa@design.co", plan: "Pro", mrr: 299, status: "Active", joinedAt: "2025-07-18", avatar: "LP" },
  { id: "CUS-006", name: "David Kim", email: "d.kim@corp.com", plan: "Enterprise", mrr: 499, status: "Active", joinedAt: "2025-05-30", avatar: "DK" },
  { id: "CUS-007", name: "Rachel Green", email: "rachel@media.io", plan: "Starter", mrr: 149, status: "Active", joinedAt: "2025-10-12", avatar: "RG" },
  { id: "CUS-008", name: "Tom Wilson", email: "tom@saas.app", plan: "Pro", mrr: 299, status: "Trial", joinedAt: "2026-02-01", avatar: "TW" },
  { id: "CUS-009", name: "Nina Patel", email: "nina@fintech.co", plan: "Starter", mrr: 149, status: "Active", joinedAt: "2025-12-08", avatar: "NP" },
  { id: "CUS-010", name: "Alex Turner", email: "alex@web3.xyz", plan: "Free", mrr: 0, status: "Trial", joinedAt: "2026-01-20", avatar: "AT" },
  { id: "CUS-011", name: "Sophie Martin", email: "sophie@brand.co", plan: "Pro", mrr: 299, status: "Active", joinedAt: "2025-04-14", avatar: "SM" },
  { id: "CUS-012", name: "Ryan Cooper", email: "ryan@dev.io", plan: "Enterprise", mrr: 499, status: "Active", joinedAt: "2025-03-22", avatar: "RC" },
];

// ─── Analytics page data ───

export const conversionFunnel = [
  { stage: "Visitors", count: 45200 },
  { stage: "Sign-ups", count: 8940 },
  { stage: "Trial", count: 3210 },
  { stage: "Paid", count: 1465 },
  { stage: "Retained", count: 1180 },
];

export const revenueByPlan = [
  { plan: "Free", revenue: 0, users: 1240 },
  { plan: "Starter", revenue: 132610, users: 890 },
  { plan: "Pro", revenue: 155480, users: 520 },
  { plan: "Enterprise", revenue: 98303, users: 197 },
];

export const monthlyGrowth = [
  { month: "Jan", newUsers: 320, churnedUsers: 45 },
  { month: "Feb", newUsers: 280, churnedUsers: 52 },
  { month: "Mar", newUsers: 410, churnedUsers: 38 },
  { month: "Apr", newUsers: 390, churnedUsers: 41 },
  { month: "May", newUsers: 480, churnedUsers: 35 },
  { month: "Jun", newUsers: 520, churnedUsers: 48 },
  { month: "Jul", newUsers: 445, churnedUsers: 42 },
  { month: "Aug", newUsers: 510, churnedUsers: 39 },
  { month: "Sep", newUsers: 560, churnedUsers: 44 },
  { month: "Oct", newUsers: 490, churnedUsers: 37 },
  { month: "Nov", newUsers: 580, churnedUsers: 41 },
  { month: "Dec", newUsers: 620, churnedUsers: 36 },
];
