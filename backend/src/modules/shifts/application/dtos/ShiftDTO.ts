export interface CreateShiftDTO {
  userId: string;
  startTime: Date;
  endTime: Date;
}

export interface ShiftResponseDTO {
  id: string;
  userId: string;
  startTime: Date;
  endTime: Date;
  createdAt: Date;
}
