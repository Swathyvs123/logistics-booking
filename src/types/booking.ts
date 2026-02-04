export interface SenderDetails {
  fullName: string;
  mobile: string;
  email?: string;
}

export interface ReceiverDetails {
  fullName: string;
  address: string;
}

export interface PackageDetails {
  weight: number;
  ratePerKg: number;
  totalCost: number;
}

export interface BookingFormValues {
  sender: SenderDetails;
  receiver: ReceiverDetails;
  package: PackageDetails;
}
