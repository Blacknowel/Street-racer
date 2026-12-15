import * as THREE from "three";
import { CONFIG } from "./config.js";

const standard=(color,metalness=0,roughness=.4)=>new THREE.MeshStandardMaterial({color,metalness,roughness});
export class Car{
  constructor(scene,config){this.scene=scene;this.group=new THREE.Group();scene.add(this.group);this.speed=0;this.nitro=100;this.heading=0;this.config=config;this.wheels=[];this.build();}
  build(){
    this.group.clear();this.wheels=[];
    const bodyMat=standard(this.config.color,.72,.24),glass=standard(0x142a38,.55,.15),black=standard(0x11151a,.1,.8),rubber=standard(0x090b0e,0,.95),rim=standard(0x9daab4,.85,.2);
    const body=new THREE.Mesh(new THREE.BoxGeometry(2.15,.62,4.45),bodyMat);body.position.y=.85;body.castShadow=true;this.group.add(body);
    const hood=new THREE.Mesh(new THREE.BoxGeometry(1.95,.18,1.25),bodyMat);hood.position.set(0,1.18,-1.28);this.group.add(hood);
    const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.65,.72,2.05),glass);cabin.position.set(0,1.45,.18);cabin.castShadow=true;this.group.add(cabin);
    const roof=new THREE.Mesh(new THREE.BoxGeometry(1.6,.12,1.5),bodyMat);roof.position.set(0,1.83,.18);this.group.add(roof);
    const spoiler=new THREE.Mesh(new THREE.BoxGeometry(2.15,.12,.35),black);spoiler.position.set(0,1.4,2.02);this.group.add(spoiler);
    for(const x of [-1,1])for(const z of [-1.42,1.42]){
      const wheel=new THREE.Group();wheel.position.set(x*1.05,.48,z);const tire=new THREE.Mesh(new THREE.CylinderGeometry(.43,.43,.28,20),rubber);tire.rotation.z=Math.PI/2;tire.castShadow=true;wheel.add(tire);
      const hub=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.3,12),rim);hub.rotation.z=Math.PI/2;wheel.add(hub);this.group.add(wheel);this.wheels.push(wheel);
    }
    for(const x of [-.72,.72]){const lamp=new THREE.Mesh(new THREE.BoxGeometry(.42,.18,.08),new THREE.MeshStandardMaterial({color:0xe9f8ff,emissive:0xa9eaff,emissiveIntensity:1.4}));lamp.position.set(x,.98,-2.25);this.group.add(lamp);}
    this.group.position.set(0,0,0);
  }
  setModel(config){this.config=config;this.build();}
  update(dt,input){
    const c=CONFIG.car;const accel=this.config.accel||c.acceleration;const max=this.config.maxSpeed||c.maxSpeed;
    if(input.accelerate)this.speed+=accel*dt;
    if(input.brake)this.speed-=c.braking*dt;
    if(input.nitro&&this.nitro>0&&this.speed>5){this.speed+=35*dt;this.nitro=Math.max(0,this.nitro-30*dt);}else this.nitro=Math.min(100,this.nitro+8*dt);
    this.speed*=Math.pow(c.drag,dt*60);this.speed=THREE.MathUtils.clamp(this.speed,-c.reverseSpeed,max+(input.nitro?20:0));
    const steer=(input.right?1:0)-(input.left?1:0);const speedFactor=Math.min(1,Math.abs(this.speed)/12);
    this.heading+=steer*c.turnRate*speedFactor*dt*Math.sign(this.speed||1);
    this.group.rotation.y=this.heading;
    const forward=new THREE.Vector3(Math.sin(this.heading),0,Math.cos(this.heading));
    this.group.position.addScaledVector(forward,this.speed*dt);
    this.group.position.y=0;
    for(const w of this.wheels)w.rotation.x-=this.speed*dt*1.8;
  }
  reset(){this.speed=0;this.heading=0;this.group.position.set(0,0,0);this.group.rotation.set(0,0,0);this.nitro=100;}
  get position(){return this.group.position;}
}
