export type DeliveryType = "email" | "pickup";

export type BookingData = {
  session: string;
  options: string[];
  comment: string;
  deliveryType: DeliveryType;
  email: string;
};