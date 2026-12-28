// the hidden skip: drag down with three fingers. it presses the page's own (hidden) skip button
(()=>{let from=null,down=0;const mid=e=>[...e.touches].reduce((s,t)=>s+t.clientY,0)/e.touches.length,opt={capture:true,passive:false};
addEventListener('touchstart',e=>{from=e.touches.length===3?mid(e):null;down=0;if(from!==null&&e.cancelable)e.preventDefault()},opt);
addEventListener('touchmove',e=>{if(from===null||e.touches.length!==3)return;if(e.cancelable)e.preventDefault();down=mid(e)-from},opt);
const lift=need=>e=>{if(from===null)return;const go=down>need;from=null;down=0;if(go){if(e.cancelable)e.preventDefault();const b=document.getElementById('skip');b&&b.click()}};
addEventListener('touchend',lift(70),opt);addEventListener('touchcancel',lift(25),opt)})();   // some phones take the gesture away early for their own use
