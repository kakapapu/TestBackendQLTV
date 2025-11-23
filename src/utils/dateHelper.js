class DateHelper {
  static getCurrentDate() {
    return new Date().toISOString().split('T')[0];
  }

  static addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result.toISOString().split('T')[0];
  }

  static daysBetween(date1, date2) {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffTime = Math.abs(d2 - d1);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  static isOverdue(dueDate) {
    const today = new Date();
    const due = new Date(dueDate);
    return today > due;
  }

  static getStartOfWeek(date = new Date()) {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff)).toISOString().split('T')[0];
  }

  static getEndOfWeek(date = new Date()) {
    const start = new Date(this.getStartOfWeek(date));
    start.setDate(start.getDate() + 6);
    return start.toISOString().split('T')[0];
  }

  static getStartOfMonth(date = new Date()) {
    const d = new Date(date);
    return new Date(d.getFullYear(), d.getMonth(), 1).toISOString().split('T')[0];
  }

  static getEndOfMonth(date = new Date()) {
    const d = new Date(date);
    return new Date(d.getFullYear(), d.getMonth() + 1, 0).toISOString().split('T')[0];
  }
}

module.exports = DateHelper;