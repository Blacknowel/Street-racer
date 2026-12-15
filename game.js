import * as THREE from "three";
import { CONFIG, CARS } from "./config.js";
import { World } from "./world.js";
import { Car } from "./car.js";
import { CameraRig } from "./camera.js";
import { Controls } from "./controls.js";
import { Mission } from "./missions.js";

export class Game {
  constructor(canvas, ui) {
    this.canvas=canvas; this.ui=ui; this.running=false; this.paused=true; this.mode="free";
    this.cash=5000; this.carIndex=0; this.clock=new THREE.Clock(); this.cameraMode=0;
    this.scene=new THREE.Scene(); this.scene.background=new THREE.Color(0x91b6c8); this.scene.fog=new THREE.Fog(0x91b6c8,180,850);
    this.camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,1500);
    this.renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:"high-performance"});
    this.renderer.setPixelRatio(Math.min(devicePixelRatio,2)); this.renderer.setSize(innerWidth,innerHeight);
    this.renderer.shadowMap.enabled=true; this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    this.renderer.toneMapping=THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure=1.15;
    this.renderer.outputColorSpace=THREE.SRGBColorSpace;
    this.scene.add(new THREE.HemisphereLight(0xd9efff,0x40505a,2.1));
    const sun=new THREE.DirectionalLight(0xffedcf,3.0); sun.position.set(-120,180,90); sun.castShadow=true;
    sun.shadow.mapSize.set(2048,2048); sun.shadow.camera.left=-220;sun.shadow.camera.right=220;sun.shadow.camera.top=220;sun.shadow.camera.bottom=-220;this.scene.add(sun);
    this.world=new World(this.scene); this.world.build();
    this.car=new Car(this.scene,CARS[0]); this.rig=new CameraRig(this.camera,this.car);
    this.controls=new Controls(); this.mission=new Mission(this.world);
    addEventListener("resize",()=>this.resize());
  }
  start(){this.running=true;this.loop();}
  loop(){if(!this.running)return;requestAnimationFrame(()=>this.loop());const dt=Math.min(this.clock.getDelta(),.04);if(!this.paused)this.update(dt);this.renderer.render(this.scene,this.camera);}
  update(dt){
    const input=this.controls.read();this.car.update(dt,input);
    this.world.update(dt,this.car);
    if(this.mode==="career"){const state=this.mission.update(dt,this.car);this.ui.mission(state);if(state.finished){this.paused=true;if(state.won){this.cash+=CONFIG.mission.reward;this.ui.toast("EVENT COMPLETE • ₦2,500 REWARD");}else this.ui.toast("EVENT OVER • TRY AGAIN");this.ui.cash(this.cash);}}
    this.rig.update(dt,this.cameraMode);this.ui.speed(this.car.speed,this.car.nitro);
  }
  begin(mode){this.mode=mode;this.paused=false;this.car.reset();this.controls.reset();this.world.setMissionMarker(mode==="career");if(mode==="career")this.mission.start();this.ui.showGame(mode);}
  pause(value){this.paused=value;}
  toggleCamera(){this.cameraMode=(this.cameraMode+1)%2;this.ui.toast(this.cameraMode?"COCKPIT CAMERA":"CHASE CAMERA");}
  reset(){this.car.reset();this.rig.snap();}
  selectCar(i){this.carIndex=(i+CARS.length)%CARS.length;this.car.setModel(CARS[this.carIndex]);return CARS[this.carIndex];}
  resize(){this.camera.aspect=innerWidth/innerHeight;this.camera.updateProjectionMatrix();this.renderer.setSize(innerWidth,innerHeight);this.renderer.setPixelRatio(Math.min(devicePixelRatio,2));}
}
