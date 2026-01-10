export type Payout = {
  id: string;
  amount: number;
  status: "pending" | "processed" | "failed" | "cancelled";
  periodStart: string;
  periodEnd: string;
  date: string;
  bankAccount: string;
  transactionId?: string;
  bookings: number;
  notes?: string;
};

export const payoutsData: Payout[] = [
  {
    id: "PAY-001",
    amount: 285000,
    status: "processed",
    periodStart: "Dec 01, 2025",
    periodEnd: "Dec 31, 2025",
    date: "Jan 05, 2026",
    bankAccount: "****5432",
    transactionId: "TXN20260105001",
    bookings: 45,
    notes: "December payouts processed",
  },
  {
    id: "PAY-002",
    amount: 156000,
    status: "processed",
    periodStart: "Nov 01, 2025",
    periodEnd: "Nov 30, 2025",
    date: "Dec 05, 2025",
    bankAccount: "****5432",
    transactionId: "TXN20251205001",
    bookings: 26,
  },
  {
    id: "PAY-003",
    amount: 198500,
    status: "processed",
    periodStart: "Oct 01, 2025",
    periodEnd: "Oct 31, 2025",
    date: "Nov 05, 2025",
    bankAccount: "****5432",
    transactionId: "TXN20251105001",
    bookings: 32,
  },
  {
    id: "PAY-004",
    amount: 125000,
    status: "pending",
    periodStart: "Jan 01, 2026",
    periodEnd: "Jan 10, 2026",
    date: "Jan 11, 2026",
    bankAccount: "****5432",
    bookings: 18,
    notes: "Processing...",
  },
  {
    id: "PAY-005",
    amount: 0,
    status: "failed",
    periodStart: "Sep 01, 2025",
    periodEnd: "Sep 30, 2025",
    date: "Oct 05, 2025",
    bankAccount: "****5432",
    transactionId: "TXN20251005001",
    bookings: 28,
    notes: "Bank account verification failed",
  },
  {
    id: "PAY-006",
    amount: 242000,
    status: "processed",
    periodStart: "Aug 01, 2025",
    periodEnd: "Aug 31, 2025",
    date: "Sep 05, 2025",
    bankAccount: "****5432",
    transactionId: "TXN20250905001",
    bookings: 39,
  },
  {
    id: "PAY-007",
    amount: 178500,
    status: "processed",
    periodStart: "Jul 01, 2025",
    periodEnd: "Jul 31, 2025",
    date: "Aug 05, 2025",
    bankAccount: "****5432",
    transactionId: "TXN20250805001",
    bookings: 29,
  },
  {
    id: "PAY-008",
    amount: 215000,
    status: "processed",
    periodStart: "Jun 01, 2025",
    periodEnd: "Jun 30, 2025",
    date: "Jul 05, 2025",
    bankAccount: "****5432",
    transactionId: "TXN20250705001",
    bookings: 34,
  },
  {
    id: "PAY-009",
    amount: 189000,
    status: "processed",
    periodStart: "May 01, 2025",
    periodEnd: "May 31, 2025",
    date: "Jun 05, 2025",
    bankAccount: "****5432",
    transactionId: "TXN20250605001",
    bookings: 31,
  },
  {
    id: "PAY-010",
    amount: 156500,
    status: "processed",
    periodStart: "Apr 01, 2025",
    periodEnd: "Apr 30, 2025",
    date: "May 05, 2025",
    bankAccount: "****5432",
    transactionId: "TXN20250505001",
    bookings: 25,
  },
];
