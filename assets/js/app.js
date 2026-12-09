(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* появление при скролле */
  var items=$$(".r");
  if(reduce||!("IntersectionObserver" in window)){items.forEach(function(e){e.classList.add("in")});}
  else{
    var io=new IntersectionObserver(function(en){
      en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target);}});
    },{threshold:.12,rootMargin:"0px 0px -8% 0px"});
    items.forEach(function(e){io.observe(e)});
  }

  /* мобильное меню */
  var bg=$(".bg"),mnav=$(".mnav");
  if(bg&&mnav){
    bg.addEventListener("click",function(){mnav.classList.toggle("on");});
    $$("a",mnav).forEach(function(a){a.addEventListener("click",function(){mnav.classList.remove("on");});});
  }

  /* переключатель материалов */
  $$(".seg button").forEach(function(b){
    b.addEventListener("click",function(){
      $$(".seg button").forEach(function(x){x.classList.remove("on")});
      b.classList.add("on");
      $$(".pane").forEach(function(p){p.classList.remove("on")});
      var t=$("#"+b.getAttribute("data-p")); if(t) t.classList.add("on");
    });
  });

  /* калькулятор площади кровли */
  var cL=$("#cL"),cW=$("#cW"),cA=$("#cA"),cT=$("#cT");
  function n(el,d){var v=parseFloat((el&&el.value||"").replace(",","."));return isNaN(v)?d:v;}
  function calc(){
    if(!cL||!cW) return;
    var L=n(cL,10),W=n(cW,8),A=n(cA,30),T=cT?cT.value:"gable";
    var rad=A*Math.PI/180,cos=Math.cos(rad);
    var slope,area;
    if(T==="flat"){slope=0;area=W*L;}
    else if(T==="shed"){slope=W/cos;area=slope*L;}
    else {slope=(W/2)/cos;area=2*slope*L;}
    var per=2*(L+W);
    var gs=$("#cSum"),gd=$("#cDet");
    if(gs) gs.innerHTML=area.toFixed(1)+'<small>м² кровли</small>';
    if(gd){
      gd.innerHTML=
        '<div><span>Длина ската</span><b>'+slope.toFixed(2)+' м</b></div>'+
        '<div><span>Периметр для водостока</span><b>'+per.toFixed(1)+' м</b></div>'+
        '<div><span>Площадь основания</span><b>'+(W*L).toFixed(1)+' м²</b></div>';
    }
  }
  [cL,cW,cA].forEach(function(el){if(el) el.addEventListener("input",calc)});
  if(cT) cT.addEventListener("change",calc);
  calc();

  /* формы → WhatsApp */
  $$("form[data-wa]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var num=f.getAttribute("data-wa");
      var name=(f.querySelector("[name=name]")||{}).value||"";
      var phone=(f.querySelector("[name=phone]")||{}).value||"";
      var msg=(f.querySelector("[name=msg]")||{}).value||"";
      var what=(f.querySelector("[name=what]")||{}).value||"";
      var p=["Заявка с сайта — кровля"];
      if(name.trim()) p.push("Имя: "+name.trim());
      if(phone.trim()) p.push("Телефон: "+phone.trim());
      if(what.trim()) p.push("Что нужно: "+what.trim());
      var city=(f.querySelector("[name=city]")||{}).value||"";
      if(city.trim()) p.push("Где объект: "+city.trim());
      if(msg.trim()) p.push("Комментарий: "+msg.trim());
      var url="https://wa.me/"+num+"?text="+encodeURIComponent(p.join("\n"));
      window.open(url,"_blank");
      var ok=f.querySelector(".form__ok"); if(ok) ok.classList.add("on");
    });
  });

  /* год */
  $$("[data-year]").forEach(function(e){e.textContent=new Date().getFullYear()});
})();
