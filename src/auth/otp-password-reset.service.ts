import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { db } from '../database/db.connection';
import { employees } from '../database/schemas/employees/employee';
import { authTokens } from '../database/schemas/login/auth_token';
import { eq, and } from 'drizzle-orm';
import * as bcrypt from 'bcrypt';
import { EmailService } from '../utils/email.service';

@Injectable()
export class OtpPasswordResetService {
  constructor(private emailService: EmailService) {}

  async sendOtp(email: string) {
    const user = await db.select().from(employees).where(eq(employees.email, email));
    if (!user.length) throw new NotFoundException('User not found');

    const otp = (Math.floor(100000 + Math.random() * 900000)).toString();
    const expiresAt = new Date(Date.now() + 1000 * 60 * 10); // 10 mins

    await db.insert(authTokens).values({
      employeeId: user[0].employeeId,
      type: 'otp_login',
      token: otp,
      expiresAt
    });
    console.log(otp);
    
    // await this.emailService.sendEmail(
    //   email,
    //   'Your OTP for Password Reset',
    //   `<p>Your OTP is: <b>${otp}</b></p><p>It expires in 10 minutes.</p>`
    // );

    // return { message: 'OTP sent to email' };
  }

  async resetPasswordUsingOtp(email: string, otp: string, newPassword: string) {
    const user = await db.select().from(employees).where(eq(employees.email, email));
    if (!user.length) throw new NotFoundException('User not found');

    const result = await db.select().from(authTokens).where(and(
      eq(authTokens.token, otp),
      eq(authTokens.employeeId, user[0].employeeId),
      eq(authTokens.type, 'otp_login')
    ));

    const entry = result[0];
    if (!entry || entry.isUsed || new Date(entry.expiresAt) < new Date()) {
      throw new BadRequestException('Invalid or expired OTP');
    }

    const hashed = await bcrypt.hash(newPassword, 10);
    await db.update(employees).set({ passwordHash: hashed }).where(eq(employees.employeeId, user[0].employeeId));
    await db.update(authTokens).set({ isUsed: true }).where(eq(authTokens.id, entry.id));

    return { message: 'Password has been reset using OTP' };
  }
}
