export type TableItem = {
  item_id: number; // added item_id
  project_name: string;
  user_center?: string;
  file_name?:string;
  vendor_name: string;
  date: string;
  item_name: string;
  make: string;
  model: string;
  category: string;
  price: string;
  quantity: string;
  currency: string;
  gst:string;
  specifications: {
    spec_id?: number;   // ✅ ADD THIS
    value: string;
  }[];
};

export type ResultItemsJSON = {
  item_id?: number;
  project_name: string;
  date: string;
  user_center?: string;
  file_name?:string;
  vendor_name: string;
  item_name: string;
  make: string;
  model: string;
  category: string;
  price: string;
  quantity: string;
  currency: string;
  gst:string;
}[];

export type ResultSpecificationsJSON = {
  spec_id?: number;
  item_id?: number;
  item_name?: string;
  specification: string;
}[];




//Lease circuit types
export type LeaseCircuitTableItem = {
  item_id: number;
  project_name: string;
  vendor_name?: string;
  user_center?: string;
  file_name?:string;
  date: string;
  from_location?: string;
  to_location: string;
  bandwidth?: string;
  no_of_circuits?: string;
  one_time_charges?: string;
  annual_recurring_charges?: string;
  gst?: string;
  mode_of_tender?: string;

  specifications: {
    spec_id?: number;
    value: string;
  }[];
};


export type ResultLeaseCircuitItemsJSON = {
  item_id?: number;
  project_name: string;
  date: string;
  file_name?:string;
  vendor_name?: string;
  user_center?: string;
  from_location?: string;
  to_location: string;
  bandwidth?: string;
  no_of_circuits?: string;
  one_time_charges?: string;
  annual_recurring_charges?: string;
  gst?: string;
  mode_of_tender?: string;
}[];


export type ResultLeaseCircuitSpecificationsJSON = {
  spec_id?: number;
  item_id?: number;
  to_location: string;
  specification: string;
}[];
