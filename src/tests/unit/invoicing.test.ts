import { describe, it, expect } from 'vitest';
import { formatCurrency } from '@/lib/utils';

describe('Invoicing & Financial Calculations', () => {
  it('should accurately calculate 18% GST on subtotal without discount', () => {
    const subtotal = 400000;
    const discount = 0;
    const taxPercent = 18;

    const taxable = Math.max(0, subtotal - discount);
    const taxAmount = (taxable * taxPercent) / 100;
    const totalAmount = taxable + taxAmount;

    expect(taxable).toBe(400000);
    expect(taxAmount).toBe(72000);
    expect(totalAmount).toBe(472000);
  });

  it('should apply discount before calculating GST', () => {
    const subtotal = 500000;
    const discount = 50000; // ₹50k discount
    const taxPercent = 18;

    const taxable = Math.max(0, subtotal - discount); // 4,50,000
    const taxAmount = (taxable * taxPercent) / 100; // 81,000
    const totalAmount = taxable + taxAmount; // 5,31,000

    expect(taxable).toBe(450000);
    expect(taxAmount).toBe(81000);
    expect(totalAmount).toBe(531000);
  });

  it('should format INR currency properly in Indian numerical format', () => {
    const amount = 450000;
    const formatted = formatCurrency(amount, 'INR');
    expect(formatted).toContain('4,50,000');
  });
});
