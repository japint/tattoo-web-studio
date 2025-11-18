export interface HubSpotContact {
  email: string;
  firstname?: string;
  lastname?: string;
  phone?: string;
  booking_date?: string;
  booking_time?: string;
  message?: string;
}

export interface CreateContactResponse {
  success: boolean;
  action: "created" | "updated";
  contactId: string;
  message: string;
}
