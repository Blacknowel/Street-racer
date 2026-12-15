import * as THREE from "three";
import { CONFIG } from "./config.js";
export class CameraRig{
  constructor(camera,car){this.camera=camera;this.car=car;this.snap();}
  snap(){const p=this.car.position;this.camera.position.set(p.x,5,p.z+11);this.camera.lookAt(p.x,1,p.z-3);}
  update(dt,mode){
    const car=this.car,forward=new THREE.Vector3(Math.sin(car.heading),0,Math.cos(car.heading));
    if(mode===1){
      const target=car.position.clone().add(new THREE.Vector3(0,1.45,0)).add(forward.clone().multiplyScalar(-.15));
      this.camera.position.lerp(target,.2);this.camera.rotation.set(0,car.heading+Math.PI,0);this.camera.rotation.x=-.04;return;
    }
    const desired=car.position.clone().add(forward.clone().multiplyScalar(-CONFIG.camera.chaseDistance)).add(new THREE.Vector3(0,CONFIG.camera.chaseHeight,0));
    this.camera.position.lerp(desired,1-Math.exp(-CONFIG.camera.smoothing*dt));
    this.camera.lookAt(car.position.clone().add(forward.multiplyScalar(4)).add(new THREE.Vector3(0,1,0)));
  }
}
