import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { getCurrencyByCode } from './currencies';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currencyCode?: string): string {
  const code = currencyCode || getUserCurrency();
  const currency = getCurrencyByCode(code);
  const symbol = currency?.symbol ?? '$';

  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(amount));

  return amount < 0 ? `-${symbol}${formatted}` : `${symbol}${formatted}`;
}

export function getUserCurrency(): string {
  return localStorage.getItem('fleetprofit_currency') ?? 'USD';
}

export function setUserCurrency(code: string): void {
  localStorage.setItem('fleetprofit_currency', code);
}

export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function formatYearMonth(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

export function formatDisplayDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatDisplayMonth(yearMonth: string): string {
  const [year, month] = yearMonth.split('-').map(Number);
  const date = new Date(year, month - 1, 1);
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

export function addDays(dateStr: string, days: number): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + days);
  return formatDate(date);
}

export function addMonths(yearMonth: string, months: number): string {
  const [year, month] = yearMonth.split('-').map(Number);
  const date = new Date(year, month - 1 + months, 1);
  return formatYearMonth(date);
}

export function getProfitClass(profit: number): string {
  return profit >= 0 ? 'profit-positive' : 'profit-negative';
}

export const VEHICLE_TYPES = ['bus', 'minibus', 'van', 'truck', 'coach'] as const;

export const INCOME_CATEGORIES = ['Fare Collection', 'Charter', 'Parcel Delivery', 'Advertisement', 'Other Income'];
export const EXPENSE_CATEGORIES = ['Fuel', 'Maintenance', 'Driver Salary', 'Toll', 'Insurance', 'Parking', 'Other Expense'];
