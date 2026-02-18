import { collection, schema } from "@verdant-web/common";
import { v4 as uuid } from "uuid";

export const contacts = collection({
  name: "contact",
  primaryKey: "id",
  fields: {
    id: schema.fields.string({ default: () => uuid() }),
    firstName: schema.fields.string(),
    lastName: schema.fields.string(),
    email: schema.fields.string(),
    phone: schema.fields.string({ nullable: true }),
    companyId: schema.fields.string({ nullable: true }),
    createdAt: schema.fields.string({
      default: () => new Date().toISOString(),
    }),
  },
  indexes: {
    companyId: {
      type: "string",
      compute: (contact) => contact.companyId,
    },
  },
});
