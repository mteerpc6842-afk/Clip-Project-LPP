export type Specification = {
  spec_id?: number;
  item_id?: number;
  item_name?: string;
  value: string;
};

export type Item = {
  item_id?: number;
  item_name: string;
  user_center?: string;
  file_name?:string;
  make: string;
  model: string;
  category: string;
  price: string;
  quantity: string;
  currency: string;
  gst:string;
  specifications: Specification[];
};

export type ItemField = Exclude<keyof Item, "specifications">;

export type ItemsJSON = {
  item_id?: number;
  project_name: string;
  user_center?: string;
  date: string;
  vendor_name: string;
  file_name?:string;
  item_name: string;
  make: string;
  model: string;
  category: string;
  price: string;
  quantity: string;
  currency: string;
  gst:string
}[];

export type SpecificationsJSON = {
  spec_id?: number;
  item_id?: number;
  item_name?: string;
  specification: string;
}[];



