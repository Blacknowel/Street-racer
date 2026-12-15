export const CONFIG = {
  world: { roadWidth: 18, citySize: 900, blockSize: 90 },
  car: { acceleration: 25, braking: 38, maxSpeed: 78, reverseSpeed: 18, turnRate: 1.9, drag: 0.985 },
  camera: { chaseDistance: 10, chaseHeight: 4.2, smoothing: 4.5 },
  mission: { duration: 90, reward: 2500 }
};
export const CARS = [
  { name: "VORTEX GT", type: "SPORT • BALANCED", color: 0x00bde8, maxSpeed: 78, accel: 25 },
  { name: "APEX RS", type: "TRACK • FAST", color: 0xff4c35, maxSpeed: 91, accel: 28 },
  { name: "NIGHTFALL X", type: "HYPER • ELITE", color: 0x9b70ff, maxSpeed: 105, accel: 30 }
];
