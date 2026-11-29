/**
 * Calculates totals across all expenses and salaries.
 */
export class SummaryService {
  /**
   * @param {import('../repositories/Ledger.js').Ledger} expenses - Ledger of expenses.
   * @param {import('../repositories/Ledger.js').Ledger} salaries - Ledger of salaries.
   */
  constructor(expenses, salaries) {
    this.expenses = expenses;
    this.salaries = salaries;
  }

  /**
   * Returns the summary totals, each rounded to 2 decimal places.
   *
   * @returns {{ salary: number, basic: number, extra: number, total: number, savings: number }}
   */
  getSummary() {
    // TODO: Add up the amounts of all salaries.
    const totalSalary = this.salaries.findAll().reduce((sum, salary) => sum + salary.amount, 0);
    // TODO: Add up the expense amounts by category (basic and extra),
    //       and the overall total of all expenses.
    const totalBasic = this.expenses.findAll().filter(expense => expense.category === 'basic').reduce((sum, expense) => sum + expense.amount, 0);
    const totalExtra = this.expenses.findAll().filter(expense => expense.category === 'extra').reduce((sum, expense) => sum + expense.amount, 0);
    const totalExpenses = totalBasic + totalExtra; 
    // TODO: Calculate savings as total salary minus total expenses.
    const savings = totalSalary - totalExpenses;
    // TODO: Round every total to 2 decimal places.
    return {
      salary: parseFloat(totalSalary.toFixed(2)),
      basic: parseFloat(totalBasic.toFixed(2)),
      extra: parseFloat(totalExtra.toFixed(2)),
      total: parseFloat(totalExpenses.toFixed(2)),
      savings: parseFloat(savings.toFixed(2))
    };
  }
}