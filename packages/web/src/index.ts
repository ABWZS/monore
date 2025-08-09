/**
 * A web component that uses core and utils functions
 */
import { add, multiply } from '@monore/core';
import { formatNumber, isEmpty } from '@monore/utils';

/**
 * A calculator component
 */
export class Calculator {
  /**
   * Adds two numbers and returns formatted result
   * @param a - First number
   * @param b - Second number
   * @returns Formatted sum
   */
  addAndFormat(a: number, b: number): string {
    if (isEmpty(a) || isEmpty(b)) {
      return 'Invalid input';
    }
    const result = add(a, b);
    return formatNumber(result);
  }

  /**
   * Multiplies two numbers and returns formatted result
   * @param a - First number
   * @param b - Second number
   * @returns Formatted product
   */
  multiplyAndFormat(a: number, b: number): string {
    if (isEmpty(a) || isEmpty(b)) {
      return 'Invalid input';
    }
    const result = multiply(a, b);
    return formatNumber(result);
  }
}