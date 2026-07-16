import { client } from "@/model/client";

async function isBackendEmpty(): Promise<boolean> {
  const [contacts, companies] = await Promise.all([
    client.contacts.findAll().resolved,
    client.companies.findAll().resolved,
  ]);
  return contacts.length === 0 && companies.length === 0;
}

async function insertSeedData(): Promise<void> {
  const companies = await Promise.all([
    client.companies.put({
      name: "Acme Corporation",
      industry: "Technology",
      address: "123 Tech Street, San Francisco, CA",
    }),
    client.companies.put({
      name: "Global Solutions Inc",
      industry: "Consulting",
      address: "456 Business Ave, New York, NY",
    }),
    client.companies.put({
      name: "Innovation Labs",
      industry: "Research",
      address: "789 Science Blvd, Boston, MA",
    }),
  ]);

  const contacts = await Promise.all([
    client.contacts.put({
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@acme.com",
      phone: "+1-555-0101",
      companyId: companies[0].get("id"),
    }),
    client.contacts.put({
      firstName: "Jane",
      lastName: "Smith",
      email: "jane.smith@acme.com",
      phone: "+1-555-0102",
      companyId: companies[0].get("id"),
    }),
    client.contacts.put({
      firstName: "Bob",
      lastName: "Johnson",
      email: "bob.johnson@global.com",
      phone: "+1-555-0201",
      companyId: companies[1].get("id"),
    }),
    client.contacts.put({
      firstName: "Alice",
      lastName: "Williams",
      email: "alice.williams@global.com",
      phone: "+1-555-0202",
      companyId: companies[1].get("id"),
    }),
    client.contacts.put({
      firstName: "Charlie",
      lastName: "Brown",
      email: "charlie.brown@innovation.com",
      phone: "+1-555-0301",
      companyId: companies[2].get("id"),
    }),
    client.contacts.put({
      firstName: "Diana",
      lastName: "Martinez",
      email: "diana.martinez@innovation.com",
      companyId: companies[2].get("id"),
    }),
    client.contacts.put({
      firstName: "Eve",
      lastName: "Taylor",
      email: "eve.taylor@freelance.com",
      phone: "+1-555-0401",
    }),
    client.contacts.put({
      firstName: "Frank",
      lastName: "Anderson",
      email: "frank.anderson@startup.io",
    }),
  ]);

  await Promise.all([
    client.notes.put({
      targetType: "contact",
      targetId: contacts[0].get("id"),
      content: "Initial contact made. Very interested in our product.",
    }),
    client.notes.put({
      targetType: "contact",
      targetId: contacts[0].get("id"),
      content: "Follow-up scheduled for next week.",
    }),
    client.notes.put({
      targetType: "contact",
      targetId: contacts[2].get("id"),
      content: "Sent proposal. Waiting for feedback.",
    }),
    client.notes.put({
      targetType: "company",
      targetId: companies[0].get("id"),
      content: "Major client. Handle with priority.",
    }),
    client.notes.put({
      targetType: "company",
      targetId: companies[1].get("id"),
      content: "Potential partnership opportunity discussed.",
    }),
  ]);

  console.log("Sample data seeded successfully");
}

let seeded = false;

async function trySeed(): Promise<void> {
  if (seeded) return;
  seeded = true;

  if (!(await isBackendEmpty())) {
    console.log("Data already exists, skipping seed");
    return;
  }

  await insertSeedData();
}

/**
 * Seeds sample data, but only once we are sure the backend is empty.
 * Waits for the first successful sync so we never seed on top of data
 * that already lives on the server (which would create duplicates).
 */
export function seedData(): void {
  if (client.sync.hasSynced) {
    trySeed();
    return;
  }

  const unsubscribe = client.sync.subscribe("synced", () => {
    unsubscribe();
    trySeed();
  });
}
