export type Specification = {
    value: string;
  };
  
  export type Item = {
    item_name: string;
    make: string;
    model: string;
    category: string;
    price: string;
    quantity: string;
    currency: string;
    specifications: Specification[];
  };
  
  export type ItemField = Exclude<keyof Item, "specifications">;
  
  export type ItemsJSON = {
    project_name: string;
    date: string;
    vendor_name: string;
    item_name: string;
    make: string;
    model: string;
    category: string;
    price: number;
    quantity: number;
    currency: string;
  }[];
  
  export type SpecificationsJSON = {
    item_name: string;
    specification: string;
  }[];
  