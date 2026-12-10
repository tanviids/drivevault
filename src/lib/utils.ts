export const inr = (amount: number) => new Intl.NumberFormat("en-IN", { style:"currency",currency:"INR",maximumFractionDigits:0 }).format(amount);
export function rentalDays(start: string, end: string) { if (!start || !end) return 0; return Math.max(1, Math.ceil((new Date(end).getTime()-new Date(start).getTime())/86400000)); }
