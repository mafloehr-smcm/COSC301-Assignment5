import { describe, it, expect, beforeEach } from 'vitest';
import { Salary } from '../../src/models/Salary.js';

describe('Salary', () => {
  let salary;

  beforeEach(() => {
    salary = new Salary({ id: 'salary-1', amount: 5000, date: '2024-06-15' });
  });

  it('stores the amount and pay date', () => {
    expect(salary.amount).toBe(5000);
    expect(salary.date).toBe('2024-06-15');
  });

  it('rounds the amount to 2 decimal places', () => {
    const rounded = new Salary({ amount: 1234.5678, date: '2024-06-15' });
    expect(rounded.amount).toBe(1234.57);
  });

  describe('validate()', () => {
    it('returns no errors for a valid salary', () => {
      expect(salary.validate()).toEqual([]);
    });

    it('rejects an amount of zero', () => {
      salary.amount = 0;
      expect(salary.validate()).toEqual(['amount must be a number greater than 0']);
    });

    it('rejects a negative amount', () => {
      salary.amount = -100;
      expect(salary.validate()).toEqual(['amount must be a number greater than 0']);
    });

    it('rejects a salary with no pay date', () => {
      const missingDate = new Salary({ amount: 5000 });
      expect(missingDate.validate()).toEqual(['date must be a valid date in the format YYYY-MM-DD']);
    });

    it('rejects a pay date in the wrong format', () => {
      salary.date = '01-12-2026';
      expect(salary.validate()).toEqual(['date must be a valid date in the format YYYY-MM-DD']);
    });

    it('rejects a pay date that does not exist', () => {
      salary.date = '2026-11-31';
      expect(salary.validate()).toEqual(['date must be a valid date in the format YYYY-MM-DD']);
    });
  });
});
