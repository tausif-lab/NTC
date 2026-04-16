
export function generateExamId(): string {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, ''); // YYYYMMDD
  const timeStr = now.getTime().toString().slice(-6); // Last 6 digits of timestamp
  const random = Math.random().toString(36).substring(2, 5).toUpperCase();
  
  return `EXAM_${dateStr}_${timeStr}${random}`;
  // Example: EXAM_20260129_456789ABC
}