function Alex(time) {
  if (time >= 5 && time < 9) {
    return "cardio Session";
  } else if (time >= 9 && time < 12) {
    return "strength training";
  } else if (time >= 12 && time < 17) {
    return "yoga and flexibility";
  } else if (time >= 17 && time < 20) {
    return "high intensity interval training";
  } else if (time >= 20 && time <= 24) {
    return "light stretching and cool down";
  } else {
    return "invalid";
  }
}

let time = 6.5;
console.log(Alex(time));
time=10.25
console.log(Alex(time))
time=21.10
console.log(Alex(time))


