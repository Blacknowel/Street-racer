export class Controls{
  constructor(){this.keys={};this.touch={};addEventListener("keydown",e=>{this.keys[e.code]=true;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code))e.preventDefault();});addEventListener("keyup",e=>this.keys[e.code]=false);
    document.querySelectorAll("[data-control]").forEach(btn=>{const key=btn.dataset.control;const down=e=>{e.preventDefault();this.touch[key]=true;};const up=e=>{e.preventDefault();this.touch[key]=false;};btn.addEventListener("pointerdown",down);["pointerup","pointercancel","pointerleave"].forEach(ev=>btn.addEventListener(ev,up));});
  }
  read(){const k=this.keys,t=this.touch;return {accelerate:!!(k.ArrowUp||k.KeyW||t.accelerate),brake:!!(k.ArrowDown||k.KeyS||t.brake),left:!!(k.ArrowLeft||k.KeyA||t.left),right:!!(k.ArrowRight||k.KeyD||t.right),nitro:!!(k.Space||t.nitro)};}
  reset(){this.keys={};this.touch={};}
}
