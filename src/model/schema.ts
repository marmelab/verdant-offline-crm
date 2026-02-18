import { schema as verdantSchema } from "@verdant-web/common";
import { contacts } from "./contact.ts";
import { companies } from "./companies.ts";
import { notes } from "./notes.ts";

export const schema = verdantSchema({
  version: 2,
  collections: {
    companies,
    contacts,
    notes,
  },
});
export default schema;
