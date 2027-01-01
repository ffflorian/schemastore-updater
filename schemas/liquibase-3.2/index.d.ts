/* eslint-disable */

/**
 * Specifies logical expression of database type(s) on which the change must be applied. Valid database type names are listed on the supported databases page. It can be a comma-separated list of multiple databases or you can also specify that a change is not applicable to a particular database type by prefixing with !. The keywords all and none are also available.
 */
export type Dbms = string;
/**
 * Preconditions are changelog or changeset tags which control the execution of an update based on the state of the database.
 */
export type PreConditions = {
  /**
   * Provides a custom message to output when preconditions fail. Since 2.0
   *
   * @default ""
   */
  onFailMessage?: string;
  /**
   * Provides a custom message to output when preconditions fail. Since 2.0
   *
   * @default ""
   */
  onErrorMessage?: string;
  /**
   * Controls what happens if the preconditions check fails.
   *
   * @default "HALT"
   */
  onFail?: /**
   * Halts the execution of the entire changelog (default). HALT can be put outside a changeset (e.g. at the beginning of the changelog).
   */
  (
    | 'HALT'
    /**
     * Skips over the changeset. Execution of the changeset will be attempted again on the next update. Continues with the changelog.
     */
    | 'CONTINUE'
    /**
     * Skips over the changeset but mark it as executed. Continues with the changelog.
     */
    | 'MARK_RAN'
    /**
     * Sends a warning and continues executing the changeset / changelog as normal. WARN can be put outside a changeset (e.g. at the beginning of the changelog).
     */
    | 'WARN'
  ) &
    string;
  /**
   * Controls what happens if there is an error checking whether the precondition passed or not.
   *
   * @default "HALT"
   */
  onError?: /**
   * Halts the execution of the entire changelog (default). HALT can be put outside a changeset (e.g. at the beginning of the changelog).
   */
  (
    | 'HALT'
    /**
     * Skips over the changeset. Execution of the changeset will be attempted again on the next update. Continues with the changelog.
     */
    | 'CONTINUE'
    /**
     * Skips over the changeset but mark it as executed. Continues with the changelog.
     */
    | 'MARK_RAN'
    /**
     * Sends a warning and continues executing the changeset / changelog as normal. WARN can be put outside a changeset (e.g. at the beginning of the changelog).
     */
    | 'WARN'
  ) &
    string;
  /**
   * Controls what to do in the updateSQL mode. Since 1.9.5
   *
   * @default "IGNORE"
   */
  onSqlOutput?: /**
   * Runs the changeset in the updateSQL mode.
   */
  (
    | 'TEST'
    /**
     * Fails the preCondition in the updateSQL mode.
     */
    | 'FAIL'
    /**
     * Ignores the preCondition in the updateSQL mode (default).
     */
    | 'IGNORE'
  ) &
    string;
  /**
   * Defines if the database executed against matches the type specified.
   *
   * @default {}
   */
  dbms?: {
    /**
     * The type of database expected. Multiple dbms values can be specified using comma-separated values. (required)
     */
    type: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Defines if the database user executed under matches the username specified.
   *
   * @default {}
   */
  runningAs?: {
    /**
     * The database user script which is expected to run as. (required)
     */
    username: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Defines if the specified changeset has already been executed.
   *
   * @default {}
   */
  changeSetExecuted?: {
    /**
     * The changeset id. (required)
     */
    id: string;
    /**
     * The changeset author. (required)
     */
    author: string;
    /**
     * The file name (including classpath relative path) of the changeset. (required)
     */
    changeLogFile: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Defines if the specified column exists in the database.
   *
   * @default {}
   */
  columnExists?: {
    /**
     * The name of the table's schema.
     */
    schemaName?: string;
    /**
     * The name of the column's table. (required)
     */
    tableName: string;
    /**
     * The name of the column. (required)
     */
    columnName: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Defines if the specified table exists in the database.
   *
   * @default {}
   */
  tableExists?: {
    /**
     * The name of the table's schema.
     */
    schemaName?: string;
    /**
     * The name of the table. (required)
     */
    tableName: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Defines if the specified view exists in the database.
   *
   * @default {}
   */
  viewExists?: {
    /**
     * The name of the view's schema.
     */
    schemaName?: string;
    /**
     * The name of the view. (required)
     */
    viewName: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Defines if the specified foreign key exists in the database.
   *
   * @default {}
   */
  foreignKeyConstraintExists?: {
    /**
     * The name of the foreign key's schema.
     */
    schemaName?: string;
    /**
     * The name of the foreign key. (required)
     */
    foreignKeyName: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Defines if the specified index exists in the database. You can either specify the indexName attribute or tableName and columnName attributes.
   * Note: There are a few databases where the indexName is not unique, that's why both indexName and tableName can be used.
   *
   * @default {}
   */
  indexExists?: {
    /**
     * The name of the index's schema.
     */
    schemaName?: string;
    /**
     * The name of the index.
     */
    indexName?: string;
    /**
     * The name of the table.
     */
    tableName?: string;
    /**
     * The name of the column.
     */
    columnName?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Defines if the specified sequence exists in the database.
   *
   * @default {}
   */
  sequenceExists?: {
    /**
     * The name of the sequences' schema.
     */
    schemaName?: string;
    /**
     * The name of the sequence. (required)
     */
    sequenceName: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Defines if the specified primary key exists in the database.
   * (tableName or primaryKeyName is required)
   *
   * @default {}
   */
  primaryKeyExists?: {
    /**
     * The name of the primary key's schema.
     */
    schemaName?: string;
    /**
     * The name of the primary key.
     */
    primaryKeyName?: string;
    /**
     * The name of the table containing primary key.
     */
    tableName?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Executes an SQL string and checks the returned value. The SQL must return a single row with a single value.
   *
   * To check a number of rows, use the count SQL function.
   * To check for ranges of values, perform the check in the SQL and return a value that can be easily compared against.
   *
   * @default {}
   */
  sqlCheck?: {
    /**
     * The value to compare the SQL result to. (required)
     */
    expectedResult: number;
    sql?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Checks whether given changelog attribute is present. It fails if the value is not the same as given.
   *
   * @default {}
   */
  changeLogPropertyDefined?: {
    /**
     * The name of the property to check. (required)
     */
    property: string;
    /**
     * The required value for a given property.
     */
    value?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Can be created by adding a class that implements the liquibase.precondition.CustomPrecondition interface. Parameters on custom classes are set through reflection based on the <param> sub-tags. Pass parameters as strings to the custom precondition.
   *
   * The customPrecondition sub-tags:
   * param - the parameter to pass to the custom precondition.
   * name - the name of the parameter to set. (required)
   * value - a string value to set parameter to. (required)
   *
   * @default {}
   */
  customPrecondition?: {
    /**
     * The name of the custom precondition class. (required)
     */
    className: string;
    [k: string]: unknown | undefined;
  };
  /**
   * @default []
   */
  and?: PreConditions;
  /**
   * @default []
   */
  or?: PreConditions;
  /**
   * @default []
   */
  not?: PreConditions;
  [k: string]: unknown | undefined;
}[];
/**
 * The name of the catalog
 */
export type CatalogName = string;
/**
 * The name of the schema
 */
export type SchemaName = string;
/**
 * The name of the table
 */
export type TableName = string;
/**
 * The comments stored for the table/view/column
 */
export type Remarks = string;
/**
 * The column constraint and foreign key information. Setting the defaultValue attribute will specify a default value for the column. Setting the value attribute will set all rows existing to the specified value without modifying the column default.
 * See Information about the <column> tag section for more information.
 */
export type Columns = [
  {
    /**
     * @default {}
     */
    column?: Column;
    /**
     * @default {}
     */
    modifySql?: ModifySql;
    [k: string]: unknown | undefined;
  },
  ...{
    /**
     * @default {}
     */
    column?: Column;
    /**
     * @default {}
     */
    modifySql?: ModifySql;
    [k: string]: unknown | undefined;
  }[]
];
/**
 * Allows to define the 'where' condition(s) string
 */
export type Where = string;
export type WhereParams = {
  /**
   * @default {}
   */
  param?: {
    /**
     * @default ""
     */
    name?: string;
    /**
     * Value of the attribute.
     * Note: If not set, then the first valueXXX defined is used in the order they appear.
     *
     * @default ""
     */
    value?: string;
    /**
     * integer value of the attribute.
     *
     * @default ""
     */
    valueNumeric?: number;
    /**
     * boolean value of the attribute.
     *
     * @default ""
     */
    valueBoolean?: boolean;
    /**
     * Date and/or Time value to set the attribute to. The value shall be specified in one of the following forms: "YYYY-MM-DD", "hh:mm:ss" or "YYYY-MM-DDThh:mm:ss".
     *
     * @default ""
     */
    valueDate?: string;
    /**
     * A value that is returned from a function or procedure call. This attribute shall contain the function name to call.
     *
     * @default ""
     */
    valueComputed?: string;
    /**
     * Name of the sequence which next value is used
     *
     * @default ""
     */
    valueSequenceNext?: string;
    /**
     * Name of the sequence which current value is used
     *
     * @default ""
     */
    valueSequenceCurrent?: string;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}[];
export type Changes = {
  /**
   * @default {}
   */
  tagDatabase?: TagDatabase;
  /**
   * @default {}
   */
  createTable?: CreateTable;
  /**
   * @default {}
   */
  dropTable?: DropTable;
  /**
   * @default {}
   */
  createView?: CreateView;
  /**
   * @default {}
   */
  renameView?: RenameView;
  /**
   * @default {}
   */
  dropView?: DropView;
  /**
   * @default {}
   */
  empty?: Empty;
  /**
   * @default {}
   */
  insert?: Insert;
  /**
   * @default {}
   */
  addColumn?: AddColumn;
  /**
   * @default {}
   */
  sql?: Sql;
  /**
   * @default {}
   */
  createProcedure?: CreateProcedure;
  /**
   * @default {}
   */
  dropProcedure?: DropProcedure;
  /**
   * @default {}
   */
  sqlFile?: SqlFile;
  /**
   * @default {}
   */
  stop?: Stop;
  /**
   * @default {}
   */
  renameTable?: RenameTable;
  /**
   * @default {}
   */
  renameColumn?: RenameColumn;
  /**
   * @default {}
   */
  dropColumn?: DropColumn;
  /**
   * @default {}
   */
  mergeColumns?: MergeColumns;
  /**
   * @default {}
   */
  modifyDataType?: ModifyDataType;
  /**
   * @default {}
   */
  createSequence?: CreateSequence;
  /**
   * @default {}
   */
  alterSequence?: AlterSequence;
  /**
   * @default {}
   */
  dropSequence?: DropSequence;
  /**
   * @default {}
   */
  renameSequence?: RenameSequence;
  /**
   * @default {}
   */
  createIndex?: CreateIndex;
  /**
   * @default {}
   */
  dropIndex?: DropIndex;
  /**
   * @default {}
   */
  addNotNullConstraint?: AddNotNullConstraint;
  /**
   * @default {}
   */
  dropNotNullConstraint?: DropNotNullConstraint;
  /**
   * @default {}
   */
  addForeignKeyConstraint?: AddForeignKeyConstraint;
  /**
   * @default {}
   */
  dropForeignKeyConstraint?: DropForeignKeyConstraint;
  /**
   * @default {}
   */
  dropAllForeignKeyConstraints?: DropAllForeignKeyConstraints;
  /**
   * @default {}
   */
  addPrimaryKey?: AddPrimaryKey;
  /**
   * @default {}
   */
  dropPrimaryKey?: DropPrimaryKey;
  /**
   * @default {}
   */
  addLookupTable?: AddLookupTable;
  /**
   * @default {}
   */
  addAutoIncrement?: AddAutoIncrement;
  /**
   * @default {}
   */
  addDefaultValue?: AddDefaultValue;
  /**
   * @default {}
   */
  dropDefaultValue?: DropDefaultValue;
  /**
   * @default {}
   */
  addUniqueConstraint?: AddUniqueConstraint;
  /**
   * @default {}
   */
  dropUniqueConstraint?: DropUniqueConstraint;
  /**
   * @default {}
   */
  setTableRemarks?: SetTableRemarks;
  /**
   * @default {}
   */
  setColumnRemarks?: SetColumnRemarks;
  /**
   * @default {}
   */
  customChange?: CustomChange;
  /**
   * @default {}
   */
  update?: Update;
  /**
   * @default {}
   */
  delete?: Delete;
  /**
   * @default {}
   */
  loadData?: LoadData;
  /**
   * @default {}
   */
  loadUpdateData?: LoadUpdateData;
  /**
   * @default {}
   */
  executeCommand?: ExecuteCommand;
  /**
   * @default {}
   */
  output?: Output;
  /**
   * @default {}
   */
  modifySql?: ModifySql;
  [k: string]: unknown | undefined;
}[];

export interface Liquibase32 {
  /**
   * The root of all Liquibase changes is the changelog file. Liquibase uses a changelog to sequentially list all changes made to your database. Think of it as a ledger. It is a file that contains a record of all your database changes (changesets). Liquibase uses this changelog record to audit your database and execute any changes that are not yet applied to your database.
   *
   * @default []
   */
  databaseChangeLog: {
    /**
     * Overrides the file name and path when creating the unique identifier of changesets. It is required when you want to move or rename changelogs.
     *
     * @default ""
     */
    logicalFilePath?: string;
    /**
     * @default ""
     */
    context?: string;
    /**
     * Controls how object names are quoted in the generated SQL or used in calls to the database. The names of objects are used differently in databases. For example, Oracle converts everything to uppercase (unless quoted). There are three possible values. The default value is LEGACY.
     * LEGACY - the same behavior as in Liquibase 2.0
     * QUOTE_ALL_OBJECTS - every object gets quoted. For example: person becomes "person".
     * QUOTE_ONLY_RESERVED_WORDS - reserved keywords and invalid column names are quoted.
     *
     * @default ""
     */
    objectQuotingStrategy?: string;
    /**
     * Liquibase allows a dynamic substitution of properties in your changelog. The tokens to replace in your changelog are described using the ${property-name} syntax.
     *
     * @default {}
     */
    property?: {
      /**
       * The name of the file from which the properties should be loaded. It will create a property for all properties in the file. The content of the file must follow the java properties file format.
       *
       * @default ""
       */
      file?: string;
      /**
       * The name of the parameter. Required if file is not set
       *
       * @default ""
       */
      name?: string;
      /**
       * The value of the property. Required if file is not set
       *
       * @default ""
       */
      value?: string;
      /**
       * @default ""
       */
      dbms?: Dbms;
      /**
       * Contexts in which the property is valid. Expected as a comma-separated list.
       *
       * @default ""
       */
      context?: string;
      /**
       * @default ""
       */
      labels?: string;
      /**
       * Boolean. Defines whether the property is global or limited to the actual DATABASECHANGELOG. It is given as true or false.
       *
       * @default true
       */
      global?: boolean;
      /**
       * @default ""
       */
      target?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * @default []
     */
    preConditions?: PreConditions;
    /**
     * The changeset tag is a unit of change that Liquibase executes on a database and which is used to group database Change Types together. A list of changes created by multiple changesets are tracked in a changelog.
     *
     * A changeset is uniquely tagged by both an author and an id attributes (author:id), as well as the changelog file path. The id tag is only used as an identifier, it does not direct the order that changes are run and does not have to be an integer. If you do not know or do not want to save the actual author, use a placeholder value such as UNKNOWN. To execute the changeset, you must include both author and id.
     *
     * @default {}
     */
    changeSet?: {
      /**
       * Specifies an alphanumeric identifier. Required
       *
       * @default ""
       */
      id: string;
      /**
       * Specifies the creator of the changeset. Required
       *
       * @default ""
       */
      author: string;
      /**
       * Controls whether a changeset is executed depending on runtime settings. Any string can be used for the context name and they are checked case-insensitively.
       *
       * @default ""
       */
      context?: string;
      /**
       * Controls whether a changeset is executed depending on runtime settings. Any string can be used for the label name and they are checked case-insensitively.
       *
       * @default ""
       */
      labels?: string;
      /**
       * @default ""
       */
      dbms?: Dbms;
      /**
       * Executes the changeset the first time and each time the changeset has been changed.
       *
       * @default false
       */
      runOnChange?: boolean;
      /**
       * Executes the changeset on every run, even if it has been run before.
       *
       * @default false
       */
      runAlways?: boolean;
      /**
       * Defines whether the migration will fail if an error occurs while executing the changeset. Default value is true.
       *
       * @default true
       */
      failOnError?: boolean;
      /**
       * @default ""
       */
      onValidationFail?: string;
      /**
       * Specifies whether the changeset can be ran as a single transaction (if possible). Default value is true.
       *
       * @default true
       */
      runInTransaction?: boolean;
      /**
       * Overrides the file name and path when creating the unique identifier of changesets. Required when moving or renaming changelog.
       *
       * @default ""
       */
      logicalFilePath?: string;
      /**
       * Controls how object names are quoted in the generated SQL or used in calls to the database. Different databases do different things to the names of objects. For example, Oracle converts everything to uppercase (unless quoted). There are three possible values. The default value is LEGACY.
       * LEGACY - the same behavior as in Liquibase 2.0
       * QUOTE_ALL_OBJECTS - every object gets quoted. For example: person becomes "person".
       * QUOTE_ONLY_RESERVED_WORDS - reserved keywords and invalid column names are quoted.
       *
       * @default ""
       */
      objectQuotingStrategy?: string;
      /**
       * Stores dates, versions, or any other string of value without using remarks (comments) attributes. Since 3.5
       *
       * @default ""
       */
      created?: string;
      /**
       * Overrides the order in the changelog from where the changeset with the runOrder="first|last" will be run. It is typically used when you want a changeset to be always executed after everything else but don't want to keep moving it to the end of the changelog. Setting the runOrder to last will automatically move it in the final changeset order.Since 3.5
       *
       * @default ""
       */
      runOrder?: string;
      /**
       * Ignores the changeset from the execution. Since 3.6
       *
       * @default false
       */
      ignore?: boolean;
      /**
       * @default ""
       */
      runWith?: string;
      /**
       * Adds a checksum that is considered valid for this changeset, regardless of what is stored in the database. It is primarily used when you need to change a changeset and don't want errors thrown on databases on which it has already been run (not a recommended procedure). Special value "1:any" will match to any checksum and will not execute the changeset on ANY change. Since 1.7
       */
      validCheckSum?: string[];
      /**
       * @default []
       */
      preConditions?: PreConditions;
      /**
       * Specifies the description of the changeset. XML comments will provide the same benefit. Future releases of Liquibase may be able to make use of <comment> tag comments to generate documentation.
       *
       * @default ""
       */
      comment?: string;
      /**
       * @default []
       */
      changes?: Changes;
      rollback?:
        /**
         * If you do not want to undo a change in a rollback mode, you can use an empty rollback tag.
         */
        | {
            [k: string]: never | undefined;
          }
        | Changes
        | string
        | {
            changeSetId: string;
            changeSetAuthor: string;
            changeSetPath?: string;
            [k: string]: unknown | undefined;
          };
      modifySql?: ModifySql[];
      [k: string]: unknown | undefined;
    };
    /**
     * The <include> tag is used within your master changelog to reference other changelogs.
     *
     * @default {}
     */
    include?: {
      /**
       * @default ""
       */
      id?: string;
      /**
       * @default ""
       */
      author?: string;
      /**
       * Name of the file you want to import required.
       *
       * @default ""
       */
      file?: string;
      /**
       * File path relative to the changelog file containing the element rather than to the classpath. Default: false
       *
       * @default false
       */
      relativeToChangelogFile?: boolean;
      /**
       * Appends a context (using an AND statement) to all contained changesets.
       *
       * @default ""
       */
      context?: string;
      /**
       * Appends a label to all contained changesets.
       *
       * @default ""
       */
      labels?: string;
      /**
       * @default ""
       */
      ignore?: string;
      /**
       * @default ""
       */
      created?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * The <includeAll> tag allows you to specify a directory that contains multiple changelog files. It is used within your master changelog file to call on the directory and include all .xml files as changelog files, and all .sql files as individual changes.
     *
     * @default {}
     */
    includeAll?: {
      /**
       * Name of the path you want to reference.
       *
       * @default ""
       */
      path?: string;
      /**
       * Controls what happens if the path listed does not exist or is an empty directory. Default: false. If set to true, the update will fail.
       *
       * @default false
       */
      errorIfMissingOrEmpty?: boolean;
      /**
       * File path relative to the changelog file containing the element rather than to the classpath. Default: false.
       *
       * @default false
       */
      relativeToChangelogFile?: boolean;
      /**
       * A string containing the name of the class you want to use for sorting.
       *
       * @default ""
       */
      resourceComparator?: string;
      /**
       * A class name that allows you to create custom filters.
       *
       * @default ""
       */
      filter?: string;
      /**
       * Appends a context (using an AND statement) to all contained changesets.
       *
       * @default ""
       */
      context?: string;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  }[];
  [k: string]: unknown | undefined;
}
/**
 * The tagDatabase Change Type applies a tag to the database for future update or rollback.
 */
export interface TagDatabase {
  /**
   * The tag to apply
   *
   * @default ""
   */
  tag: string;
  [k: string]: unknown | undefined;
}
/**
 * You can typically use the createTable Change Type when you want to create a table in your changelog file and then deploy it to your database. It can include columns and another values listed in this documentation.
 */
export interface CreateTable {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * The name of the tablespace in which the table is created
   *
   * @default ""
   */
  tablespace?: string;
  /**
   * @default ""
   */
  remarks?: Remarks;
  /**
   * @default []
   */
  columns: Columns;
  [k: string]: unknown | undefined;
}
export interface Column {
  /**
   * The name of the column.
   *
   * @default ""
   */
  name: string;
  /**
   * The attribute which is used if the value in name isn't actually a column name but a function. Since 3.3.0
   *
   * @default false
   */
  computed?: boolean;
  /**
   * The boolean attribute which allows you to specify that a column should be used in a descending order in the index if it is used in a createIndex command. Default value is false (in an ascending order) Since 3.4
   *
   * @default false
   */
  descending?: boolean;
  /**
   * The column data type.
   *
   * @default ""
   */
  type?: string;
  /**
   * The value for which to set the column. The value will be surrounded by quote marks and nested quote marks will be escaped.
   *
   * @default ""
   */
  value?: string;
  /**
   * The numeric value to set the column to. The value will not be escaped and will not be nested in quote marks.
   *
   * @default ""
   */
  valueNumeric?: number;
  /**
   * The boolean value to set the column to. The actual value string inserted will depend on the database implementation.
   *
   * @default ""
   */
  valueBoolean?: boolean;
  /**
   * The date and time value to set the column to. The value is specified in one of the following forms: YYYY-MM-DD, hh:mm:ss, or YYYY-MM-DDThh:mm:ss.
   *
   * @default ""
   */
  valueDate?: string;
  /**
   * The value that is returned from a function or procedure call. This attribute will contain the function to call.
   *
   * @default ""
   */
  valueComputed?: string;
  /**
   * The name of the sequence in which the current value is used.
   *
   * @default ""
   */
  valueSequenceCurrent?: string;
  /**
   * The name of the sequence in which the next value is used.
   *
   * @default ""
   */
  valueSequenceNext?: string;
  /**
   * The path to a file, whose contents will be written as a BLOB (i.e. chunk of binary data).
   *
   * The path to the changelog file location must be either absolute or relative. An example of an absolute path is: /usr/local/somefile.dat on Unix or c:\Directory\somefile.dat on Windows.
   *
   * @default ""
   */
  valueBlobFile?: string;
  /**
   * The path to a file, whose contents will be written as a CLOB (i.e. chunk of character data).
   * The path to the changelog file location must be either absolute or relative. An example of an absolute path is: /usr/local/somefile.dat on Unix or c:\Directory\somefile.dat on Windows.
   *
   * @default ""
   */
  valueClobFile?: string;
  /**
   * The default value for column.
   *
   * @default ""
   */
  defaultValue?: string;
  /**
   * The default numeric value for column.
   *
   * @default ""
   */
  defaultValueNumeric?: number;
  /**
   * The default date and time value for column. The value is specified in one of the following forms: YYYY-MM-DD, hh:mm:ss, or YYYY-MM-DDThh:mm:ss.
   *
   * @default ""
   */
  defaultValueDate?: string;
  /**
   * The default boolean value for column.
   *
   * @default false
   */
  defaultValueBoolean?: boolean;
  /**
   * The default value that is returned from a function or procedure call. This attribute will contain the function to call.
   *
   * @default ""
   */
  defaultValueComputed?: string;
  /**
   * @default ""
   */
  defaultValueSequenceCurrent?: string;
  /**
   * @default ""
   */
  defaultValueSequenceNext?: string;
  /**
   * @default ""
   */
  defaultValueConstraintName?: string;
  /**
   * The auto-increment column. Ignored on databases that do not support the autoincrement/identity functionality.
   *
   * @default false
   */
  autoIncrement?: boolean;
  /**
   * The value auto-increment start. Ignored on databases that do not support autoincrement/identity functionality.
   *
   * @default 0
   */
  startWith?: number;
  /**
   * The value of each step by auto-increment. Ignored on databases that do not support autoincrement/identity functionality.
   *
   * @default 0
   */
  incrementBy?: number;
  /**
   * @default ""
   */
  generationType?: string;
  /**
   * @default false
   */
  defaultOnNull?: boolean;
  /**
   * A short description of the column (column comment).
   *
   * @default ""
   */
  remarks?: string;
  /**
   * The name of the encoding (specified in java.nio.Charset javadoc, e.g. "UTF-8") of the CLOB file (specified in valueClobFile) contents.
   *
   * @default ""
   */
  encoding?: string;
  /**
   * The attribute that allows you to control where in the table column order the new column goes if it is used in an addColumn command. Only one of beforeColumn, afterColumn, or position is allowed. Since 3.1
   *
   * @default ""
   */
  beforeColumn?: string;
  /**
   * The attribute that allows you to control where in the table column order the new column goes if it is used in an addColumn command. Only one of beforeColumn, afterColumn, or position is allowed. Since 3.1
   *
   * @default ""
   */
  afterColumn?: string;
  /**
   * The attribute that allows you to control where in the table column order the new column goes if it is used in an addColumn command. Only one of beforeColumn, afterColumn, or position is allowed. Uses one based index. Since 3.1
   *
   * @default ""
   */
  position?: number;
  /**
   * Name of the column in the CSV file from which the value for the column will be taken if its different from the column name. Ignored if index is also defined.
   *
   * @default ""
   */
  header?: string;
  /**
   * Index of the column in the CSV file from which the value for the column will be taken.
   *
   * @default ""
   */
  index?: number;
  /**
   * Constraint definitions
   *
   * @default {}
   */
  constraints?: {
    /**
     * The attribute that defines whether the column is nullable.
     *
     * @default false
     */
    nullable?: boolean;
    /**
     * The not null constraint name.
     *
     * @default ""
     */
    notNullConstraintName?: string;
    /**
     * The attribute that defines whether the column is a primary key.
     *
     * @default false
     */
    primaryKey?: boolean;
    /**
     * The primary key name Since 1.6.
     *
     * @default ""
     */
    primaryKeyName?: string;
    /**
     * The tablespace to use for the defined primary key.
     *
     * @default ""
     */
    primaryKeyTablespace?: string;
    /**
     * The attribute that defines whether a unique clause should be applied.
     *
     * @default false
     */
    unique?: boolean;
    /**
     * The unique constraint name.
     *
     * @default ""
     */
    uniqueConstraintName?: string;
    /**
     * The foreign key definition.
     *
     * @default ""
     */
    references?: string;
    /**
     * The name of the catalog.
     *
     * @default ""
     */
    referencedTableCatalogName?: string;
    /**
     * The name of the schema.
     *
     * @default ""
     */
    referencedTableSchemaName?: string;
    /**
     * The name of the table.
     *
     * @default ""
     */
    referencedTableName?: string;
    /**
     * The name of the column.
     *
     * @default ""
     */
    referencedColumnNames?: string;
    /**
     * The foreign key name.
     *
     * @default ""
     */
    foreignKeyName?: string;
    /**
     * The attribute that sets delete cascade.
     *
     * @default false
     */
    deleteCascade?: boolean;
    /**
     * The attribute that defines whether constraints are deferrable.
     *
     * @default false
     */
    deferrable?: boolean;
    /**
     * The attribute that defines whether constraints are initially deferred.
     *
     * @default false
     */
    initiallyDeferred?: boolean;
    /**
     * The attribute that defines whether to validate the defined check constraint.
     *
     * @default ""
     */
    checkConstraint?: string;
    /**
     * The attribute that defines whether to validate the defined not null constraint.
     *
     * @default false
     */
    validateNullable?: boolean;
    /**
     * The attribute that defines whether to validate the defined unique constraint.
     *
     * @default false
     */
    validateUnique?: boolean;
    /**
     * The attribute that defines whether to validate the defined primary key constraint.
     *
     * @default false
     */
    validatePrimaryKey?: boolean;
    /**
     * The attribute that defines whether to validate the defined foreign key constraint.
     *
     * @default false
     */
    validateForeignKey?: boolean;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Although Liquibase supports most standard SQL statements with its Change Types, there are times when you need the generated SQL to be different. The following examples show how to change data types or add additional vendor-specific clauses such as ENGINE INNODB to CREATE TABLE statements. Since 1.9
 */
export interface ModifySql {
  /**
   * @default ""
   */
  dbms?: Dbms;
  /**
   * Specifies the list of Contexts in which to run the SQL modification. If you do not specify any context, every changeset will be applied. Since 2.0
   *
   * @default ""
   */
  context?: string;
  /**
   * @default ""
   */
  labels?: string;
  /**
   * Defines whether the SQL modification should be applied to rollback statements. The default value is false. Since 2.0
   *
   * @default false
   */
  applyToRollback?: boolean;
  /**
   * Adds SQL to the beginning of the statement.
   *
   * @default {}
   */
  prepend?: {
    value?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Adds SQL to the end of the statement.
   *
   * @default {}
   */
  append?: {
    value?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Replaces all instances of the text specified.
   *
   * @default {}
   */
  replace?: {
    replace?: string;
    with?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Replaces all instances of the regular expression specified.
   *
   * @default {}
   */
  regExpReplace?: {
    replace?: string;
    with?: string;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Drops an existing table from your database.
 */
export interface DropTable {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * Add the `CASCADE CONSTRAINTS` to the statement
   *
   * @default false
   */
  cascadeConstraints?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Creates a new database view.
 */
export interface CreateView {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * Name of the view to create
   *
   * @default ""
   */
  viewName?: string;
  /**
   * @default ""
   */
  remarks?: Remarks;
  /**
   * Use 'create or replace' syntax
   *
   * @default false
   */
  replaceIfExists?: boolean;
  /**
   * Set to true if selectQuery is the entire view definition. False if the CREATE VIEW header should be added.
   *
   * @default false
   */
  fullDefinition?: boolean;
  /**
   * Path to file containing view definition
   *
   * @default ""
   */
  path?: string;
  /**
   * Encoding used in the file defined in the `path` attribute
   *
   * @default ""
   */
  encoding?: string;
  /**
   * Whether the file path relative to the root changelog file rather than to the classpath.
   *
   * @default false
   */
  relativeToChangelogFile?: boolean;
  /**
   * SQL for generating the view
   *
   * @default ""
   */
  selectQuery?: string;
  [k: string]: unknown | undefined;
}
export interface RenameView {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * Name of the view to rename
   *
   * @default ""
   */
  oldViewName: string;
  /**
   * Name to rename the view to
   *
   * @default ""
   */
  newViewName: string;
  [k: string]: unknown | undefined;
}
/**
 * Drops an existing view.
 */
export interface DropView {
  /**
   * Name of the view to drop
   *
   * @default ""
   */
  viewName: string;
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  [k: string]: unknown | undefined;
}
/**
 * empty
 */
export interface Empty {
  [k: string]: unknown | undefined;
}
/**
 * You can typically use the insert Change Type when you want to add and deploy the specific data or values to the existing table in your database. It can include columns and another attributes listed in this documentation.
 */
export interface Insert {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * @default ""
   */
  dbms?: Dbms;
  /**
   * @default []
   */
  columns?: Columns;
  [k: string]: unknown | undefined;
}
/**
 * You can typically use the addColumn Change Type when you want to add a new column and deploy it to the table in your database.
 */
export interface AddColumn {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * @default []
   */
  columns: Columns;
  [k: string]: unknown | undefined;
}
/**
 * It is useful for complex changes that aren't supported through Liquibase's automated Change Types and to work around bugs and limitations of Liquibase. The SQL contained in the <SQL> Change Type can be multi-line.
 */
export interface Sql {
  /**
   * Set to true to remove any comments in the SQL before executing, otherwise false.
   *
   * @default false
   */
  stripComments?: boolean;
  /**
   * Set to false to not have Liquibase split statements on ;'s and GO's. Defaults to true if not set
   *
   * @default false
   */
  splitStatements?: boolean;
  /**
   * Indicates the end of the SQL statement and prevents incomplete SQL statements from being processed when the SQL files contain statements referencing a ; which Liquibase treats as the default end delimiter. You can use the endDelimiter when the changeset contains SQL to create a stored procedure or function that contains the default ; end delimiter to separate the statements inside the procedure.
   * For more information, see The endDelimiter SQL attribute.
   *
   * @default ""
   */
  endDelimiter?: string;
  /**
   * @default ""
   */
  dbms?: Dbms;
  /**
   * @default ""
   */
  comment?: string;
  /**
   * Specifies the SQL to execute
   *
   * @default ""
   */
  sql: string;
  [k: string]: unknown | undefined;
}
/**
 * The createProcedure Change Type defines the definition for a stored procedure. This Change Type is better to use for creating procedures than the raw SQL command because it will not attempt to strip comments or break up lines.
 *
 * Often times it is best to use the CREATE OR REPLACE syntax along with setting runOnChange='true' on the enclosing changeset tag. That way if you need to make a change to your procedure, you can change your existing code rather than creating a new REPLACE PROCEDURE call. The advantage to this approach is that it keeps your changelog smaller and allows you to more easily see what has changed in your procedure code through your source control system's diff command.
 */
export interface CreateProcedure {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * The SQL creating the procedure. You need to define either this attribute or the path attribute. The procedureText attribute is not supported in the XML format; however, you can specify the procedure SQL within <createProcedure></<createProcedure> tags. See the XML example.
   *
   * @default ""
   */
  procedureText: string;
  /**
   * The name of the procedure. It is required if replaceIfExists= true
   *
   * @default ""
   */
  procedureName?: string;
  /**
   * The file containing the procedure text. Either this attribute or a nested procedure text is required.
   *
   * @default ""
   */
  path: string;
  /**
   * The encoding used in the file defined in the `path` attribute
   *
   * @default ""
   */
  encoding?: string;
  /**
   * Defines whether the file path is relative to the root changelog file rather than to the classpath.
   *
   * @default false
   */
  relativeToChangelogFile?: boolean;
  /**
   * @default ""
   */
  dbms?: Dbms;
  /**
   * If the stored procedure defined by procedureName already exits, alter it instead of creating it.
   *
   * @default ""
   */
  replaceIfExists?: boolean;
  /**
   * The comments you can specify in the changeset.
   *
   * @default ""
   */
  comments?: string;
  [k: string]: unknown | undefined;
}
/**
 * Drops an existing procedure
 */
export interface DropProcedure {
  /**
   * Name of the stored procedure to drop
   *
   * @default ""
   */
  procedureName: string;
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  [k: string]: unknown | undefined;
}
/**
 * The <sqlFile> Change Type is useful for complex changes that are not supported through Liquibase automated Change Types such as stored procedures. The SQL contained in the <sqlFile> Change Type can be multi-line.
 */
export interface SqlFile {
  /**
   * Specifies the file path of the SQL file to load.
   *
   * @default ""
   */
  path: string;
  /**
   * Set to true to remove any comments in the SQL before executing, otherwise false.
   *
   * @default false
   */
  stripComments?: boolean;
  /**
   * Set to false to not have Liquibase split statements on ;'s and GO's. Defaults to true if not set.
   *
   * @default false
   */
  splitStatements?: boolean;
  /**
   * Specifies encoding used in the file defined in the `path` attribute.
   *
   * @default ""
   */
  encoding?: string;
  /**
   * Indicates the end of the SQL statement and prevents incomplete SQL statements from being processed when the SQL files contain statements referencing a ; which Liquibase treats as the default end delimiter. You can use the endDelimiter when the changeset contains SQL to create a stored procedure or function that contains the default ; end delimiter to separate the statements inside the procedure.
   * For more information, see The endDelimiter SQL attribute.
   *
   * @default ""
   */
  endDelimiter?: string;
  /**
   * Indicates whether the file path is relative to the root changelog file rather than to the classpath.
   *
   * @default false
   */
  relativeToChangelogFile?: boolean;
  /**
   * @default ""
   */
  dbms?: Dbms;
  /**
   * @default ""
   */
  comment?: string;
  [k: string]: unknown | undefined;
}
/**
 * Stops Liquibase execution with a message. Mainly useful for debugging and stepping through a changelog
 */
export interface Stop {
  /**
   * Message to output when execution stops
   *
   * @default ""
   */
  message?: string;
  [k: string]: unknown | undefined;
}
/**
 * Renames an existing table.
 */
export interface RenameTable {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * Name of the table to rename
   *
   * @default ""
   */
  oldTableName: string;
  /**
   * New name for the table
   *
   * @default ""
   */
  newTableName: string;
  [k: string]: unknown | undefined;
}
/**
 * Renames an existing column.
 */
export interface RenameColumn {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * Name of the existing column to rename
   *
   * @default ""
   */
  oldColumnName: string;
  /**
   * Name to rename the column to
   *
   * @default ""
   */
  newColumnName: string;
  /**
   * Data type of the column
   *
   * @default ""
   */
  columnDataType?: string;
  /**
   * Remarks of the column
   *
   * @default ""
   */
  remarks?: string;
  [k: string]: unknown | undefined;
}
/**
 * Drops an existing column(s).
 *
 * To drop a single column, use the simple form of this element where the tableName and columnName are specified as attributes. To drop several columns, specify the tableName as an attribute, and then specify a set of nested <column> tags. If nested <column> tags are present, the columnName attribute will be ignored.
 */
export interface DropColumn {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * Name of the column to drop, if dropping a single column. Ignored if nested 'column's are defined
   *
   * @default ""
   */
  columnName?: string;
  /**
   * @default []
   */
  columns?: Columns;
  [k: string]: unknown | undefined;
}
/**
 * The mergeColumns Change Type concatenates the values in two columns and joins them with a string. The Change Type stores the resulting value in a new column.
 * You can typically use the mergeColumns Change Type when you want to combine the values from two columns into one.
 */
export interface MergeColumns {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * The name of the column containing the first half of the data
   *
   * @default ""
   */
  column1Name: string;
  /**
   * The string to place between the values from column1 and column2 (may be empty)
   *
   * @default ""
   */
  joinString?: string;
  /**
   * The name of the column containing the second half of the data
   *
   * @default ""
   */
  column2Name: string;
  /**
   * The name of the column to create
   *
   * @default ""
   */
  finalColumnName: string;
  /**
   * The data type of the column to create
   *
   * @default ""
   */
  finalColumnType: string;
  [k: string]: unknown | undefined;
}
/**
 * Allows you to modify data types.
 */
export interface ModifyDataType {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * Name of the column
   *
   * @default ""
   */
  columnName: string;
  /**
   * @default ""
   */
  newDataType: string;
  [k: string]: unknown | undefined;
}
/**
 * Creates a new database sequence.
 */
export interface CreateSequence {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * Name of the sequence to create
   *
   * @default ""
   */
  sequenceName: string;
  /**
   * The first sequence number to be generated.
   *
   * @default ""
   */
  startValue?: number;
  /**
   * Interval between sequence numbers
   *
   * @default ""
   */
  incrementBy?: number;
  /**
   * The maximum value of the sequence
   *
   * @default ""
   */
  maxValue?: number;
  /**
   * The minimum value of the sequence
   *
   * @default ""
   */
  minValue?: number;
  /**
   * Does the sequence need to be guaranteed to be generated in the order of request?
   *
   * @default ""
   */
  ordered?: boolean;
  /**
   * Number of values to fetch per query
   *
   * @default ""
   */
  cacheSize?: number;
  /**
   * Data type of the sequence
   *
   * @default ""
   */
  dataType?: string;
  /**
   * Can the sequence cycle when it hits the max value?
   *
   * @default ""
   */
  cycle?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Alters properties of an existing sequence.
 */
export interface AlterSequence {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * Name of the sequence to alter
   *
   * @default ""
   */
  sequenceName: string;
  /**
   * New amount the sequence should increment by
   *
   * @default ""
   */
  incrementBy?: number;
  /**
   * New maximum value for the sequence
   *
   * @default ""
   */
  maxValue?: number;
  /**
   * New minimum value for the sequence
   *
   * @default ""
   */
  minValue?: number;
  /**
   * Does the sequence need to be guaranteed to be generated in the order of request?
   *
   * @default ""
   */
  ordered?: boolean;
  /**
   * Change the cache size
   *
   * @default ""
   */
  cacheSize?: number;
  /**
   * Data type of the sequence
   *
   * @default ""
   */
  dataType?: string;
  /**
   * Can the sequence cycle when it hits the max value?
   *
   * @default ""
   */
  cycle?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Drops an existing sequence.
 */
export interface DropSequence {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * Name of the sequence to drop
   *
   * @default ""
   */
  sequenceName: string;
  [k: string]: unknown | undefined;
}
/**
 * Renames an existing sequence.
 */
export interface RenameSequence {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * Name of the sequence to rename
   *
   * @default ""
   */
  oldSequenceName: string;
  /**
   * New name for the sequence
   *
   * @default ""
   */
  newSequenceName: string;
  [k: string]: unknown | undefined;
}
/**
 * The createIndex Change Type creates an index on an existing column or a set of columns.
 */
export interface CreateIndex {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * The name of the index to create.
   *
   * @default ""
   */
  indexName?: string;
  /**
   * @default ""
   */
  associatedWith?: string;
  /**
   * The unique values in the index.
   *
   * @default false
   */
  unique?: boolean;
  /**
   * The attribute that creates a clustered index.
   *
   * @default false
   */
  clustered?: boolean;
  /**
   * The tablespace in which you create the index.
   *
   * @default ""
   */
  tablespace?: string;
  /**
   * @default {}
   */
  column?: Column;
  /**
   * @default []
   */
  columns?: Columns;
  [k: string]: unknown | undefined;
}
/**
 * The dropIndex Change Type drops an existing index on a column.
 */
export interface DropIndex {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName?: TableName;
  /**
   * The name of the index to drop.
   *
   * @default ""
   */
  indexName: string;
  /**
   * @default ""
   */
  associatedWith?: string;
  [k: string]: unknown | undefined;
}
/**
 * The addNotNullConstraint Change Type adds a NOT NULL constraint to an existing table.
 */
export interface AddNotNullConstraint {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * The name of the column for which to add the constraint.
   *
   * @default ""
   */
  columnName: string;
  /**
   * The value for which you can set all values that currently equal null in a column. If null values exist and if defaultNullValue is not set, the change will fail.
   *
   * @default ""
   */
  defaultNullValue?: string;
  /**
   * The current data type of the column.
   *
   * @default ""
   */
  columnDataType?: string;
  /**
   * The created constraint name (if database supports names for NOT NULL constraints).
   *
   * @default ""
   */
  constraintName?: string;
  /**
   * The attribute which is true if the NOT NULL constraint has 'ENABLE VALIDATE' set, or which is false if the NOT NULL constrain has 'ENABLE NOVALIDATE' set.
   *
   * @default false
   */
  validate?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Makes a column nullable.
 */
export interface DropNotNullConstraint {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * Name of the column to drop the constraint from
   *
   * @default ""
   */
  columnName: string;
  /**
   * Current data type of the column
   *
   * @default ""
   */
  columnDataType?: string;
  [k: string]: unknown | undefined;
}
/**
 * Adds a foreign key constraint to an existing column.
 */
export interface AddForeignKeyConstraint {
  /**
   * Catalog name of the base table
   *
   * @default ""
   */
  baseTableCatalogName?: string;
  /**
   * Schema name of the base table
   *
   * @default ""
   */
  baseTableSchemaName?: string;
  /**
   * Name of the table containing the column to constraint
   *
   * @default ""
   */
  baseTableName: string;
  /**
   * Name of column(s) to place the foreign key constraint on. Comma-separate if multiple
   *
   * @default ""
   */
  baseColumnNames: string;
  /**
   * Name of the new foreign key constraint
   *
   * @default ""
   */
  constraintName: string;
  /**
   * Schema name of the referenced table
   *
   * @default ""
   */
  referencedTableCatalogName?: string;
  /**
   * Schema name of the referenced table
   *
   * @default ""
   */
  referencedTableSchemaName?: string;
  /**
   * Name of the table the foreign key points to
   *
   * @default ""
   */
  referencedTableName: string;
  /**
   * Column(s) the foreign key points to. Comma-separate if multiple
   *
   * @default ""
   */
  referencedColumnNames: string;
  /**
   * Is the foreign key deferrable
   *
   * @default false
   */
  deferrable?: boolean;
  /**
   * Is the foreign key initially deferred
   *
   * @default false
   */
  initiallyDeferred?: boolean;
  /**
   * @default false
   */
  deleteCascade?: boolean;
  /**
   * ON DELETE functionality. Possible values: 'CASCADE', 'SET NULL', 'SET DEFAULT', 'RESTRICT', 'NO ACTION'
   *
   * @default ""
   */
  onDelete?: string;
  /**
   * ON UPDATE functionality. Possible values: 'CASCADE', 'SET NULL', 'SET DEFAULT', 'RESTRICT', 'NO ACTION'
   *
   * @default ""
   */
  onUpdate?: string;
  /**
   * @default false
   */
  referencesUniqueColumn?: boolean;
  /**
   * Shall be true if the foreign key should 'ENABLE VALIDATE' set, or false if the foreign key should 'ENABLE NOVALIDATE' set.
   *
   * @default false
   */
  validate?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Drops an existing foreign key.
 */
export interface DropForeignKeyConstraint {
  /**
   * @default ""
   */
  baseTableCatalogName?: string;
  /**
   * @default ""
   */
  baseTableSchemaName?: string;
  /**
   * Name of the table containing the column constrained by the foreign key
   *
   * @default ""
   */
  baseTableName: string;
  /**
   * Name of the foreign key constraint to drop
   *
   * @default ""
   */
  constraintName: string;
  [k: string]: unknown | undefined;
}
/**
 * Drops all foreign key constraints for a table.
 */
export interface DropAllForeignKeyConstraints {
  /**
   * Catalog name of the table containing columns constrained by foreign keys
   *
   * @default ""
   */
  baseTableCatalogName?: string;
  /**
   * Schema name of the table containing columns constrained by foreign keys
   *
   * @default ""
   */
  baseTableSchemaName?: string;
  /**
   * Name of the table containing columns constrained by foreign keys
   *
   * @default ""
   */
  baseTableName: string;
  [k: string]: unknown | undefined;
}
/**
 * Adds a primary key out of an existing column or set of columns.
 */
export interface AddPrimaryKey {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * Name of the column(s) to create the primary key on. Comma separated if multiple
   *
   * @default ""
   */
  columnNames: string;
  /**
   * Name of primary key constraint
   *
   * @default ""
   */
  constraintName?: string;
  /**
   * @default ""
   */
  tablespace?: string;
  /**
   * @default false
   */
  clustered?: boolean;
  /**
   * @default ""
   */
  forIndexCatalogName?: string;
  /**
   * @default ""
   */
  forIndexSchemaName?: string;
  /**
   * @default ""
   */
  forIndexName?: string;
  /**
   * This is true if the primary key has 'ENABLE VALIDATE' set, or false if the primary key has 'ENABLE NOVALIDATE' set.
   *
   * @default false
   */
  validate?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * The dropPrimaryKey Change Type drops an existing primary key in the table.
 */
export interface DropPrimaryKey {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * The name of the primary key.
   *
   * @default ""
   */
  constraintName?: string;
  /**
   * The index to drop.
   *
   * @default ""
   */
  dropIndex?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Creates a lookup table containing values stored in a column and creates a foreign key to the new table.
 */
export interface AddLookupTable {
  /**
   * @default ""
   */
  existingTableCatalogName?: string;
  /**
   * @default ""
   */
  existingTableSchemaName?: string;
  /**
   * Name of the table containing the data to extract
   *
   * @default ""
   */
  existingTableName: string;
  /**
   * Name of the column in the new table to create
   *
   * @default ""
   */
  existingColumnName: string;
  /**
   * @default ""
   */
  newTableCatalogName?: string;
  /**
   * @default ""
   */
  newTableSchemaName?: string;
  /**
   * Name of lookup table to create
   *
   * @default ""
   */
  newTableName: string;
  /**
   * Name of the column in the new table to create
   *
   * @default ""
   */
  newColumnName: string;
  /**
   * Data type of the new table column
   *
   * @default ""
   */
  newColumnDataType?: string;
  /**
   * Name of the foreign-key constraint to create between the existing table and the lookup table
   *
   * @default ""
   */
  constraintName?: string;
  [k: string]: unknown | undefined;
}
/**
 * Converts an existing column to be an auto-increment (a.k.a 'identity') column.
 */
export interface AddAutoIncrement {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * Name of the column
   *
   * @default ""
   */
  columnName: string;
  /**
   * When using generationType 'BY DEFAULT' then defaultOnNull = true allows the identity to be used if the identity column is referenced, but a value of NULL is specified.
   *
   * @default ""
   */
  defaultOnNull?: boolean;
  /**
   * Type of the generation in 'GENERATED %s AS IDENTITY'. ALWAYS | BY DEFAULT
   *
   * @default ""
   */
  generationType?: 'ALWAYS' | 'BY DEFAULT';
  /**
   * Current data type of the column to make auto-increment
   *
   * @default ""
   */
  columnDataType?: string;
  /**
   * Initial integer value of the increment
   *
   * @default 0
   */
  startWith?: number;
  /**
   * Integer value the increment increments at each call
   *
   * @default 0
   */
  incrementBy?: number;
  [k: string]: unknown | undefined;
}
/**
 * The addDefaultValue Change Type adds a default value to the database definition for the specified column.
 */
export interface AddDefaultValue {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * The name of the column for which to add a default value.
   *
   * @default ""
   */
  columnName: string;
  /**
   * The current data type of the column for which to add a default value.
   *
   * @default ""
   */
  columnDataType?: string;
  /**
   * The default value. Either this property or one of the other defaultValue* properties are required.
   *
   * @default ""
   */
  defaultValue?: string;
  /**
   * The attribute that sets the default value for a column of a numeric type. For example: integer, bigint, bigdecimal, and others.
   *
   * @default ""
   */
  defaultValueNumeric?: number;
  /**
   * The attribute that sets the default value for a column of a date type. For example: timestamp, datetime, date, and others.
   *
   * @default ""
   */
  defaultValueDate?: string;
  /**
   * The attribute that sets the default value for a column of a boolean type.
   *
   * @default ""
   */
  defaultValueBoolean?: boolean;
  /**
   * The attribute that sets the default value for a column using a function which returns value of the same type as the column has.
   *
   * @default ""
   */
  defaultValueComputed?: string;
  /**
   * The attribute that sets value for a specified column by using the value of the existing sequence. With every new input, the next value of the sequence will be taken.
   *
   * @default ""
   */
  defaultValueSequenceNext?: string;
  /**
   * The attribute that sets a unique name for default constraint used for a specific column. It works only along with any of defaultValue* attributes listed.
   *
   * @default ""
   */
  defaultValueConstraintName?: string;
  [k: string]: unknown | undefined;
}
/**
 * Removes the database default value for a column.
 */
export interface DropDefaultValue {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * Name of column to drop the default value from
   *
   * @default ""
   */
  columnName: string;
  /**
   * @default ""
   */
  columnDataType?: string;
  [k: string]: unknown | undefined;
}
/**
 * Adds a unique constraint to an existing column or set of columns.
 */
export interface AddUniqueConstraint {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * Name of the column(s) to create the unique constraint on. Comma separated if multiple
   *
   * @default ""
   */
  columnNames: string;
  /**
   * Name of the unique constraint
   *
   * @default ""
   */
  constraintName?: string;
  /**
   * 'Tablespace' to create the index in. Corresponds to file group in mssql
   *
   * @default ""
   */
  tablespace?: string;
  /**
   * True if this constraint is disabled, False otherwise
   *
   * @default false
   */
  disabled?: boolean;
  /**
   * True if this constraint is deferrable, False otherwise
   *
   * @default false
   */
  deferrable?: boolean;
  /**
   * True if this constraint is initially deferred, False otherwise
   *
   * @default false
   */
  initiallyDeferred?: boolean;
  /**
   * @default ""
   */
  forIndexCatalogName?: string;
  /**
   * @default ""
   */
  forIndexSchemaName?: string;
  /**
   * @default ""
   */
  forIndexName?: string;
  /**
   * Whether create a clustered index
   *
   * @default false
   */
  clustered?: boolean;
  /**
   * Should be true if the unique constraint shall 'ENABLE VALIDATE' set, or false if the 'ENABLE NOVALIDATE' shall.
   *
   * @default false
   */
  validate?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Drops an existing unique constraint.
 */
export interface DropUniqueConstraint {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * Name of unique constraint to drop
   *
   * @default ""
   */
  constraintName: string;
  /**
   * @default ""
   */
  uniqueColumns?: string;
  [k: string]: unknown | undefined;
}
/**
 * Sets remarks on a table.
 */
export interface SetTableRemarks {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * Comment to set on the table
   *
   * @default ""
   */
  remarks: string;
  [k: string]: unknown | undefined;
}
/**
 * The setColumnRemarks Change Type sets remarks on a column.
 */
export interface SetColumnRemarks {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * The name of the column
   *
   * @default ""
   */
  columnName: string;
  /**
   * The comment to set on the column
   *
   * @default ""
   */
  remarks: string;
  [k: string]: unknown | undefined;
}
/**
 * The customChange type creates a custom Change Type class.
 */
export interface CustomChange {
  /**
   * @default ""
   */
  class: string;
  [k: string]: unknown | undefined;
}
/**
 * You can typically use the update Change Type when you want to update a table in your changelog file and then deploy this update to your database. It can include columns and another values listed in this documentation.
 */
export interface Update {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * @default []
   */
  columns: Columns;
  /**
   * @default ""
   */
  where?: Where;
  /**
   * @default []
   */
  whereParams?: WhereParams;
  [k: string]: unknown | undefined;
}
/**
 * Deletes data from an existing table.
 */
export interface Delete {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * @default ""
   */
  where?: Where;
  /**
   * @default []
   */
  whereParams?: WhereParams;
  [k: string]: unknown | undefined;
}
/**
 * Loads data from a CSV file into an existing table when you add it to your changelog.
 */
export interface LoadData {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * CSV file to load.
   *
   * @default ""
   */
  file: string;
  /**
   * Whether the file path relative to the root changelog file rather than to the classpath.
   *
   * @default false
   */
  relativeToChangelogFile?: boolean;
  /**
   * Use prepared statements instead of insert statement strings if the database supports it.
   *
   * @default false
   */
  usePreparedStatements?: boolean;
  /**
   * Encoding of the CSV file (defaults to UTF-8).
   *
   * @default ""
   */
  encoding?: string;
  /**
   * Character separating the fields.
   *
   * @default ""
   */
  separator?: string;
  /**
   * The quote character for string fields containing the separator character.
   *
   * @default ""
   */
  quotchar?: string;
  /**
   * Lines starting with this are treated as comment and ignored.
   *
   * @default ""
   */
  commentLineStartsWith?: string;
  /**
   * @default {}
   */
  column?: Column;
  /**
   * @default []
   */
  columns?: Columns;
  [k: string]: unknown | undefined;
}
/**
 * Loads or updates data from a CSV file into an existing table. Differs from loadData by issuing a SQL batch that checks for the existence of a record. If found, the record is UPDATEd, else the record is INSERTed. Also, generates DELETE statements for a rollback.
 *
 * A value of NULL in a cell will be converted to a database NULL rather than the string 'NULL'
 */
export interface LoadUpdateData {
  /**
   * @default ""
   */
  catalogName?: CatalogName;
  /**
   * Lines starting with this are treated as comment and ignored.
   *
   * @default ""
   */
  commentLineStartsWith?: string;
  /**
   * @default ""
   */
  schemaName?: SchemaName;
  /**
   * @default ""
   */
  tableName: TableName;
  /**
   * CSV file to load
   *
   * @default ""
   */
  file: string;
  /**
   * Whether the file path relative to the root changelog file rather than to the classpath.
   *
   * @default false
   */
  relativeToChangelogFile?: boolean;
  /**
   * Encoding of the CSV file (defaults to UTF-8)
   *
   * @default ""
   */
  encoding?: string;
  /**
   * Comma delimited list of the columns for the primary key
   *
   * @default ""
   */
  primaryKey: string;
  /**
   * If true, records with no matching database record should be ignored
   *
   * @default ""
   */
  onlyUpdate?: boolean;
  /**
   * Character separating the fields.
   *
   * @default ""
   */
  separator?: string;
  /**
   * The quote character for string fields containing the separator character.
   *
   * @default ""
   */
  quotchar?: string;
  /**
   * Use prepared statements instead of insert statement strings if the DB supports it.
   *
   * @default ""
   */
  usePreparedStatements?: boolean;
  /**
   * @default {}
   */
  column?: Column;
  /**
   * @default []
   */
  columns?: Columns;
  [k: string]: unknown | undefined;
}
/**
 * The executeCommand Change Type executes a system command.
 */
export interface ExecuteCommand {
  /**
   * The name of the executable to run
   *
   * @default ""
   */
  executable: string;
  /**
   * The list of operating systems on which to execute the command (taken from the os.name Java system property)
   *
   * @default ""
   */
  os?: string;
  /**
   * The timeout value for executable to run
   *
   * @default ""
   */
  timeout?: string;
  /**
   * Arguments for the executable
   *
   * @default {}
   */
  arg?: {
    /**
     * The value of the attribute (for example: '-param')
     *
     * @default ""
     */
    value?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Arguments for the executable
   */
  args?: {
    /**
     * The value of the attribute (for example: '-param')
     *
     * @default ""
     */
    value?: string;
    [k: string]: unknown | undefined;
  }[];
  [k: string]: unknown | undefined;
}
/**
 * Logs a message and continues execution.
 */
export interface Output {
  /**
   * Message to output
   *
   * @default ""
   */
  message?: string;
  /**
   * Target for message. Possible values: STDOUT, STDERR, FATAL, WARN, INFO, DEBUG. Default value: STDERR
   *
   * @default "STDERR"
   */
  target?: 'STDOUT' | 'STDERR' | 'FATAL' | 'WARN' | 'INFO' | 'DEBUG';
  [k: string]: unknown | undefined;
}
