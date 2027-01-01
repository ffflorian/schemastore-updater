/* eslint-disable */

export interface Samt {
  /**
   * Path to the source directory, defaults to ./src
   */
  source?: string;
  /**
   * The default repositories to use if no repository is specified for a plugin
   */
  repositories?: {
    /**
     * The url to the maven repository to use, defaults to https://repo.maven.apache.org/maven2
     */
    maven?: string;
  };
  plugins?: (
    /**
     * A local plugin, should most likely not be used in production
     */
    | {
        type: 'local';
        path: string;
      }
    /**
     * A maven plugin in POM-like notation, will be downloaded from the provided repository
     */
    | {
        type: 'maven';
        groupId: string;
        artifactId: string;
        version: string;
        repository?: string;
      }
    /**
     * A maven plugin in gradle-like notation, will be downloaded from the provided repository
     */
    | {
        type: 'gradle';
        dependency: string;
        repository?: string;
      }
  )[];
  /**
   * Which SAMT generators to use
   */
  generators?: {
    name: string;
    output?: string;
    options?: {
      [k: string]: string | undefined;
    };
  }[];
}
