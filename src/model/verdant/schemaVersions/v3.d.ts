import { StorageSchema } from "@verdant-web/common";
declare const schema: StorageSchema;
export default schema;

export type CompanySnapshot = {
  id: string;
  name: string;
  industry: string | null;
  address: string | null;
  createdAt: string;
};
export type CompanyInit = {
  id?: string;
  name: string;
  industry?: string | null;
  address?: string | null;
  createdAt?: string;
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
export type ContactInit = {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  companyId?: string | null;
  createdAt?: string;
};

export type NoteSnapshot = {
  id: string;
  targetType: string;
  targetId: string;
  content: string;
  createdAt: string;
};
export type NoteInit = {
  id?: string;
  targetType: string;
  targetId: string;
  content: string;
  createdAt?: string;
};

export type MigrationTypes = {
  companies: { init: CompanyInit; snapshot: CompanySnapshot };
  contacts: { init: ContactInit; snapshot: ContactSnapshot };
  notes: { init: NoteInit; snapshot: NoteSnapshot };
};
