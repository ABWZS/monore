/**
 * A utility function to format numbers
 * @param num - Number to format
 * @returns Formatted number string
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat().format(num);
}

/**
 * A utility function to check if a value is empty
 * @param value - Value to check
 * @returns True if value is empty, false otherwise
 */
export function isEmpty(value: any): boolean {
  return value === null || value === undefined || value === '';
}