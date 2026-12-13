export function SessionChoice() {
  return (
    <fieldset>
      <legend>Время сеанса</legend>

      <div>
        <input type="radio" name="session" value="12:00" />
        <label>12:00</label>
      </div>

      <div>
        <input type="radio" name="session" value="16:00" />
        <label>16:00</label>
      </div>

      <div>
        <input type="radio" name="session" value="20:00" />
        <label>20:00</label>
      </div>
    </fieldset>
  );
}
