export class CreateReminderDto {
  title: string;
  reminderDate: string; // ISO format (YYYY-MM-DD)
  createdBy: string;
  note?: string;
}
