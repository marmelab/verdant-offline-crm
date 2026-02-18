/** @generated - do not modify this file. */

// src/model/schema.ts
import { schema as verdantSchema } from "@verdant-web/common";

// src/model/contact.ts
import { collection, schema } from "@verdant-web/common";
import { v4 as uuid } from "uuid";
var contacts = collection({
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
      default: () => (/* @__PURE__ */ new Date()).toISOString()
    })
  },
  indexes: {
    companyId: {
      type: "string",
      compute: (contact) => contact.companyId
    }
  }
});

// src/model/companies.ts
import { collection as collection2, schema as schema2 } from "@verdant-web/common";
import { v4 as uuid2 } from "uuid";
var companies = collection2({
  name: "company",
  primaryKey: "id",
  fields: {
    id: schema2.fields.string({ default: () => uuid2() }),
    name: schema2.fields.string(),
    industry: schema2.fields.string({ nullable: true }),
    address: schema2.fields.string({ nullable: true }),
    createdAt: schema2.fields.string({
      default: () => (/* @__PURE__ */ new Date()).toISOString()
    })
  }
});

// src/model/notes.ts
import { collection as collection3, schema as schema3 } from "@verdant-web/common";
import { v4 as uuid3 } from "uuid";
var notes = collection3({
  name: "note",
  primaryKey: "id",
  fields: {
    id: schema3.fields.string({ default: () => uuid3() }),
    targetType: schema3.fields.string(),
    // contact | company
    targetId: schema3.fields.string(),
    content: schema3.fields.string(),
    createdAt: schema3.fields.string({
      default: () => (/* @__PURE__ */ new Date()).toISOString()
    })
  },
  compounds: {
    target: {
      of: ["targetType", "targetId"]
    }
  }
});

// src/model/schema.ts
var schema4 = verdantSchema({
  version: 3,
  collections: {
    companies,
    contacts,
    notes
  }
});
var schema_default = schema4;
export {
  schema_default as default,
  schema4 as schema
};
