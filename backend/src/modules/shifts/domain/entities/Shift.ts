// Placeholder para Shift entity
export class Shift {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly startTime: Date,
    public readonly endTime: Date,
    public readonly createdAt: Date,
  ) { }

  static create(
    id: string,
    userId: string,
    startTime: Date,
    endTime: Date,
  ): Shift {
    return new Shift(id, userId, startTime, endTime, new Date());
  }
}
