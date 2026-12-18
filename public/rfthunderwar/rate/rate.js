/* RF Thunder Rate: count-up animate + isi value rate.json. */
(function(){"use strict";var root=document.getElementById("thunder-rate");if(!root)return;
function count(el){var target=+el.dataset.count||0,prefix=el.dataset.prefix||"",t0=null;function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1200),e=1-Math.pow(1-p,3);el.textContent=prefix+Math.round(target*e);if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)}
root.querySelectorAll("[data-count]").forEach(count);
fetch("https://raw.githubusercontent.com/rizqunbw/webrf/main/public/rfthunderwar/rate/rate.json",{cache:"no-store"}).then(function(r){if(!r.ok)throw Error(r.status);return r.json()}).then(function(d){
var r={};if(d&&Array.isArray(d.rate)){d.rate.forEach(function(x){if(/Max Level/i.test(x.label))r.maxLevel=x.value;if(/Non-Premium/i.test(x.label))r.expNonPremium=x.value;if(/EXP Premium/i.test(x.label))r.expPremium=x.value;});}else r=(d&&d.rate)||{};
function set(id,v){var e=document.getElementById(id);if(e&&v!=null&&String(e.textContent)!==String(v))e.textContent=v}
set("thunder-max-level",r.maxLevel);set("thunder-exp-non",r.expNonPremium);set("thunder-exp-premium",r.expPremium);
}).catch(function(e){console.warn("[RF Thunder Rate]",e.message)});})();
