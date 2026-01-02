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
  item_name: string;
  make: string;
  model: string;
  category: string;
  price: number;
  quantity: string;
  currency: string;
  gst:number
}[];

export type SpecificationsJSON = {
  spec_id?: number;
  item_id?: number;
  item_name?: string;
  specification: string;
}[];




// //Lease Circuit types
// export type LeaseCircuitSpecification = {
//   spec_id?: number;
//   lease_circuit_item_id?: number;
//   to_location?: string;
//   value: string;
// };


// export type LeaseCircuitItem = {
  // lease_circuit_id?: number;
  // project_name: string;
  // date: string;
  // from_location?: string;
  // to_location?: string;
  // bandwidth?: string;
  // no_of_circuits?: string;
  // one_time_charges?: string;
  // annual_recurring_charges?: string;
  // gst?: string;
  // mode_of_tender?: string;
  // vendor_name?: string;
// };



// export type LeaseCircuitField = keyof LeaseCircuitItem;




// export type LeaseCircuitItemsJSON = {
//   lease_circuit_id?: number;
//   project_name: string;
//   date: string;
//   vendor_name?: string;
//   from_location?: string;
//   to_location?: string;
//   bandwidth?: string;
//   no_of_circuits?: string;
//   one_time_charges?: number;
//   annual_recurring_charges?: number;
//   gst?: number;
//   mode_of_tender?: string;
// }[];


// export type LeaseCircuitSpecificationsJSON = {
//   spec_id?: number;
//   lease_circuit_id?: number;
//   to_location?: string;
//   specification: string;
// }[];
