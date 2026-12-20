
// Неделя 5. Калькулятор скидки.
// Скидка 10% при сумме от 5000, 20% — от 20000.

function discount(total) {
  if (total >= 20000) {
    return total * 0.8;
  } else if (total >= 5000) {
    return total * 0.9;
  }
  return total;
}