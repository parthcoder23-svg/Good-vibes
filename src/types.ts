export interface ServiceItem {
  name: string;
  price: string;
}

export interface ServiceCategory {
  title: string;
  items: ServiceItem[];
  description?: string;
}

export interface BeautyPackage {
  name: string;
  price: string;
  includes: string[];
}
