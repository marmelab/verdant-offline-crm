/** Generated types for Verdant client */
import type {
  Client as BaseClient,
  ClientInitOptions as BaseClientInitOptions,
  CollectionQueries,
  StorageSchema,
  Migration,
} from "@verdant-web/store";
export * from "@verdant-web/store";

export class Client<Presence = any, Profile = any> {
  /** Collection access for Company. Load queries, put and delete documents. */
  readonly companies: CollectionQueries<Company, CompanyInit, CompanyFilter>;

  /** Collection access for Contact. Load queries, put and delete documents. */
  readonly contacts: CollectionQueries<Contact, ContactInit, ContactFilter>;

  /** Collection access for Note. Load queries, put and delete documents. */
  readonly notes: CollectionQueries<Note, NoteInit, NoteFilter>;

  /**
   * Turn on and off sync, or adjust the sync protocol and other settings.
   */
  sync: BaseClient<Presence, Profile>["sync"];
  /**
   * Access and manipulate the undo/redo stack. You can also
   * add custom undoable actions using addUndo, although the interface
   * for doing this is pretty mind-bending at the moment (sorry).
   */
  undoHistory: BaseClient<Presence, Profile>["undoHistory"];
  /**
   * The namespace used to construct this store.
   */
  namespace: BaseClient<Presence, Profile>["namespace"];
  /**
   * @deprecated - do not use this. For batching, use .batch instead.
   * Using methods on this property can cause data loss and corruption.
   */
  entities: BaseClient<Presence, Profile>["entities"];
  /**
   * Tools for batching operations so they are bundled together
   * in the undo/redo stack.
   */
  batch: BaseClient<Presence, Profile>["batch"];
  close: BaseClient<Presence, Profile>["close"];
  /**
   * Export a backup of a full library
   */
  export: BaseClient<Presence, Profile>["export"];
  /**
   * Import a full library from a backup. WARNING: this replaces
   * existing data with no option for restore.
   */
  import: BaseClient<Presence, Profile>["import"];
  /**
   * Subscribe to global store events
   */
  subscribe: BaseClient<Presence, Profile>["subscribe"];
  /**
   * Read stats about storage usage
   */
  stats: BaseClient<Presence, Profile>["stats"];
  /**
   * An interface for inspecting and manipulating active live queries.
   * Particularly, see .keepAlive and .dropKeepAlive for placing keep-alive
   * holds to keep query results in memory when unsubscribed.
   */
  queries: BaseClient<Presence, Profile>["queries"];

  /**
   * Get the local replica ID for this client instance.
   * Not generally useful for people besides me.
   */
  getReplicaId: BaseClient<Presence, Profile>["getReplicaId"];

  /**
   * Deletes all local data. If the client is connected to sync,
   * this will cause the client to re-sync all data from the server.
   * Use this very carefully, and only as a last resort.
   */
  __dangerous__resetLocal: BaseClient<
    Presence,
    Profile
  >["__dangerous__resetLocal"];

  /**
   * Export all data, then re-import it. This might resolve
   * some issues with the local database, but it should
   * only be done as a second-to-last resort. The last resort
   * would be __dangerous__resetLocal on Client, which
   * clears all local data.
   *
   * Unlike __dangerous__resetLocal, this method allows local-only
   * clients to recover data, whereas __dangerous__resetLocal only
   * lets networked clients recover from the server.
   */
  __dangerous__hardReset: () => Promise<void>;

  /**
   * Manually triggers storage rebasing. Follows normal
   * rebasing rules. Rebases already happen automatically
   * during normal operation, so you probably don't need this.
   */
  __manualRebase: () => Promise<void>;

  constructor(init: ClientInitOptions<Presence, Profile>);
}

export interface ClientInitOptions<Presence = any, Profile = any> extends Omit<
  BaseClientInitOptions<Presence, Profile>,
  "schema" | "migrations" | "oldSchemas"
> {
  /** WARNING: overriding the schema is dangerous and almost definitely not what you want. */
  schema?: StorageSchema;
  /** WARNING: overriding old schemas is dangerous and almost definitely not what you want. */
  oldSchemas?: StorageSchema[];
  /** WARNING: overriding the migrations is dangerous and almost definitely not what you want. */
  migrations?: Migration[];
}

import {
  ObjectEntity,
  ListEntity,
  EntityFile,
  EntityFileSnapshot,
} from "@verdant-web/store";

/** Generated types for Company */

export type Company = ObjectEntity<
  CompanyInit,
  CompanyDestructured,
  CompanySnapshot
>;
export type CompanyId = string;
export type CompanyName = string;
export type CompanyIndustry = string;
export type CompanyAddress = string;
export type CompanyCreatedAt = string;
export type CompanyInit = {
  id?: string;
  name: string;
  industry?: string | null;
  address?: string | null;
  createdAt?: string;
};

export type CompanyDestructured = {
  id: string;
  name: string;
  industry: string | null;
  address: string | null;
  createdAt: string;
};

export type CompanySnapshot = {
  id: string;
  name: string;
  industry: string | null;
  address: string | null;
  createdAt: string;
};

/** Index filters for Company **/

export type CompanyFilter = never;

/** Generated types for Contact */

export type Contact = ObjectEntity<
  ContactInit,
  ContactDestructured,
  ContactSnapshot
>;
export type ContactId = string;
export type ContactFirstName = string;
export type ContactLastName = string;
export type ContactEmail = string;
export type ContactPhone = string;
export type ContactCompanyId = string;
export type ContactCreatedAt = string;
export type ContactInit = {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  companyId?: string | null;
  createdAt?: string;
};

export type ContactDestructured = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  companyId: string | null;
  createdAt: string;
};

export type ContactSnapshot = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  companyId: string | null;
  createdAt: string;
};

/** Index filters for Contact **/

export interface ContactCompanyIdSortFilter {
  where: "companyId";
  order: "asc" | "desc";
}
export interface ContactCompanyIdMatchFilter {
  where: "companyId";
  equals: string;
  order?: "asc" | "desc";
}
export interface ContactCompanyIdRangeFilter {
  where: "companyId";
  gte?: string;
  gt?: string;
  lte?: string;
  lt?: string;
  order?: "asc" | "desc";
}
export interface ContactCompanyIdStartsWithFilter {
  where: "companyId";
  startsWith: string;
  order?: "asc" | "desc";
}
export type ContactFilter =
  | ContactCompanyIdSortFilter
  | ContactCompanyIdMatchFilter
  | ContactCompanyIdRangeFilter
  | ContactCompanyIdStartsWithFilter;

/** Generated types for Note */

export type Note = ObjectEntity<NoteInit, NoteDestructured, NoteSnapshot>;
export type NoteId = string;
export type NoteTargetType = string;
export type NoteTargetId = string;
export type NoteContent = string;
export type NoteCreatedAt = string;
export type NoteInit = {
  id?: string;
  targetType: string;
  targetId: string;
  content: string;
  createdAt?: string;
};

export type NoteDestructured = {
  id: string;
  targetType: string;
  targetId: string;
  content: string;
  createdAt: string;
};

export type NoteSnapshot = {
  id: string;
  targetType: string;
  targetId: string;
  content: string;
  createdAt: string;
};

/** Index filters for Note **/

export interface NoteTargetCompoundFilter {
  where: "target";
  match: {
    targetType: string;
    targetId?: string;
  };
  order?: "asc" | "desc";
}
export type NoteFilter = NoteTargetCompoundFilter;
