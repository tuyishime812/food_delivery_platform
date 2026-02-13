/**
 * Currency formatting utilities for Malawi Kwacha
 */

/**
 * Format a price in Malawi Kwacha
 * @param {number} amount - The amount to format
 * @returns {string} Formatted price in MWK
 */
export const formatCurrency = (amount) => {
  // Convert to number if it's a string
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  
  if (isNaN(numAmount)) {
    return 'MWK 0.00';
  }
  
  return new Intl.NumberFormat('en-MW', {
    style: 'currency',
    currency: 'MWK',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(numAmount);
};

/**
 * Parse a currency string to number
 * @param {string} currencyString - Currency string to parse
 * @returns {number} Parsed number
 */
export const parseCurrency = (currencyString) => {
  if (typeof currencyString !== 'string') return 0;
  
  // Remove MWK and any spaces, then parse as float
  const cleaned = currencyString.replace(/MWK/gi, '').trim();
  const num = parseFloat(cleaned);
  
  return isNaN(num) ? 0 : num;
};