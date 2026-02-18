import { collection, schema } from "@verdant-web/common";
import { v4 as uuid } from "uuid";

export const notes = collection({
  name: "note",
  primaryKey: "id",
  fields: {
    id: schema.fields.string({ default: () => uuid() }),
    targetType: schema.fields.string(), // contact | company
    targetId: schema.fields.string(),
    content: schema.fields.string(),
    createdAt: schema.fields.string({
      default: () => new Date().toISOString(),
    }),
  },
  compounds: {
    target: {
      of: ["targetType", "targetId"],
    },
  },
});
