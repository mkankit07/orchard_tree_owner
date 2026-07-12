import CronProcessLog from '#models/cron_process_log';
import { CronProcessLogStatus } from '#contracts/enums/cron';

class CronProcessLogService {
  public async start(
    processName: string,
    processId: string,
    meta: Record<string, unknown> = {},
  ): Promise<CronProcessLog> {
    return CronProcessLog.create({
      processName,
      processId,
      status: CronProcessLogStatus.RUNNING,
      meta,
      errorDetails: null,
    });
  }

  public async markSuccess(logId: string, meta: Record<string, unknown> = {}): Promise<void> {
    await CronProcessLog.updateOneBy(
      { id: logId },
      {
        status: CronProcessLogStatus.SUCCESS,
        meta,
      },
    );
  }

  public async markFailure(logId: string, error: unknown, meta: Record<string, unknown> = {}): Promise<void> {
    await CronProcessLog.updateOneBy(
      { id: logId },
      {
        status: CronProcessLogStatus.FAILED,
        meta,
        errorDetails: {
          message: error instanceof Error ? error.message : 'Unknown error',
        },
      },
    );
  }
}

export default new CronProcessLogService();
