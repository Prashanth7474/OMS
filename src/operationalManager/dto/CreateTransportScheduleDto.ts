export class CreateTransportScheduleDto {
  vehicleNumber: string;
  driverName: string;
  route: string;
  pickupTime: string; // ideally "HH:mm:ss"
  dropTime: string;
  assignedTo: string;
}

