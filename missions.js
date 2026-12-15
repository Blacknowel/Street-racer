import * as THREE from "three";
import { CONFIG } from "./config.js";
export class Mission{
  constructor(world){this.world=world;this.elapsed=0;this.started=false;this.finished=false;this.finishZ=345;}
  start(){this.elapsed=0;this.started=true;this.finished=false;this.finishZ=345;}
  update(dt,car){if(!this.started||this.finished)return {time:CONFIG.mission.duration,finished:this.finished,won:false};this.elapsed+=dt;
    const distance=Math.abs(car.position.z-this.finishZ);const won=car.position.z>=this.finishZ;
    if(won||this.elapsed>=CONFIG.mission.duration){this.finished=true;return {time:Math.max(0,CONFIG.mission.duration-this.elapsed),finished:true,won};}
    return {time:CONFIG.mission.duration-this.elapsed,finished:false,won:false,distance};
  }
}
