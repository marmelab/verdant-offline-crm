import type { Contact, Company, Note } from "../types";

const STORAGE_KEYS = {
  CONTACTS: "crm_contacts",
  COMPANIES: "crm_companies",
  NOTES: "crm_notes",
} as const;

// Generic storage functions
function getItems<T>(key: string): T[] {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return [];
  }
}

function setItems<T>(key: string, items: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch (error) {
    console.error(`Error writing to localStorage (${key}):`, error);
  }
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Contacts
export const contactStorage = {
  list: (): Contact[] => {
    return getItems<Contact>(STORAGE_KEYS.CONTACTS);
  },

  get: (id: string): Contact | undefined => {
    const contacts = getItems<Contact>(STORAGE_KEYS.CONTACTS);
    return contacts.find((c) => c.id === id);
  },

  create: (data: Omit<Contact, "id" | "createdAt">): Contact => {
    const contacts = getItems<Contact>(STORAGE_KEYS.CONTACTS);
    const newContact: Contact = {
      ...data,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setItems(STORAGE_KEYS.CONTACTS, [...contacts, newContact]);
    return newContact;
  },

  update: (
    id: string,
    data: Partial<Omit<Contact, "id" | "createdAt">>,
  ): Contact | undefined => {
    const contacts = getItems<Contact>(STORAGE_KEYS.CONTACTS);
    const index = contacts.findIndex((c) => c.id === id);
    if (index === -1) return undefined;

    const updatedContact = { ...contacts[index], ...data };
    contacts[index] = updatedContact;
    setItems(STORAGE_KEYS.CONTACTS, contacts);
    return updatedContact;
  },

  delete: (id: string): boolean => {
    const contacts = getItems<Contact>(STORAGE_KEYS.CONTACTS);
    const filtered = contacts.filter((c) => c.id !== id);
    if (filtered.length === contacts.length) return false;
    setItems(STORAGE_KEYS.CONTACTS, filtered);

    // Also delete related notes
    const notes = getItems<Note>(STORAGE_KEYS.NOTES);
    const filteredNotes = notes.filter(
      (n) => !(n.targetType === "contact" && n.targetId === id),
    );
    setItems(STORAGE_KEYS.NOTES, filteredNotes);

    return true;
  },

  getByCompany: (companyId: string): Contact[] => {
    const contacts = getItems<Contact>(STORAGE_KEYS.CONTACTS);
    return contacts.filter((c) => c.companyId === companyId);
  },
};

// Companies
export const companyStorage = {
  list: (): Company[] => {
    return getItems<Company>(STORAGE_KEYS.COMPANIES);
  },

  get: (id: string): Company | undefined => {
    const companies = getItems<Company>(STORAGE_KEYS.COMPANIES);
    return companies.find((c) => c.id === id);
  },

  create: (data: Omit<Company, "id" | "createdAt">): Company => {
    const companies = getItems<Company>(STORAGE_KEYS.COMPANIES);
    const newCompany: Company = {
      ...data,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setItems(STORAGE_KEYS.COMPANIES, [...companies, newCompany]);
    return newCompany;
  },

  update: (
    id: string,
    data: Partial<Omit<Company, "id" | "createdAt">>,
  ): Company | undefined => {
    const companies = getItems<Company>(STORAGE_KEYS.COMPANIES);
    const index = companies.findIndex((c) => c.id === id);
    if (index === -1) return undefined;

    const updatedCompany = { ...companies[index], ...data };
    companies[index] = updatedCompany;
    setItems(STORAGE_KEYS.COMPANIES, companies);
    return updatedCompany;
  },

  delete: (id: string): boolean => {
    const companies = getItems<Company>(STORAGE_KEYS.COMPANIES);
    const filtered = companies.filter((c) => c.id !== id);
    if (filtered.length === companies.length) return false;
    setItems(STORAGE_KEYS.COMPANIES, filtered);

    // Remove company reference from contacts
    const contacts = getItems<Contact>(STORAGE_KEYS.CONTACTS);
    const updatedContacts = contacts.map((c) =>
      c.companyId === id ? { ...c, companyId: undefined } : c,
    );
    setItems(STORAGE_KEYS.CONTACTS, updatedContacts);

    // Delete related notes
    const notes = getItems<Note>(STORAGE_KEYS.NOTES);
    const filteredNotes = notes.filter(
      (n) => !(n.targetType === "company" && n.targetId === id),
    );
    setItems(STORAGE_KEYS.NOTES, filteredNotes);

    return true;
  },
};

// Notes
export const noteStorage = {
  list: (): Note[] => {
    return getItems<Note>(STORAGE_KEYS.NOTES);
  },

  get: (id: string): Note | undefined => {
    const notes = getItems<Note>(STORAGE_KEYS.NOTES);
    return notes.find((n) => n.id === id);
  },

  create: (data: Omit<Note, "id" | "createdAt">): Note => {
    const notes = getItems<Note>(STORAGE_KEYS.NOTES);
    const newNote: Note = {
      ...data,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setItems(STORAGE_KEYS.NOTES, [...notes, newNote]);
    return newNote;
  },

  update: (
    id: string,
    data: Partial<Omit<Note, "id" | "createdAt" | "targetType" | "targetId">>,
  ): Note | undefined => {
    const notes = getItems<Note>(STORAGE_KEYS.NOTES);
    const index = notes.findIndex((n) => n.id === id);
    if (index === -1) return undefined;

    const updatedNote = { ...notes[index], ...data };
    notes[index] = updatedNote;
    setItems(STORAGE_KEYS.NOTES, notes);
    return updatedNote;
  },

  delete: (id: string): boolean => {
    const notes = getItems<Note>(STORAGE_KEYS.NOTES);
    const filtered = notes.filter((n) => n.id !== id);
    if (filtered.length === notes.length) return false;
    setItems(STORAGE_KEYS.NOTES, filtered);
    return true;
  },

  getByTarget: (
    targetType: "contact" | "company",
    targetId: string,
  ): Note[] => {
    const notes = getItems<Note>(STORAGE_KEYS.NOTES);
    return notes.filter(
      (n) => n.targetType === targetType && n.targetId === targetId,
    );
  },
};

// Clear all data
export function clearAllData(): void {
  localStorage.removeItem(STORAGE_KEYS.CONTACTS);
  localStorage.removeItem(STORAGE_KEYS.COMPANIES);
  localStorage.removeItem(STORAGE_KEYS.NOTES);
}
