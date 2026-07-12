import { BaseCommand } from '@adonisjs/core/ace';
import renewalService from '#services/renewal_service';

export default class RunRenewalReminderCron extends BaseCommand {
  public static commandName = 'renewal:reminder';

  public static description = 'Run renewal reminder cron process';

  public static options = {
    startApp: true,
  };

  public async run(): Promise<void> {
    await renewalService.runReminderCron();
    this.logger.success('Renewal reminder cron completed');
  }
}
