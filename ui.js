import { CARS } from "./config.js";
export class UI{
  constructor(){this.$=s=>document.querySelector(s);this.screens=["#main-menu","#career-screen","#garage-screen","#pause-screen"];this.carIndex=0;this.game=null;}
  attach(game){this.game=game;
    this.$("#career-button").onclick=()=>this.show("#career-screen");
    this.$("#freeroam-button").onclick=()=>game.begin("free");
    this.$("#garage-button").onclick=()=>this.show("#garage-screen");
    this.$("#start-career").onclick=()=>game.begin("career");
    this.$("#pause-button").onclick=()=>{game.pause(true);this.show("#pause-screen");};
    this.$("#resume-button").onclick=()=>{this.hideScreens();game.pause(false);};
    this.$("#quit-button").onclick=()=>{game.pause(true);this.show("#main-menu");this.$("#hud").classList.add("hidden");};
    this.$("#camera-button").onclick=()=>game.toggleCamera();
    this.$("#reset-button").onclick=()=>game.reset();
    this.$("#prev-car").onclick=()=>this.changeCar(-1);this.$("#next-car").onclick=()=>this.changeCar(1);
    this.$("#select-car").onclick=()=>{game.selectCar(this.carIndex);this.toast(CARS[this.carIndex].name+" SELECTED");};
    document.querySelectorAll("[data-back]").forEach(b=>b.onclick=()=>this.show("#main-menu"));
    this.renderCar();
  }
  show(id){this.screens.forEach(s=>this.$(s).classList.toggle("hidden",s!==id));}
  hideScreens(){this.screens.forEach(s=>this.$(s).classList.add("hidden"));}
  showGame(mode){this.hideScreens();this.$("#hud").classList.remove("hidden");this.$("#mission-hud").classList.toggle("hidden",mode!=="career");this.cash(this.game.cash);}
  changeCar(d){this.carIndex=(this.carIndex+d+CARS.length)%CARS.length;this.renderCar();}
  renderCar(){const c=CARS[this.carIndex];this.$("#car-name").textContent=c.name;this.$("#car-spec").textContent=c.type;}
  speed(v,n){this.$("#speed").textContent=Math.round(Math.abs(v)*3.6);this.$("#gear").textContent=Math.max(1,Math.min(6,Math.floor(Math.abs(v)/12)+1));this.$("#nitro-fill").style.width=n+"%";}
  cash(v){this.$("#cash").textContent=v.toLocaleString("en-NG");}
  mission(s){if(!s)return;const t=Math.max(0,Math.ceil(s.time));this.$("#mission-timer").textContent=`TIME 00:${String(t).padStart(2,"0")}`;this.$("#mission-status").textContent=s.distance?`Finish line: ${Math.round(s.distance)}m`:"Reach the finish marker";}
  toast(message){const el=this.$("#toast");el.textContent=message;el.classList.remove("hidden");clearTimeout(this.toastTimer);this.toastTimer=setTimeout(()=>el.classList.add("hidden"),2300);}
}
