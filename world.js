import * as THREE from "three";
import { CONFIG } from "./config.js";

function mat(color,roughness=0.85){return new THREE.MeshStandardMaterial({color,roughness});}
export class World{
  constructor(scene){this.scene=scene;this.group=new THREE.Group();scene.add(this.group);this.marker=null;this.time=0;}
  build(){
    const ground=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),mat(0x526b52));ground.rotation.x=-Math.PI/2;ground.position.y=-.08;ground.receiveShadow=true;this.group.add(ground);
    const roadMat=mat(0x252a30),lineMat=new THREE.MeshStandardMaterial({color:0xd8d9d2,roughness:.7});
    const road=new THREE.Mesh(new THREE.PlaneGeometry(900,CONFIG.world.roadWidth),roadMat);road.rotation.x=-Math.PI/2;road.position.y=.015;road.receiveShadow=true;this.group.add(road);
    const cross=new THREE.Mesh(new THREE.PlaneGeometry(CONFIG.world.roadWidth,900),roadMat);cross.rotation.x=-Math.PI/2;cross.position.y=.016;this.group.add(cross);
    for(let z=-440;z<=440;z+=18){const dash=new THREE.Mesh(new THREE.BoxGeometry(.22,.025,8),lineMat);dash.position.set(0,.04,z);this.group.add(dash);}
    for(let x=-440;x<=440;x+=18){const dash=new THREE.Mesh(new THREE.BoxGeometry(8,.025,.22),lineMat);dash.position.set(x,.04,0);this.group.add(dash);}
    for(let side of [-1,1]){for(let z=-420;z<=420;z+=18){const lamp=this.makeLamp();lamp.position.set(side*12,0,z);this.group.add(lamp);}}
    this.buildBlocks();
    this.buildTrees();
    this.buildWater();
  }
  buildBlocks(){
    const colors=[0x657481,0x8b9297,0x465767,0xb2a28e,0x4a626b,0x777b80];
    for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++){
      if(Math.abs(x)<=1||Math.abs(z)<=1)continue;
      const w=20+Math.random()*23,d=20+Math.random()*24,h=16+Math.random()*65;
      const geo=new THREE.BoxGeometry(w,h,d),mesh=new THREE.Mesh(geo,mat(colors[Math.floor(Math.random()*colors.length)],.75));
      mesh.position.set(x*90+(Math.random()-.5)*13,h/2,z*90+(Math.random()-.5)*13);mesh.castShadow=true;mesh.receiveShadow=true;this.group.add(mesh);
      const rows=Math.max(2,Math.floor(h/5));
      for(let y=3;y<h-2;y+=6)for(let xx=-w/2+3;xx<w/2-2;xx+=6){
        const win=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.6),new THREE.MeshStandardMaterial({color:Math.random()>.2?0x8fb8c9:0x283943,emissive:0x152a34,roughness:.3}));
        win.position.set(mesh.position.x+xx,y,mesh.position.z+d/2+.015);this.group.add(win);
      }
    }
  }
  buildTrees(){
    const trunk=mat(0x59432e),leaf=mat(0x31583c);
    for(let i=0;i<100;i++){let x=(Math.random()-.5)*800,z=(Math.random()-.5)*800;if(Math.abs(x)<22||Math.abs(z)<22)continue;
      const t=new THREE.Mesh(new THREE.CylinderGeometry(.35,.5,4,7),trunk);t.position.set(x,2,z);this.group.add(t);
      const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(2.8+Math.random()*1.8,1),leaf);crown.position.set(x,5,z);crown.castShadow=true;this.group.add(crown);
    }
  }
  buildWater(){const water=new THREE.Mesh(new THREE.PlaneGeometry(450,250),new THREE.MeshStandardMaterial({color:0x247d91,metalness:.35,roughness:.24}));water.rotation.x=-Math.PI/2;water.position.set(520,-.04,250);this.group.add(water);}
  makeLamp(){const g=new THREE.Group();const pole=new THREE.Mesh(new THREE.CylinderGeometry(.08,.12,5,6),mat(0x303b42));pole.position.y=2.5;g.add(pole);const head=new THREE.Mesh(new THREE.BoxGeometry(1.2,.18,.5),new THREE.MeshStandardMaterial({color:0xe4f5ff,emissive:0x8fcfff,emissiveIntensity:.3}));head.position.set(0,5,0);g.add(head);return g;}
  setMissionMarker(on){if(this.marker){this.group.remove(this.marker);this.marker=null;}if(on){this.marker=new THREE.Group();const ring=new THREE.Mesh(new THREE.TorusGeometry(5,.45,8,40),new THREE.MeshBasicMaterial({color:0x00e5ff}));ring.rotation.x=Math.PI/2;ring.position.y=.3;this.marker.add(ring);const beam=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,9,8),new THREE.MeshBasicMaterial({color:0x00dfff,transparent:true,opacity:.28}));beam.position.y=4.5;this.marker.add(beam);this.marker.position.set(0,0,360);this.group.add(this.marker);}}
  update(dt,car){this.time+=dt;if(this.marker){this.marker.rotation.y+=dt*.7;this.marker.position.x=0;}}
}
