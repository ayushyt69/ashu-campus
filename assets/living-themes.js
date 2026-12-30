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
 if((month===12&&day>=20)||(month===12&&day<=26))theme={id:"christmas",accent:"#c83d48",symbols:["❄","✦","❅","❄"],greeting:"🎅",count:25};
 else if((month===12&&day>=30)||(month===1&&day<=2))theme={id:"new-year",accent:"#b78b2d",symbols:["✦","✧","★","✧"],greeting:"✨",count:24};
 else if(month===1&&day===26)theme={id:"republic",accent:"#e58a36",symbols:["✦","✧","✦"],greeting:"🇮🇳",count:16};
 else if(month===2&&day>=13&&day<=14)theme={id:"valentine",accent:"#df6687",symbols:["♥","♡","✦"],greeting:"♥",count:18};
 else if(holiDates[year]&&near(holiDates[year],1))theme={id:"holi",accent:"#a34bd1",symbols:["●","✦","✿","●","✧"],greeting:"🎨",count:30};
 else if(month===8&&day>=14&&day<=16)theme={id:"independence",accent:"#27865b",symbols:["✦","✧","✦"],greeting:"🇮🇳",count:18};
 else if(month===10&&day===2)theme={id:"gandhi",accent:"#668b70",symbols:["✦","❋","✧"],greeting:"🕊️",count:12};
 else if(diwaliDates[year]&&near(diwaliDates[year],1))theme={id:"diwali",accent:"#c17b20",symbols:["✦","✧","🪔","✦"],greeting:"🪔",count:22};
 else if(month===10&&day===31)theme={id:"halloween",accent:"#a65bdb",symbols:["✦","✧","✦"],greeting:"🎃",count:18};
 if(!theme||localStorage.getItem("ashuLivingThemeDisabled")==="1")return;
 const body=document.body;
 body.classList.add("ashu-living-theme","ashu-theme-"+theme.id);
 body.style.setProperty("--ashu-occasion-accent",theme.accent);
 const layer=document.createElement("div");
 layer.className="ashu-theme-layer";
 layer.setAttribute("aria-hidden","true");
 for(let i=0;i<theme.count;i++){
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
 const greeting=document.createElement("div");
 greeting.className="ashu-theme-greeting";
 greeting.setAttribute("aria-hidden","true");
 greeting.textContent=theme.greeting;
 body.appendChild(greeting);
 const toggle=document.createElement("button");
 toggle.className="ashu-theme-toggle";
 toggle.type="button";
 toggle.textContent="✦";
 toggle.title="Turn off occasion effects";
 toggle.setAttribute("aria-label","Turn off occasion effects");
 toggle.addEventListener("click",function(){
  localStorage.setItem("ashuLivingThemeDisabled","1");
  layer.remove();greeting.remove();toggle.remove();
  body.classList.remove("ashu-living-theme","ashu-theme-"+theme.id);
  body.style.removeProperty("--ashu-occasion-accent");
 });
 body.appendChild(toggle);
})();