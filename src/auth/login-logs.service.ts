import { Injectable } from '@nestjs/common';
import { db } from 'src/database/db.connection';

import { eq } from 'drizzle-orm';
import { loginLogs } from '../database/schemas/login/login.logs';

@Injectable()
export class LoginLogsService {
  async logLogin(userId: string, ipAddress: string, userAgent: string) {
    const [log] = await db.insert(loginLogs).values({
      userId,
      ipAddress,
      userAgent,
    }).returning();

    return log; // You can return logId to store for logout
  }

  async logLogout(logId: number) {
    await db.update(loginLogs)
      .set({ logoutTime: new Date() })
      .where(eq(loginLogs.logId, logId));
  }
}
