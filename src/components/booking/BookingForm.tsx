import { useState, type SubmitEvent } from "react";
import { SessionChoice } from "./SessionChoice";
import { TicketOptions } from "./TicketOptions";
import { BookingComment } from "./BookingComment";
import type { DeliveryType } from "./BookingTypes";
import { collectBookingData, getMissingFields } from "./BookingData";

export function BookingForm() {
  const [deliveryType, setDeliveryType] = useState<DeliveryType>("email");
  const [missingFields, setMissingFields] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleFormChange() {
    if (missingFields.length > 0) {
      setMissingFields([]);
    }
    if (isSubmitted) {
      setIsSubmitted(false);
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const bookingData = collectBookingData(event.currentTarget);
    const missing = getMissingFields(bookingData);

    if (missing.length > 0) {
      setMissingFields(missing);
      setIsSubmitted(false);
      return;
    }

    setMissingFields([]);
    setIsSubmitted(true);
    console.log(bookingData);
  }

  return (
    <form onSubmit={handleSubmit} onChange={handleFormChange}>
      <h1>Бронирование билетов в кино</h1>
      <SessionChoice />
      <TicketOptions />
      <BookingComment />

      <fieldset>
        <legend>Способ получения билета</legend>

        <div>
          <input
            type="radio"
            id="email-ticket"
            name="deliveryType"
            value="email"
            checked={deliveryType === "email"}
            onChange={() => setDeliveryType("email")}
          />
          <label>Электронный билет</label>
        </div>

        <div>
          <input
            type="radio"
            id="pickup-ticket"
            name="deliveryType"
            value="pickup"
            checked={deliveryType === "pickup"}
            onChange={() => setDeliveryType("pickup")}
          />
          <label>Получить в кассе</label>
        </div>

        {deliveryType === "email" ? (
          <div>
            <label>Email</label>
            <input type="email" id="email" name="email" />
          </div>
        ) : (
          <p>Билет можно получить в кассе кинотеатра перед сеансом</p>
        )}
      </fieldset>

      {missingFields.length > 0 && (
        <div role="alert">
          <p>Заполните обязательные поля: {missingFields.join(", ")}</p>
        </div>
      )}

      {isSubmitted && (
        <p>Бронирование проверено и готово. Данные выведены в консоль.</p>
      )}
      
      <button type="submit">Забронировать</button>
    </form>
  );
}
