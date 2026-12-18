/* RF THUNDER PvP — Server Rate: render rate.json (sama persis dynamic_player.json). */
(function(){"use strict";var root=document.getElementById("thunder-rate");if(!root)return;root.dataset.thunderReady="1";
fetch("https://raw.githubusercontent.com/rizqunbw/webrf/main/public/rfthunderwar/rate/rate.json",{cache:"no-store"}).then(function(r){if(!r.ok)throw Error(r.status);return r.json()}).then(function(d){
var r={}; if(d&&Array.isArray(d.rate)){d.rate.forEach(function(x){if(/Max Level/i.test(x.label))r.maxLevel=x.value; if(/Non-Premium/i.test(x.label))r.expNonPremium=x.value; if(/EXP Premium/i.test(x.label))r.expPremium=x.value;}); r.expLevel="Lv 1-66";} else r=(d&&d.rate)||{};root.dataset.rateJson="loaded";
function set(id,v){var e=document.getElementById(id);if(e&&v!=null)e.textContent=v}
set("thunder-max-level",r.maxLevel);set("thunder-exp-non",r.expNonPremium);set("thunder-exp-premium",r.expPremium);
var t=document.getElementById("thunder-rate-table");if(!t)return;
var rows=[["Max Level",r.maxLevel],["EXP Non-Premium "+(r.expLevel||""),r.expNonPremium],["EXP Premium "+(r.expLevel||""),r.expPremium]];
t.innerHTML="<tr><th>Rate</th><th>Value</th></tr>"+rows.map(function(x){return "<tr><td>"+x[0]+"</td><td>"+x[1]+"</td></tr>"}).join("");
}).catch(function(e){console.warn("[RF Thunder Rate] rate.json",e.message)});})();
