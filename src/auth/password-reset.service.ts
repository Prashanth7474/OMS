import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { db } from '../database/db.connection';
import { employees } from '../database/schemas/employees/employee';
import { authTokens } from '../database/schemas/login/auth_token';
import { eq, and } from 'drizzle-orm';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import { EmailService } from '../utils/email.service';

@Injectable()
export class PasswordResetService {
  constructor(private emailService: EmailService) {}

  async forgotPassword(email: string) {
    const user = await db.select().from(employees).where(eq(employees.email, email));
    if (!user.length) throw new NotFoundException('User not found');

    const token = uuidv4();
    const expiresAt = new Date(Date.now() + 1000 * 60 * 1); // 1 mins

    await db.insert(authTokens).values({
      employeeId: user[0].employeeId,
      type: 'password_reset',
      token,
      expiresAt
    });

    const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${token}`;
    console.log(resetLink);
    
    // await this.emailService.sendEmail(
    //   email,
    //   'Password Reset Link',
    //   `<p>You requested a password reset. Click the link below to reset it:</p>
    //    <a href="${resetLink}">${resetLink}</a><p>This link expires in 15 minutes.</p>`
    // );

    return { message: 'Reset link sent to email' };
  }

  async resetPassword(token: string, newPassword: string) {
    const tokenRow = await db.select().from(authTokens)
      .where(and(eq(authTokens.token, token), eq(authTokens.type, 'password_reset')));

    const entry = tokenRow[0];
    if (!entry || entry.isUsed || new Date(entry.expiresAt) < new Date()) {
      throw new BadRequestException('Invalid or expired token');
    }

    const hashed = await bcrypt.hash(newPassword, 10);
    await db.update(employees).set({ passwordHash: hashed }).where(eq(employees.employeeId, entry.employeeId));
    await db.update(authTokens).set({ isUsed: true }).where(eq(authTokens.id, entry.id));

    return { message: 'Password has been reset' };
  }
}
