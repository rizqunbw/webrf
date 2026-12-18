(function(){"use strict";var r=document.getElementById("thunder-miscellaneous");if(!r||r.dataset.thDone)return;r.dataset.thDone="1";
r.querySelectorAll("[data-count]").forEach(function(el){var t=+el.dataset.count,p=el.dataset.prefix||"",s=null;
function step(ts){if(!s)s=ts;var k=Math.min(1,(ts-s)/900);el.textContent=p+Math.round(t*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step);}
requestAnimationFrame(step);});})();
