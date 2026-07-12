class AppLogger {
  public async logObject(
    payload: Record<string, unknown>,
    message: string,
    level: 'info' | 'warn' | 'error' = 'info',
  ): Promise<void> {
    const logger = console[level] || console.log;
    logger(message, payload);
  }
}

export default new AppLogger();
