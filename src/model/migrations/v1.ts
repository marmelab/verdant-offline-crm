import v1Schema, {
  MigrationTypes as V1Types,
} from "../verdant/schemaVersions/v1.js";
import { createMigration } from "@verdant-web/store";

export default createMigration<V1Types>(v1Schema, async ({ mutations }) => {
  // Seed companies
  const acmeCorp = await mutations.companies.put({
    name: "Acme Corporation",
    industry: "Technology",
    address: "123 Tech Street, San Francisco, CA",
  });

  const globalSolutions = await mutations.companies.put({
    name: "Global Solutions Inc",
    industry: "Consulting",
    address: "456 Business Ave, New York, NY",
  });

  const innovationLabs = await mutations.companies.put({
    name: "Innovation Labs",
    industry: "Research",
    address: "789 Science Blvd, Boston, MA",
  });

  // Seed contacts
  const johnDoe = await mutations.contacts.put({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@acme.com",
    phone: "+1-555-0101",
    companyId: acmeCorp.id,
  });

  await mutations.contacts.put({
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@acme.com",
    phone: "+1-555-0102",
    companyId: acmeCorp.id,
  });

  const bobJohnson = await mutations.contacts.put({
    firstName: "Bob",
    lastName: "Johnson",
    email: "bob.johnson@global.com",
    phone: "+1-555-0201",
    companyId: globalSolutions.id,
  });

  await mutations.contacts.put({
    firstName: "Alice",
    lastName: "Williams",
    email: "alice.williams@global.com",
    phone: "+1-555-0202",
    companyId: globalSolutions.id,
  });

  await mutations.contacts.put({
    firstName: "Charlie",
    lastName: "Brown",
    email: "charlie.brown@innovation.com",
    phone: "+1-555-0301",
    companyId: innovationLabs.id,
  });

  await mutations.contacts.put({
    firstName: "Diana",
    lastName: "Martinez",
    email: "diana.martinez@innovation.com",
    companyId: innovationLabs.id,
  });

  await mutations.contacts.put({
    firstName: "Eve",
    lastName: "Taylor",
    email: "eve.taylor@freelance.com",
    phone: "+1-555-0401",
  });

  await mutations.contacts.put({
    firstName: "Frank",
    lastName: "Anderson",
    email: "frank.anderson@startup.io",
  });

  // Seed notes
  await mutations.notes.put({
    targetType: "contact",
    targetId: johnDoe.id,
    content: "Initial contact made. Very interested in our product.",
  });

  await mutations.notes.put({
    targetType: "contact",
    targetId: johnDoe.id,
    content: "Follow-up scheduled for next week.",
  });

  await mutations.notes.put({
    targetType: "contact",
    targetId: bobJohnson.id,
    content: "Sent proposal. Waiting for feedback.",
  });

  await mutations.notes.put({
    targetType: "company",
    targetId: acmeCorp.id,
    content: "Major client. Handle with priority.",
  });

  await mutations.notes.put({
    targetType: "company",
    targetId: globalSolutions.id,
    content: "Potential partnership opportunity discussed.",
  });
});
