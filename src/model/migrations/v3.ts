import v2Schema, {
  MigrationTypes as V2Types,
} from "../verdant/schemaVersions/v2.js";
import v3Schema, {
  MigrationTypes as V3Types,
} from "../verdant/schemaVersions/v3.js";
import { createMigration } from "@verdant-web/store";

export default createMigration<V2Types, V3Types>(v2Schema, v3Schema);
