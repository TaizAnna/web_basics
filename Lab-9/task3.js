const car = { speedometer: 0 };

Object.defineProperties(car, {
  setSpeedometer: {
    value: function (speed) {
      this.speedometer = speed;
      return this;
    }
  },
  getSpeedometer: {
    value: function () {
      return this.speedometer;
    }
  },
  clearSpeedometr: {
    value: function () {
      this.speedometer = 0;
      console.log("Спідометр очищено:", this.speedometer);
      return this;
    }
  }
});

Object.defineProperties(car, {
  setSpeed: { value: car.setSpeedometer },
  getSpeed: {
    value: function () {
      console.log("Поточна швидкість:", this.getSpeedometer());
      return this;
    }
  },
  clearSpeed: { value: car.clearSpeedometr }
});

car.setSpeedometer(50);
console.log(car.getSpeedometer()); // 50
car.setSpeed(200).setSpeed(300).getSpeed().clearSpeed();