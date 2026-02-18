export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  companyId?: string;
  createdAt: string;
}

export interface Company {
  id: string;
  name: string;
  industry?: string;
  address?: string;
  createdAt: string;
}

export interface Note {
  id: string;
  targetType: "contact" | "company";
  targetId: string;
  content: string;
  createdAt: string;
}
