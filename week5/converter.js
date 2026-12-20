// Неделя 5. Конвертер рублей в доллары.
// rubles — сумма в рублях, rate — курс доллара.

function convert(rubles, rate) {
  // твой код: разделить и округлить до 2 знаков через toFixed
  const dollars = rubles / rate;
  return dollars.toFixed(2);
}
