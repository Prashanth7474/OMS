export class CreatePayrollDto {
  employeeId: string;
  baseSalary: number;
  bonus?: number;
  deductions?: number;
  paidOn: string; // yyyy-mm-dd
}
