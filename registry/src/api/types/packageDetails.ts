export interface Maintainer {
  name: string;
  email: string;
}

export interface PackageDetails {
  name: string;
  description: string;
  license: string;
  readme: string;
  author: Maintainer;
  maintainers: Maintainer[];
}
