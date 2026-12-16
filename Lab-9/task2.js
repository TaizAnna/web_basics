const start = new Date();
let secondsPassed = 0;

while (secondsPassed < 10) {
  const now = new Date();
  const diff = Math.floor((now - start) / 1000);

  if (diff > secondsPassed) {
    secondsPassed = diff;
    console.log("Пройшло секунд:", secondsPassed);
  }
}

console.log("Таймер закінчився (10 секунд)");