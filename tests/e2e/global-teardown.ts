import path from "node:path";
import { restaurarDevVars } from "./dev-vars-backup";

const root = path.resolve(import.meta.dirname, "../..");

export default async function globalTeardown() {
  restaurarDevVars(root);
}
