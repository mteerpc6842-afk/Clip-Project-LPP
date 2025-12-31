export type TableItem = {
  item_id: number; // added item_id
  project_name: string;
  vendor_name: string;
  date: string;
  item_name: string;
  make: string;
  model: string;
  category: string;
  price: number;
  quantity: string;
  currency: string;
  gst:number;
  specifications: {
    spec_id?: number;   // ✅ ADD THIS
    value: string;
  }[];
};

export type ResultItemsJSON = {
  item_id?: number;
  project_name: string;
  date: string;
  vendor_name: string;
  item_name: string;
  make: string;
  model: string;
  category: string;
  price: number;
  quantity: string;
  currency: string;
  gst:number;
}[];

export type ResultSpecificationsJSON = {
  spec_id?: number;
  item_id?: number;
  item_name?: string;
  specification: string;
}[];
