declare module 'react-native-sqlite-storage' {
  export type ResultSet = {
    rowsAffected: number;
    insertId?: number;
    rows: {
      length: number;
      item(index: number): unknown;
      raw?: () => unknown[];
    };
  };

  export type SQLiteDatabase = {
    executeSql(sql: string, params?: unknown[]): Promise<[ResultSet]>;
    close(): Promise<void>;
  };

  type SQLiteStatic = {
    enablePromise(enabled: boolean): void;
    openDatabase(options: {
      name: string;
      location?: string;
    }): Promise<SQLiteDatabase>;
  };

  const SQLite: SQLiteStatic;
  export default SQLite;
}

declare module 'react-native-foreground-service' {
  type NotificationConfig = {
    id: number;
    title: string;
    message: string;
    icon?: string;
    visibility?: 'private' | 'public' | 'secret';
    importance?: 'none' | 'min' | 'low' | 'default' | 'high' | 'max';
    number?: string;
    button?: boolean;
  };

  type TaskConfig = {
    taskName: string;
    delay: number;
    loopDelay?: number;
    onLoop?: boolean;
  };

  export default class ForegroundService {
    static registerForegroundTask(
      taskName: string,
      task: (data?: unknown) => Promise<unknown>,
    ): void;
    static startService(config: NotificationConfig): Promise<void>;
    static updateNotification(config: NotificationConfig): Promise<void>;
    static cancelNotification(id: number): Promise<void>;
    static stopService(): Promise<void>;
    static stopServiceAll(): Promise<void>;
    static runTask(config: TaskConfig): Promise<void>;
    static isRunning(): Promise<number>;
  }
}
