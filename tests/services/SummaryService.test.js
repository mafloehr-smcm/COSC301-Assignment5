import { describe, it, expect} from 'vitest';
import { Expense } from '../../src/models/Expense.js';
import { Salary } from '../../src/models/Salary.js';
import { SummaryService } from '../../src/services/SummaryService.js';



describe('SummaryService', () => {
   const expenses = {
    findAll() {
      return [
        new Expense({ description: "Groceries", amount: 60, category: "basic", date: "2026-11-01" }),
        new Expense({ description: "Netflix", amount: 25, category: "extra", date: "2026-11-05"}),
      ];
    },
  };
  const salaries = {
    findAll() {
      return [new Salary({ amount: 5000, date: "2026-11-01" })];
    },
  };

  const summary = new SummaryService(expenses, salaries).getSummary();

  // TODO: Replace each it.todo with an it test. Add any other cases you think of.
  describe('getSummary()', () => {
    it('returns all zeros when there are no expenses or salaries', () => {
      const emptyExpenses = { findAll: () => [] };
      const emptySalaries = { findAll: () => [] };
      const summaryService = new SummaryService(emptyExpenses, emptySalaries);
      const summary = summaryService.getSummary();
      expect(summary).toEqual({
        salary: 0,
        basic: 0,
        extra: 0,
        total: 0,
        savings: 0,
      });
    });

    it('adds up all salaries', () => {
      expect(summary.salary).toBe(5000);
    });

    it('adds up basic and extra expenses separately', () => {
      expect(summary.basic).toBe(60);
      expect(summary.extra).toBe(25);
    });

    it('calculates the total of all expenses', () => {
      expect(summary.total).toBe(85);
    });

    it('calculates savings as total salary minus total expenses', () => {
      expect(summary.savings).toBe(4915);
    });

    it('returns negative savings when expenses are higher than salary', () => {
      const highExpenses = {
        findAll() {
          return [
            new Expense({ description: "Luxury Car", amount: 6000, category: "extra", date: "2026-11-01" }),
          ];
        },
      };
      const summaryService = new SummaryService(highExpenses, salaries);
      const summary = summaryService.getSummary();
      expect(summary.savings).toBe(-1000);
    });

    it('rounds totals to 2 decimal places', () => {
      const preciseExpenses = {
        findAll() {
          return [
            new Expense({ description: "Coffee", amount: 2.345, category: "basic", date: "2026-11-01" }),
            new Expense({ description: "Snack", amount: 1.678, category: "extra", date: "2026-11-02" }),
          ];
        },
      };
      const preciseSalaries = {
        findAll() {
          return [new Salary({ amount: 5000.567, date: "2026-11-01" })];
        }
      };
      const summaryService = new SummaryService(preciseExpenses, preciseSalaries);
      const summary = summaryService.getSummary();
      expect(summary.salary).toBe(5000.57);
      expect(summary.basic).toBe(2.35);
      expect(summary.extra).toBe(1.68);
      expect(summary.total).toBe(4.03);
      expect(summary.savings).toBe(4996.54);
    });
  });
});
