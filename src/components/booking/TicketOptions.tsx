export function TicketOptions() {
  return (
    <fieldset>
      <legend>Дополнительные услуги</legend>

      <div>
        <input type="checkbox" id="popcorn" name="options" value="popcorn" />
        <label>Попкорн</label>
      </div>

      <div>
        <input type="checkbox" id="drink" name="options" value="drink" />
        <label>Напиток</label>
      </div>

      <div>
        <input type="checkbox" id="glasses" name="options" value="3d-glasses" />
        <label>3D-очки</label>
      </div>
    </fieldset>
  );
}
