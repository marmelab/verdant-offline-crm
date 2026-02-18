import { contactStorage, companyStorage, noteStorage } from "./storage";

export function seedData(): void {
  // Check if data already exists
  if (contactStorage.list().length > 0 || companyStorage.list().length > 0) {
    console.log("Data already seeded");
    return;
  }

  // Seed companies
  const companies = [
    companyStorage.create({
      name: "Acme Corporation",
      industry: "Technology",
      address: "123 Tech Street, San Francisco, CA",
    }),
    companyStorage.create({
      name: "Global Solutions Inc",
      industry: "Consulting",
      address: "456 Business Ave, New York, NY",
    }),
    companyStorage.create({
      name: "Innovation Labs",
      industry: "Research",
      address: "789 Science Blvd, Boston, MA",
    }),
  ];

  // Seed contacts
  contactStorage.create({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@acme.com",
    phone: "+1-555-0101",
    companyId: companies[0].id,
  });

  contactStorage.create({
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@acme.com",
    phone: "+1-555-0102",
    companyId: companies[0].id,
  });

  contactStorage.create({
    firstName: "Bob",
    lastName: "Johnson",
    email: "bob.johnson@global.com",
    phone: "+1-555-0201",
    companyId: companies[1].id,
  });

  contactStorage.create({
    firstName: "Alice",
    lastName: "Williams",
    email: "alice.williams@global.com",
    phone: "+1-555-0202",
    companyId: companies[1].id,
  });

  contactStorage.create({
    firstName: "Charlie",
    lastName: "Brown",
    email: "charlie.brown@innovation.com",
    phone: "+1-555-0301",
    companyId: companies[2].id,
  });

  contactStorage.create({
    firstName: "Diana",
    lastName: "Martinez",
    email: "diana.martinez@innovation.com",
    companyId: companies[2].id,
  });

  contactStorage.create({
    firstName: "Eve",
    lastName: "Taylor",
    email: "eve.taylor@freelance.com",
    phone: "+1-555-0401",
  });

  contactStorage.create({
    firstName: "Frank",
    lastName: "Anderson",
    email: "frank.anderson@startup.io",
  });

  // Seed notes
  const contacts = contactStorage.list();

  noteStorage.create({
    targetType: "contact",
    targetId: contacts[0].id,
    content: "Initial contact made. Very interested in our product.",
  });

  noteStorage.create({
    targetType: "contact",
    targetId: contacts[0].id,
    content: "Follow-up scheduled for next week.",
  });

  noteStorage.create({
    targetType: "contact",
    targetId: contacts[2].id,
    content: "Sent proposal. Waiting for feedback.",
  });

  noteStorage.create({
    targetType: "company",
    targetId: companies[0].id,
    content: "Major client. Handle with priority.",
  });

  noteStorage.create({
    targetType: "company",
    targetId: companies[1].id,
    content: "Potential partnership opportunity discussed.",
  });

  console.log("Sample data seeded successfully");
}
