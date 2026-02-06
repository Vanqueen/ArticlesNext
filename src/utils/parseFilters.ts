// parseFilters.ts
import { Filters } from "@/types/facets";

const allowedKey = ["category", "tag", "level"];

export default function parseFilters(filters: string[]) {
  const length = filters.length;
  if (length % 2 !== 0) return null; // Invalid format

  const result: Filters = {};
  for (let i = 0; i < length; i += 2) {
    /**
     * On vérifie que l'index est pair (clé) et que la clé est autorisée avant de l'ajouter au résultat.
     */
    const key = supSpace(filters[i]);
    const value = supSpace(filters[i + 1]);

    if (!allowedKey.includes(key) || !value || !key) continue; // Invalid key

    result[key as keyof Filters] = decodeURIComponent(value);
  }
  console.log(result);
  return result;
}

// const supSpace = (param: string) => param.trim();
const supSpace = (param: string) => param.replace(/%20/g, " ");
