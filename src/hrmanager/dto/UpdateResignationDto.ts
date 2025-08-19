export class UpdateResignationDto {
  reason?: string;
  resignedAt?: string;
  status?: string; // e.g., 'Submitted', 'Accepted', 'Rejected'
}
