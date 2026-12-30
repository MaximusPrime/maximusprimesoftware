import { localePath } from "../../i18n/utils";

export function vaultPath(path: string) {
  return localePath("/projects/primevault" + path, "tr");
}
