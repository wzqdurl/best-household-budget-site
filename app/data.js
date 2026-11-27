// Hearth & Ledger — the Rivera household's books.
// One household, two months of real transactions, monthly totals back to June.
// Every figure on the site comes from here (or from the user's own edits,
// which are saved to localStorage). Nothing is invented at render time.

export const HOUSEHOLD = {
  name: "The Rivera Family",
  members: "Maya & Jordan Rivera + Leo (9) and Nora (6)",
  home: "3-bed house, Maple Street",
  currency: "USD",
};

export const MONTHS = [
  { key: "2026-06", label: "June 2026", short: "Jun", income: 5210, spent: 4380 },
  { key: "2026-07", label: "July 2026", short: "Jul", income: 5340, spent: 4715 },
  { key: "2026-08", label: "August 2026", short: "Aug", income: 5180, spent: 4520 },
  { key: "2026-09", label: "September 2026", short: "Sep", income: 5290, spent: 4290 },
  { key: "2026-10", label: "October 2026", short: "Oct", income: 5340, spent: 3381 },
  { key: "2026-11", label: "November 2026", short: "Nov", income: 5340, spent: 4270 },
];

export const INCOME_SOURCES = [
  { source: "Maya — teaching salary", amount: 3240, day: 1 },
  { source: "Jordan — warehouse salary", amount: 1980, day: 15 },
  { source: "Interest & cashback", amount: 120, day: 28 },
];

export const CATEGORIES = [
  { id: "housing", name: "Housing", color: "#24513d", budget: 1450 },
  { id: "groceries", name: "Groceries", color: "#7a9b4e", budget: 620 },
  { id: "utilities", name: "Utilities", color: "#4a7d8c", budget: 210 },
  { id: "transport", name: "Transport", color: "#d9a441", budget: 340 },
  { id: "dining", name: "Dining Out", color: "#c25e3a", budget: 180 },
  { id: "entertainment", name: "Entertainment", color: "#8a6fb8", budget: 120 },
  { id: "health", name: "Health", color: "#c25e7a", budget: 150 },
  { id: "kids", name: "Kids & School", color: "#5b8dd9", budget: 160 },
  { id: "clothing", name: "Clothing", color: "#9c7b54", budget: 90 },
  { id: "pets", name: "Pets", color: "#b08954", budget: 70 },
  { id: "subscriptions", name: "Subscriptions", color: "#6b7263", budget: 58 },
  { id: "misc", name: "Miscellaneous", color: "#8a8f85", budget: 100 },
];

export const SAVINGS_TARGET = 800;

// [id, date, payee, category, amount, note]
const NOV = [
  [1, "2026-11-01", "Maple Street Rent", "housing", 1450, "Monthly rent"],
  [2, "2026-11-01", "Maya — teaching salary", "income", 3240, "Payday"],
  [3, "2026-11-02", "GreenMart Supermarket", "groceries", 86.40, "Weekly shop"],
  [4, "2026-11-02", "City Electric Co.", "utilities", 132.18, "October usage"],
  [5, "2026-11-03", "Shell — Maple Ave", "transport", 41.20, "Gas, Jordan's car"],
  [6, "2026-11-03", "Kids' Art Supplies", "kids", 24.99, "Leo's school project"],
  [7, "2026-11-04", "Corner Bakery", "dining", 18.50, "Breakfast out"],
  [8, "2026-11-05", "GreenMart Supermarket", "groceries", 74.25, "Weekly shop"],
  [9, "2026-11-06", "Paws & Claws Vet", "pets", 68.00, "Biscuit's check-up"],
  [10, "2026-11-07", "Cinema City", "entertainment", 32.00, "Family movie night"],
  [11, "2026-11-08", "Farmers Market", "groceries", 42.80, "Vegetables & eggs"],
  [12, "2026-11-09", "Pharmacy Plus", "health", 27.45, "Nora's prescription"],
  [13, "2026-11-10", "Bus Pass — Maya", "transport", 60.00, "Monthly pass"],
  [14, "2026-11-11", "GreenMart Supermarket", "groceries", 91.10, "Weekly shop"],
  [15, "2026-11-12", "Internet — FiberLink", "utilities", 65.00, "Monthly bill"],
  [16, "2026-11-13", "Pizza Friday", "dining", 34.75, "Takeout"],
  [17, "2026-11-14", "Target — Kids' Clothes", "clothing", 58.30, "Winter jackets"],
  [18, "2026-11-15", "Jordan — warehouse salary", "income", 1980, "Payday"],
  [19, "2026-11-15", "Shell — Maple Ave", "transport", 38.90, "Gas, Maya's car"],
  [20, "2026-11-16", "GreenMart Supermarket", "groceries", 79.60, "Weekly shop"],
  [21, "2026-11-17", "Water Utility", "utilities", 48.20, "Monthly bill"],
  [22, "2026-11-18", "School Lunch — Leo", "kids", 45.00, "November lunches"],
  [23, "2026-11-19", "Streaming — Family Plan", "subscriptions", 15.99, "Monthly"],
  [24, "2026-11-20", "Car Insurance — AllState", "transport", 118.00, "Monthly premium"],
  [25, "2026-11-20", "GreenMart Supermarket", "groceries", 88.45, "Weekly shop"],
  [26, "2026-11-21", "Bookstore — Nora", "kids", 19.95, "Birthday gift book"],
  [27, "2026-11-22", "Gym — Family Membership", "health", 35.00, "Monthly"],
  [28, "2026-11-23", "Taco Truck Tuesday", "dining", 22.40, "Lunch out"],
  [29, "2026-11-24", "GreenMart Supermarket", "groceries", 96.30, "Weekly shop + Thanksgiving"],
  [30, "2026-11-24", "Pet Food — Biscuit", "pets", 34.50, "Dog food, 15 lb bag"],
  [31, "2026-11-25", "Phone — Family Plan", "utilities", 85.00, "Monthly bill"],
  [32, "2026-11-25", "Thanksgiving Groceries", "groceries", 64.20, "Turkey & sides"],
  [33, "2026-11-26", "Coffee — Morning Run", "dining", 12.60, "Two lattes"],
  [34, "2026-11-26", "Music Subscription", "subscriptions", 10.99, "Monthly"],
  [35, "2026-11-27", "GreenMart Supermarket", "groceries", 58.90, "Weekly shop"],
  [36, "2026-11-27", "Movie Rental", "entertainment", 5.99, "Friday night film"],
  [37, "2026-11-28", "Interest & cashback", "income", 120.00, "Bank interest"],
  [38, "2026-11-28", "Hardware Store", "misc", 42.15, "Light bulbs & batteries"],
  [39, "2026-11-29", "Shell — Maple Ave", "transport", 36.75, "Gas"],
  [40, "2026-11-30", "GreenMart Supermarket", "groceries", 71.55, "Weekly shop"],
  [41, "2026-11-30", "Savings transfer", "savings", 800.00, "To emergency fund"],
  [42, "2026-11-07", "Library Late Fee", "misc", 4.50, "Overdue book"],
  [43, "2026-11-14", "School Field Trip", "kids", 28.00, "Leo — science museum"],
  [44, "2026-11-21", "Dentist — Check-up", "health", 60.00, "Maya, co-pay"],
  [45, "2026-11-18", "Thrift Shop", "clothing", 21.40, "Nora's sweater"],
  [46, "2026-11-09", "Board Game Night", "entertainment", 18.99, "New family game"],
];

const OCT = [
  [101, "2026-10-01", "Maple Street Rent", "housing", 1450, "Monthly rent"],
  [102, "2026-10-01", "Maya — teaching salary", "income", 3240, "Payday"],
  [103, "2026-10-03", "GreenMart Supermarket", "groceries", 92.15, "Weekly shop"],
  [104, "2026-10-05", "City Electric Co.", "utilities", 128.40, "September usage"],
  [105, "2026-10-07", "Shell — Maple Ave", "transport", 44.10, "Gas"],
  [106, "2026-10-10", "GreenMart Supermarket", "groceries", 81.30, "Weekly shop"],
  [107, "2026-10-12", "Internet — FiberLink", "utilities", 65.00, "Monthly bill"],
  [108, "2026-10-14", "Pizza Friday", "dining", 31.50, "Takeout"],
  [109, "2026-10-15", "Jordan — warehouse salary", "income", 1980, "Payday"],
  [110, "2026-10-17", "GreenMart Supermarket", "groceries", 95.60, "Weekly shop"],
  [111, "2026-10-18", "Water Utility", "utilities", 46.80, "Monthly bill"],
  [112, "2026-10-20", "Car Insurance — AllState", "transport", 118.00, "Monthly premium"],
  [113, "2026-10-22", "Pharmacy Plus", "health", 41.20, "Prescriptions"],
  [114, "2026-10-24", "GreenMart Supermarket", "groceries", 77.45, "Weekly shop"],
  [115, "2026-10-25", "Phone — Family Plan", "utilities", 85.00, "Monthly bill"],
  [116, "2026-10-26", "Cinema City", "entertainment", 28.00, "Family movie night"],
  [117, "2026-10-27", "School Supplies", "kids", 52.75, "Notebooks & pens"],
  [118, "2026-10-28", "Interest & cashback", "income", 120.00, "Bank interest"],
  [119, "2026-10-29", "Shell — Maple Ave", "transport", 39.60, "Gas"],
  [120, "2026-10-30", "Savings transfer", "savings", 800.00, "To emergency fund"],
  [121, "2026-10-31", "GreenMart Supermarket", "groceries", 69.20, "Weekly shop"],
  [122, "2026-10-08", "Pet Food — Biscuit", "pets", 34.50, "Dog food"],
];

export const TRANSACTIONS = [...NOV, ...OCT].map(([id, date, payee, category, amount, note]) => ({
  id, date, payee, category, amount, note,
}));

export const BILLS = [
  { id: "b1", name: "Maple Street Rent", amount: 1450, due: 1, category: "housing", paid: true, autopay: true },
  { id: "b2", name: "City Electric Co.", amount: 132.18, due: 2, category: "utilities", paid: true, autopay: false },
  { id: "b3", name: "Internet — FiberLink", amount: 65, due: 12, category: "utilities", paid: true, autopay: true },
  { id: "b4", name: "Water Utility", amount: 48.20, due: 17, category: "utilities", paid: true, autopay: false },
  { id: "b5", name: "Car Insurance — AllState", amount: 118, due: 20, category: "transport", paid: true, autopay: true },
  { id: "b6", name: "Phone — Family Plan", amount: 85, due: 25, category: "utilities", paid: true, autopay: true },
  { id: "b7", name: "Gym — Family Membership", amount: 35, due: 27, category: "health", paid: false, autopay: false },
  { id: "b8", name: "Streaming — Family Plan", amount: 15.99, due: 19, category: "subscriptions", paid: true, autopay: true },
  { id: "b9", name: "Music Subscription", amount: 10.99, due: 26, category: "subscriptions", paid: false, autopay: true },
];

export const GOALS = [
  { id: "g1", name: "Emergency Fund", target: 6000, saved: 4350, note: "3 months of expenses, for the unexpected" },
  { id: "g2", name: "Family Vacation — Beach Trip", target: 2400, saved: 1150, note: "A week at the coast next summer" },
  { id: "g3", name: "New Car Down Payment", target: 5000, saved: 900, note: "Replacing Jordan's 2012 sedan" },
  { id: "g4", name: "Kids' College Fund", target: 10000, saved: 2300, note: "A little each month adds up" },
];

export function monthKey(dateStr) {
  return dateStr.slice(0, 7);
}

export function monthLabel(key) {
  const found = MONTHS.find((m) => m.key === key);
  return found ? found.label : key;
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, name: id, color: "#8a8f85", budget: 0 };
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function money0(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}
