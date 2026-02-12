import { formatDistanceToNow, format } from "date-fns";

export function timeAgo(dateStr: string): string {
  return formatDistanceToNow(new Date(dateStr), { addSuffix: true });
}

export function formatTimestamp(dateStr: string): string {
  return format(new Date(dateStr), "MMM d, yyyy HH:mm");
}

export function formatTime(dateStr: string): string {
  return format(new Date(dateStr), "HH:mm:ss");
}

export function formatShortDate(dateStr: string): string {
  return format(new Date(dateStr), "MMM d");
}
