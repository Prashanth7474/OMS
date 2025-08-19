import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';
import { JwtAuthGuard } from './jwt.authguard';
import { RolesGuard } from './roles.guard';
import { PasswordResetService } from './password-reset.service';
import { OtpPasswordResetService } from './otp-password-reset.service';
import { EmailService } from 'src/utils/email.service';
import { LoginLogsService } from './login-logs.service';

@Module({
  providers: [
  AuthService,
  JwtStrategy,
  JwtAuthGuard,
  RolesGuard,
  PasswordResetService,
  OtpPasswordResetService,
  EmailService,
  LoginLogsService
],

  controllers: [AuthController]
})
export class AuthModule {}
