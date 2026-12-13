import type { BookingData, DeliveryType } from "./BookingTypes";

export function collectBookingData(form: HTMLFormElement): BookingData {
  const formData = new FormData(form);
  const session = String(formData.get("session") ?? "").trim();
  const options = formData
    .getAll("options")
    .map((value) => String(value).trim())
    .filter((value) => value !== "");
  const comment = String(formData.get("comment") ?? "").trim();
  const delivery = String(formData.get("deliveryType") ?? "email");
  const deliveryType: DeliveryType = delivery === "pickup" ? "pickup" : "email";

  const email =
    deliveryType === "email" ? String(formData.get("email") ?? "").trim() : "";

  return {
    session,
    options,
    comment,
    deliveryType,
    email,
  };
}

export function getMissingFields(data: BookingData): string[] {
  const missingFields: string[] = [];

  if (data.session === "") {
    missingFields.push("Время сеанса");
  }

  if (data.deliveryType === "email" && data.email === "") {
    missingFields.push("Email");
  }

  return missingFields;
}
