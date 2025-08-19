export class CreateFacilityBookingDto {
  facilityName: string;
  bookedBy: string;
  date: string; // YYYY-MM-DD
  timeSlot: string;
  purpose: string;
}