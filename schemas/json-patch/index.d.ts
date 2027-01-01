/* eslint-disable */

/**
 * A JSON Pointer path.
 */
export type Path = string;
export type JSONSchemaForJSONPatchFiles = (
  | {
      path: Path;
      /**
       * The operation to perform.
       */
      op: 'add' | 'replace' | 'test';
      /**
       * The value to add, replace or test.
       */
      value: unknown;
    }
  | {
      path: Path;
      /**
       * The operation to perform.
       */
      op: 'remove';
    }
  | {
      path: Path;
      /**
       * The operation to perform.
       */
      op: 'move' | 'copy';
      /**
       * A JSON Pointer path pointing to the location to move/copy from.
       */
      from: string;
    }
)[];
