import type { PackageDetails } from "../types/packageDetails";

export async function getPackage(name: string): Promise<PackageDetails> {
  const res = await fetch(`https:/registry.npmjs.org/${name}`);

  if (!res.ok) {
    throw new Error("Failed to get package");
  }

  const data: PackageDetails = await res.json();

  return data;
}
