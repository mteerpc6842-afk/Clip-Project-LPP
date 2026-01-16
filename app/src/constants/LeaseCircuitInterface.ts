export type LeaseCircuitSpecification = {
  spec_id?: number;
  item_id?: number;
  to_location?: string;
  value: string;
};

export type LeaseCircuitItem = {
  item_id?: number;
  currency?: string;
  user_center?:string;
  from_location?: string;
  to_location: string;
  file_name?:string;
  bandwidth?: string;
  no_of_circuits?: string;
  one_time_charges?: string;
  annual_recurring_charges?: string;
  gst?: string;
  mode_of_tender?: string;
};

export type LeaseCircuitItemField = Exclude<keyof LeaseCircuitItem, "specifications">;

export type LeaseCircuitItemsJSON = {
    item_id?: number;
    currency?: string;
    project_name: string;
    date: string;
    file_name?:string;
    from_location?: string;
    to_location: string;
    user_center?:string;
    bandwidth?: string;
    no_of_circuits?: string;
    one_time_charges?: string;
    annual_recurring_charges?: string;
    gst?: string;
    mode_of_tender?: string;
    vendor_name?: string;
}[];

export type LeaseCircuitSpecificationsJSON = {
  spec_id?: number;
  item_id?: number;
  to_location: string;
  specification: string;
}[];

