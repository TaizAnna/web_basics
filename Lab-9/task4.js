class Transport {
  constructor(brand, maxSpeed) {
    this.brand = brand;
    this.maxSpeed = maxSpeed;
  }

  move() {
    console.log(`${this.brand} рухається з максимальною швидкістю ${this.maxSpeed} км/год.`);
  }
}

class Car extends Transport {
  constructor(brand, maxSpeed, fuelType) {
    super(brand, maxSpeed);
    this.fuelType = fuelType;
  }

  refuel() {
    console.log(`${this.brand} заправляється типом пального: ${this.fuelType}.`);
  }
}

class ElectricCar extends Car {
  constructor(brand, maxSpeed, batteryCapacity) {
    super(brand, maxSpeed, "Електроенергія");
    this.batteryCapacity = batteryCapacity;
  }

  charge() {
    console.log(`${this.brand} заряджає батарею ємністю ${this.batteryCapacity} кВт·год.`);
  }
}

const tesla = new ElectricCar("Tesla Model S", 250, 100);

tesla.charge();
tesla.refuel();
tesla.move();

console.log("tesla instanceof ElectricCar:", tesla instanceof ElectricCar);
console.log("tesla instanceof Car:", tesla instanceof Car);
console.log("tesla instanceof Transport:", tesla instanceof Transport);

const proto1 = Object.getPrototypeOf(tesla);
const proto2 = Object.getPrototypeOf(proto1);
const proto3 = Object.getPrototypeOf(proto2);

console.log("Прототип 1 рівня:", proto1.constructor.name);
console.log("Прототип 2 рівня:", proto2.constructor.name);
console.log("Прототип 3 рівня:", proto3.constructor.name);