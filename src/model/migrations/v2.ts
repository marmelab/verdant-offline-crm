import v1Schema, {
  MigrationTypes as V1Types,
} from "../verdant/schemaVersions/v1.js";
import v2Schema, {
  MigrationTypes as V2Types,
} from "../verdant/schemaVersions/v2.js";
import { createMigration } from "@verdant-web/store";

export default createMigration<V1Types, V2Types>(v1Schema, v2Schema);
