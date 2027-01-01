/* eslint-disable */

export type EventType = 'all' | 'changed' | 'added' | 'deleted';
export type StringOrArray = string | string[];

export interface JSONSchemaForTheGruntWatchTask {
  options?: Options;
  /**
   * One or more files to watch.
   */
  files?: StringOrArray | Target;
  /**
   * One or more tasks to run.
   */
  tasks?: StringOrArray | Target;
  [k: string]: Target | Options | StringOrArray | undefined;
}
/**
 * Watch task or target options.
 */
export interface Options {
  /**
   * Watch events that trigger the tasks.
   *
   * @default "all"
   */
  event?: EventType | EventType[];
  /**
   * Whether to spawn task runs in a child process.
   *
   * @default true
   */
  spawn?: boolean;
  /**
   * As files are modified this watch task will spawn tasks in child processes.
   *
   * @default false
   */
  interrupt?: boolean;
  /**
   * How long to wait before emitting events in succession for the same filepath and status. For example if your Gruntfile.js file was changed, a 'changed' event will only fire again after the given milliseconds.
   *
   * @default 500
   */
  debounceDelay?: number;
  /**
   * The interval is passed to 'fs.watchFile'. Since 'interval' is only used by 'fs.watchFile' and this watcher also uses 'fs.watch'; it is recommended to ignore this option.
   *
   * @default 100
   */
  interval?: number;
  /**
   * By default, if Gruntfile.js is being watched, then changes to it will trigger the watch task to restart, and reload the Gruntfile.js changes. When reload is set to true, changes to any of the watched files will trigger the watch task to restart. This is especially useful if your Gruntfile.js is dependent on other files.
   *
   * @default false
   */
  reload?: boolean;
  /**
   * This is only a task level option and cannot be configured per target. By default the watch task will duck punch grunt.fatal and grunt.warn to try and prevent them from exiting the watch process. If you don't want grunt.fatal and grunt.warn to be overridden set the forever option to false.
   *
   * @default true
   */
  forever?: boolean;
  /**
   * This option will trigger the run of each specified task at startup of the watcher.
   *
   * @default false
   */
  atBegin?: boolean;
  /**
   * If enabled a live reload server will be started with the watch task per target. Then after the indicated tasks have run, the live reload server will be triggered with the modified files.
   *
   * @default false
   */
  livereload?: boolean | number;
  /**
   * Ability to set the current working directory.
   */
  cwd?:
    | string
    | {
        [k: string]: unknown | undefined;
      };
  /**
   * Option to prevent the livereload if the executed tasks encountered an error. If set to  false , the livereload will only be triggered if all tasks completed successfully.
   *
   * @default true
   */
  livereloadOnError?: boolean;
  [k: string]: unknown | undefined;
}
export interface Target {
  /**
   * One or more files to watch.
   */
  files: StringOrArray;
  /**
   * One or more tasks to run.
   */
  tasks?: StringOrArray;
  options?: Options;
  [k: string]: unknown | undefined;
}
