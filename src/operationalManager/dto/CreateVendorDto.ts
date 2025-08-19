// dto/CreateVendorDto.ts
export class CreateVendorDto {
  name: string;
  contactInfo?: string;
  serviceType?: string;
  addedOn?: string; // optional (default to now)
}
