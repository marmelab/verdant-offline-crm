import { collection, schema } from "@verdant-web/common";
import { v4 as uuid } from "uuid";

export const companies = collection({
  name: "company",
  primaryKey: "id",
  fields: {
    id: schema.fields.string({ default: () => uuid() }),
    name: schema.fields.string(),
    industry: schema.fields.string({ nullable: true }),
    address: schema.fields.string({ nullable: true }),
    createdAt: schema.fields.string({
      default: () => new Date().toISOString(),
    }),
  },
});
