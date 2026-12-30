/* ASHU.CAMPUS — Living Themes. Date-based, lightweight and shared by every page. */
(function(){
 "use strict";
 const now=new Date();
 const month=now.getMonth()+1,day=now.getDate(),year=now.getFullYear();
 const holiDates={2026:"03-04",2027:"03-22",2028:"03-11",2029:"03-01",2030:"03-20"};
 const diwaliDates={2026:"11-08",2027:"10-29",2028:"10-17",2029:"11-05",2030:"10-26"};
 const dateKey=String(month).padStart(2,"0")+"-"+String(day).padStart(2,"0");
 const near=(key,range)=>{const target=new Date(year+"-"+key+"T12:00:00");const diff=Math.round((new Date(year+"-"+dateKey+"T12:00:00")-target)/86400000);return Math.abs(diff)<=range};
 let theme=null;
 if(month===12&&day>=20&&day<=26)theme={id:"christmas",accent:"#c83d48",symbols:["❄","✦","❅","❄"],count:25};
 else if((month===12&&day>=30)||(month===1&&day<=2))theme={id:"new-year",accent:"#b78b2d",symbols:["✦","✧","★","✧"],count:24};
 else if(month===1&&day===26)theme={id:"republic",accent:"#e58a36",symbols:["✦","✧","✦"],count:16};
 else if(month===2&&day>=13&&day<=14)theme={id:"valentine",accent:"#df6687",symbols:["♥","♡","✦"],count:18};
 else if(holiDates[year]&&near(holiDates[year],1))theme={id:"holi",accent:"#a34bd1",symbols:["●","✦","✿","●","✧"],count:30};
 else if(month===8&&day>=14&&day<=16)theme={id:"independence",accent:"#27865b",symbols:["✦","✧","✦"],count:18};
 else if(month===10&&day===2)theme={id:"gandhi",accent:"#668b70",symbols:["✦","❋","✧"],count:12};
 else if(diwaliDates[year]&&near(diwaliDates[year],1))theme={id:"diwali",accent:"#c17b20",symbols:["✦","✧","🪔","✦"],count:22};
 else if(month===10&&day===31)theme={id:"halloween",accent:"#a65bdb",symbols:["✦","✧","✦"],count:18};
 if(!theme)return;
 const body=document.body;
 body.classList.add("ashu-living-theme","ashu-theme-"+theme.id);
 body.style.setProperty("--ashu-occasion-accent",theme.accent);
 const layer=document.createElement("div");
 layer.className="ashu-theme-layer";
 layer.setAttribute("aria-hidden","true");
 const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const isSmallScreen=window.matchMedia("(max-width: 650px)").matches;
 const particleCount=reduceMotion?0:Math.min(theme.count,isSmallScreen?5:9);
 for(let i=0;i<particleCount;i++){
  const particle=document.createElement("span");
  particle.className="ashu-theme-particle";
  particle.textContent=theme.symbols[i%theme.symbols.length];
  particle.style.setProperty("--x",(Math.random()*100)+"%");
  particle.style.setProperty("--size",(10+Math.random()*15)+"px");
  particle.style.setProperty("--opacity",(0.24+Math.random()*0.42).toFixed(2));
  particle.style.setProperty("--duration",(9+Math.random()*12)+"s");
  particle.style.setProperty("--delay",(-Math.random()*20)+"s");
  particle.style.setProperty("--drift",(Math.random()*150-75)+"px");
  layer.appendChild(particle);
 }
 body.appendChild(layer);
 const syncAnimationState=()=>body.classList.toggle("ashu-theme-paused",document.hidden);
 document.addEventListener("visibilitychange",syncAnimationState,{passive:true});
 const toggle=document.createElement("button");
 toggle.className="ashu-theme-toggle";
 toggle.type="button";
 toggle.textContent="✦";
 toggle.title="Hide occasion effects for this visit";
 toggle.setAttribute("aria-label","Hide occasion effects for this visit");
 toggle.addEventListener("click",function(){
  layer.remove();toggle.remove();
  document.removeEventListener("visibilitychange",syncAnimationState);
  body.classList.remove("ashu-living-theme","ashu-theme-"+theme.id,"ashu-theme-paused");
  body.style.removeProperty("--ashu-occasion-accent");
 });
 body.appendChild(toggle);
})();