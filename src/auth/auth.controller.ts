import { Controller, Post, Body, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt.authguard';
import { RolesGuard } from './roles.guard';
import { Roles } from './role.decorator';
import { UsersAccountsDTO } from '../dto/UsersAccountsDTO';
import { PasswordResetService } from './password-reset.service';
import { OtpPasswordResetService } from './otp-password-reset.service';
import { LoginLogsService } from './login-logs.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly passwordResetService: PasswordResetService,
    private readonly otppasswordResetService: OtpPasswordResetService,
    private readonly loginLogsService: LoginLogsService
  ) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('CEO','HR Manager')
  @Post('register')
  register(@Body() dto: UsersAccountsDTO) {
    return this.authService.register(dto);
  }

  @Post('login')
  async login(@Body() data: any, @Req() req: any) {
    const { token } = await this.authService.login(data);
    const ip = req.ip;
    const userAgent = req.headers['user-agent'];
    const user = await this.authService.getUserByEmail(data.email);
    const log = await this.loginLogsService.logLogin(user.employeeId, ip, userAgent);
    return { token, logId: log.logId };
  }

  @Post('logout')
  async logout(@Body('logId') logId: number) {
    await this.loginLogsService.logLogout(logId);
    return { message: 'Logged out successfully' };
  }

  @Post('forgot-password')
  forgotPassword(@Body('email') email: string) {
    return this.passwordResetService.forgotPassword(email);
  }

  @Post('reset-password')
  resetPassword(@Body() body: { token: string; newPassword: string }) {
    return this.passwordResetService.resetPassword(body.token, body.newPassword);
  }

  @Post('send-otp')
  sendOtp(@Body('email') email: string) {
    return this.otppasswordResetService.sendOtp(email);
  }

  @Post('reset-password-otp')
  resetWithOtp(@Body() body: { email: string; otp: string; newPassword: string }) {
    return this.otppasswordResetService.resetPasswordUsingOtp(body.email, body.otp, body.newPassword);
  }
}
