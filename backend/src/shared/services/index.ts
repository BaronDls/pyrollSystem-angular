// Servicios compartidos globales
export class DateTimeService {
  getCurrentDate(): Date {
    return new Date();
  }

  getCurrentTimestamp(): number {
    return Date.now();
  }

  addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }
}

export class IdGeneratorService {
  generate(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  generateUUID(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0,
        v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
}
