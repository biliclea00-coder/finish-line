/* Data-Driven Marketing (MM03) exam prep: exercise ladder with fresh numbers, live checking, worked solutions.
   Exam format (Session 12 debrief, mock 2026/27): Part A true/false on applied theory (~2 pts), Part B short exercises (~10 pts),
   Part C mini case conjoint + regression (~8 pts). Rule: a type is exam-ready after two unaided correct answers on different days. */
(function(){
var KEY = "dmprep1";
var S, ver = -1;
function load(){ var m = window.FLmod && window.FLmod.get(KEY), loc = null; try{ loc = JSON.parse(localStorage.getItem(KEY)); }catch(e){}
  S = m ? JSON.parse(JSON.stringify(m)) : (loc || {}); S.log = S.log || {}; S.seen = S.seen || {}; S.cur = S.cur || {}; S.tf = S.tf || {}; if(!m && loc && window.FLmod) window.FLmod.set(KEY, S); }
function sync(){ var v = window.FLmod ? window.FLmod.ver : 0; if(v !== ver){ ver = v; load(); } }
load();
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} if(window.FLmod) window.FLmod.set(KEY, JSON.parse(JSON.stringify(S))); }
function today(){ var d = new Date(); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); }
function esc(t){ return String(t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }

/* seeded random numbers, so a reload keeps the same exercise */
function rng(seed){ var s = seed >>> 0; return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function mk(R){ return { i:function(a,b){ return a + Math.floor(R()*(b-a+1)); }, p:function(a){ return a[Math.floor(R()*a.length)]; }, d1:function(a,b){ return Math.round((a + R()*(b-a))*10)/10; },
  sh:function(a){ a = a.slice(); for(var i=a.length-1;i>0;i--){ var j = Math.floor(R()*(i+1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; } }; }
function f(x, d){ if(d===undefined) d = 2; var s = (Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d); var p = s.split("."); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ","); return p.join("."); }
function eur(x, d){ return "€"+f(x, d===undefined?0:d); }
function pct(x, d){ return f(x*100, d===undefined?1:d)+"%"; }
function tbl(head, rows){ return '<div class="dpt"><table><thead><tr>'+head.map(function(h){ return '<th>'+h+'</th>'; }).join("")+'</tr></thead><tbody>'+rows.map(function(r){ return '<tr>'+r.map(function(c,i){ return i? '<td>'+c+'</td>' : '<th>'+c+'</th>'; }).join("")+'</tr>'; }).join("")+'</tbody></table></div>'; }

/* ---------- small diagrams (one per type) ---------- */
function bars(items, max, colour){ var w = 300, bh = 22, h = items.length*(bh+8)+6;
  return '<svg viewBox="0 0 '+w+' '+h+'" class="dpsvg" role="img">'+items.map(function(it,k){ var y = 4+k*(bh+8), L = Math.max(2, it[1]/max*170);
    return '<text x="0" y="'+(y+15)+'" font-size="12">'+esc(it[0])+'</text><rect x="104" y="'+y+'" width="'+L+'" height="'+bh+'" rx="5" fill="'+(it[2]||colour||"#2f7d5b")+'"/><text x="'+(110+L)+'" y="'+(y+15)+'" font-size="12" font-weight="700">'+esc(it[3]||"")+'</text>'; }).join("")+'</svg>'; }
var DIAG = {
  conj: bars([["Price",1.4,"#c0392b","range 1.4 ← biggest"],["Battery",1.0,null,"range 1.0"],["Motor",0.6,null,"range 0.6"],["Frame",0.4,null,"range 0.4"]],1.4),
  reg: '<div class="dpeq"><span class="k">Sales</span> = <span class="b">b0</span> + <span class="b">b1</span>·Price <s>p=0.12</s> + <span class="b">b2</span>·Search + <span class="b">b3</span>·Social + <span class="b">b4</span>·Season<small>Cross out what is not significant (p &gt; 0.05). Keep the intercept. Dummy = 0 or 1.</small></div>',
  viu: '<div class="dpeq"><span class="k">Old cost per year</span> = <span class="k">New cost per year</span><small>units × price × replacements + stops × cost per stop &nbsp;=&nbsp; units × <b>VIU</b> × new replacements + new stops × new cost per stop</small></div>',
  senti: bars([["Positive",780,"#2f7d5b","780"],["Neutral",240,"#9aa5a0","240"],["Negative",180,"#c0392b","180"]],800),
  clv: bars([["Month 1",1,"#2f7d5b","100% survive"],["Month 2",0.6,"#2f7d5b","60%"],["Month 3",0.12,"#2f7d5b","12% = 60% × 20%"]],1),
  funnel: bars([["Visitors",20000,"#7fa4f0","20,000"],["Clicks",1298,"#2f7d5b","CTR = clicks ÷ visitors"],["Sales",75,"#c0392b","Conv. = sales ÷ clicks"]],20000),
  ret: '<div class="dpeq"><span class="k">Lifetime</span> = 1 ÷ (1 − retention)<small>Survival = product of retention rates · Acquisition rate = acquired ÷ targeted · Cost per acquired = spend ÷ acquired</small></div>',
  clus: '<div class="dpeq"><span class="k">Least satisfied</span> → look down <b>its</b> column → its <b>highest importance</b> scores = what to fix<small>Importance (1–7) tells what matters to them. Satisfaction tells how they feel now.</small></div>'
};

/* ---------- exercise types ---------- */
var T = {};
var ORDER = [];
function def(id, o){ o.id = id; T[id] = o; ORDER.push(id); }

/* PART C · conjoint: shared table generator */
var PRODS = [
 {n:"Orbit Audio", what:"noise-cancelling headphones", seg:["Commuters","Gamers"], at:[["Battery","20 h","40 h"],["Noise cancelling","Standard","Adaptive"],["Weight","300 g","220 g"]], pr:[149,199,249]},
 {n:"Kaffa", what:"home espresso machine", seg:["Beginners","Coffee lovers"], at:[["Grinder","No","Built-in"],["Milk frother","Manual","Automatic"],["Design","Plastic","Steel"]], pr:[299,399,499]},
 {n:"PulseFit", what:"gym membership", seg:["Students","Professionals"], at:[["Hours","6–22","24/7"],["Classes","None","Unlimited"],["Sauna","No","Yes"]], pr:[29,39,49]},
 {n:"Voltway", what:"electric scooter", seg:["Daily commuters","Weekend riders"], at:[["Range","25 km","45 km"],["Motor","350 W","500 W"],["Folding","No","Yes"]], pr:[499,649,799]},
 {n:"Nordlys", what:"winter jacket", seg:["City wearers","Hikers"], at:[["Insulation","Synthetic","Down"],["Shell","Standard","Waterproof"],["Hood","Fixed","Removable"]], pr:[180,240,300]}
];
function conjTable(m){
  var P = m.p(PRODS), segs = [0,1].map(function(){ var a = P.at.map(function(){ return m.d1(-0.2,1.4); }); var g = m.d1(0.3,0.8); return {ic:m.d1(1.2,2.6), a:a, pr:[0, -Math.round(g*10)/10, -Math.round(g*2*10)/10 - (m.i(0,1)?0.1:0)]}; });
  segs.forEach(function(s){ s.a = s.a.map(function(v){ return Math.abs(v)<0.1 ? 0.3 : v; }); });
  return {P:P, s:segs};
}
function conjRows(c){ var rows = [["Intercept", f(c.s[0].ic,1), f(c.s[1].ic,1)]];
  c.P.at.forEach(function(a,k){ rows.push([a[0]+" "+a[1], "0", "0"]); rows.push([a[0]+" "+a[2], f(c.s[0].a[k],1), f(c.s[1].a[k],1)]); });
  c.P.pr.forEach(function(p,k){ rows.push(["Price: €"+p, f(c.s[0].pr[k],1), f(c.s[1].pr[k],1)]); });
  return '<p class="note">A = '+c.P.seg[0]+' · B = '+c.P.seg[1]+'</p>'+tbl(["Level","A","B"], rows); }
function ranges(s){ return s.a.map(function(v){ return Math.abs(v); }).concat([Math.abs(s.pr[2])]); }
function best(s){ return s.ic + s.a.reduce(function(t,v){ return t + Math.max(0,v); }, 0); }
function bestDesc(c, s){ return c.P.at.map(function(a,k){ return s.a[k]>0 ? a[2] : a[1]; }).concat(["€"+c.P.pr[0]]).join(", "); }

def("cimp", {part:"C", pts:"~1.5 pts", title:"Conjoint: which attribute matters most", diag:"conj",
  guess:{q:"An attribute's importance in conjoint comes from…", o:["Its highest part-worth","The range between its best and worst level","How many levels it has","The intercept"], a:1, why:"Importance = range (best level − worst level). Price often wins because its range runs from 0 down to the most negative level."},
  how:["For each attribute: range = highest part-worth − lowest part-worth (the 0 baseline counts as a level).","Price: range = 0 − (most negative), so use the absolute value.","Relative importance = range ÷ sum of all ranges.","The most important attribute has the largest range. The intercept never counts."],
  gen:function(m){ var c = conjTable(m), si = m.i(0,1), s = c.s[si], r = ranges(s), sum = r.reduce(function(a,b){return a+b;},0), names = c.P.at.map(function(a){return a[0];}).concat(["Price"]), k = m.i(0,3);
    var mx = r.indexOf(Math.max.apply(null,r)); var tie = r.filter(function(v){ return Math.abs(v-r[mx])<0.001; }).length>1;
    if(tie){ s.pr[2] = Math.round((s.pr[2]-0.2)*10)/10; r = ranges(s); sum = r.reduce(function(a,b){return a+b;},0); mx = r.indexOf(Math.max.apply(null,r)); }
    return {story:'<b>'+c.P.n+'</b> runs a rating-based conjoint study for its new '+c.P.what+'. Part-worths (partial benefits) for two segments:', table:conjRows(c),
      parts:[{q:"For <b>"+c.P.seg[si]+"</b>: what is the relative importance of <b>"+names[k]+"</b>? (in %)", a:r[k]/sum*100, tol:0.6, unit:"%"},
             {q:"Which attribute is the most important for "+c.P.seg[si]+"?", ch:names, a:mx}],
      sol:'<p>Ranges for '+c.P.seg[si]+':</p><ul>'+names.map(function(n,j){ return '<li>'+n+': '+(j<3? f(Math.max(0,s.a[j]),1)+" − "+f(Math.min(0,s.a[j]),1) : "0 − ("+f(s.pr[2],1)+")")+' = <b>'+f(r[j],1)+'</b></li>'; }).join("")+'</ul><p>Sum = '+f(sum,1)+'. '+names[k]+' = '+f(r[k],1)+' ÷ '+f(sum,1)+' = <b>'+f(r[k]/sum*100,1)+'%</b>. Largest range: <b>'+names[mx]+'</b>.</p>'}; }});

def("cbest", {part:"C", pts:"~1.5 pts", title:"Conjoint: best configuration and its value", diag:"conj",
  guess:{q:"Total perceived value of a configuration =", o:["Average of its part-worths","Intercept + sum of its part-worths","Sum of part-worths without the intercept","Highest part-worth × 4"], a:1, why:"The model is additive: intercept plus the part-worth of every chosen level (baseline levels add 0)."},
  how:["Best configuration: in every attribute pick the level with the highest part-worth (0 if the alternative is negative).","For price, the best is usually the cheapest level (0).","Total value = intercept + sum of the chosen part-worths.","Compare segments by subtracting their totals."],
  gen:function(m){ var c = conjTable(m), b0 = best(c.s[0]), b1 = best(c.s[1]);
    return {story:'<b>'+c.P.n+'</b> tested its '+c.P.what+'. Part-worths per segment:', table:conjRows(c),
      parts:[{q:"Total perceived value of the best configuration for <b>"+c.P.seg[0]+"</b>?", a:b0, tol:0.02},
             {q:"Same for <b>"+c.P.seg[1]+"</b>?", a:b1, tol:0.02},
             {q:"Which segment values its best configuration more?", ch:c.P.seg.concat(["Equal"]), a:Math.abs(b0-b1)<0.001?2:(b0>b1?0:1)}],
      sol:'<p><b>'+c.P.seg[0]+'</b>: '+bestDesc(c,c.s[0])+' → '+f(c.s[0].ic,1)+c.s[0].a.map(function(v){ return v>0?' + '+f(v,1):''; }).join("")+' + 0 = <b>'+f(b0,1)+'</b></p><p><b>'+c.P.seg[1]+'</b>: '+bestDesc(c,c.s[1])+' → '+f(c.s[1].ic,1)+c.s[1].a.map(function(v){ return v>0?' + '+f(v,1):''; }).join("")+' + 0 = <b>'+f(b1,1)+'</b></p><p>Difference: <b>'+f(Math.abs(b0-b1),1)+'</b>. Negative part-worths are left out by choosing the baseline level instead.</p>'}; }});

def("cprice", {part:"C", pts:"~2 pts", title:"Conjoint: price change by linear interpolation", diag:"conj",
  guess:{q:"Price utility is 0 at €1,800 and −0.7 at €2,200. At €2,050 it is about…", o:["−0.70","−0.44","−0.25","0"], a:1, why:"€2,050 is 250/400 = 62.5% of the way, so −0.7 × 0.625 = −0.4375."},
  how:["Find the two tested prices around the new price: p1 (utility u1) and p2 (utility u2).","Share of the way: (new − p1) ÷ (p2 − p1).","New utility = u1 + (u2 − u1) × share.","New total = old total − old price utility + new price utility. Compare with the threshold."],
  gen:function(m){ var c = conjTable(m), s = c.s[0], p1 = c.P.pr[0], p2 = c.P.pr[1], np = p1 + Math.round((p2-p1)*m.p([0.25,0.4,0.5,0.6,0.75])), sh = (np-p1)/(p2-p1), nu = s.pr[1]*sh, tot = best(s), nt = tot + nu, th = Math.round((nt + m.p([-0.3,-0.15,0.1,0.25]))*10)/10;
    return {story:'<b>'+c.P.n+'</b> wants to raise the price of the best '+c.P.seg[0]+' configuration (now €'+p1+') to <b>€'+np+'</b>. Assume price utility is linear between tested prices. Minimum acceptable value: <b>'+f(th,1)+'</b>.', table:conjRows(c),
      parts:[{q:"New price utility at €"+np+"?", a:nu, tol:0.01},{q:"New total perceived value?", a:nt, tol:0.02},{q:"Is it still above "+f(th,1)+"?", ch:["Yes, the increase is acceptable","No, it falls below the threshold"], a:nt>th?0:1}],
      sol:'<p>Share of the way from €'+p1+' to €'+p2+': ('+np+' − '+p1+') ÷ ('+p2+' − '+p1+') = '+f(sh,3)+'</p><p>New utility = 0 + ('+f(s.pr[1],1)+' − 0) × '+f(sh,3)+' = <b>'+f(nu,4)+'</b></p><p>Best configuration value = '+f(tot,1)+' → new total = '+f(tot,1)+' '+f(nu,4)+' = <b>'+f(nt,2)+'</b> '+(nt>th?'&gt;':'&lt;')+' '+f(th,1)+'.</p>'}; }});

def("cshare", {part:"C", pts:"~1.5 pts", title:"Conjoint: market share simulation", diag:"conj",
  guess:{q:"With a purchase threshold of 4, a respondent whose best option scores 3.8 counts as…", o:["Buying their best option","Buying the cheapest","Not buying","Half a sale"], a:2, why:"Each person buys their highest-value option only if it beats the threshold. Below it, they buy nothing."},
  how:["For each respondent, find the option with the highest total value.","If a threshold is given: count the purchase only if that value is above it.","Share of an option = respondents choosing it ÷ all respondents.","Respondents below the threshold reduce every share."],
  gen:function(m){ var n = 8, th = 4, rows = [], cnt = [0,0,0,0];
    for(var i=0;i<n;i++){ var v = [m.d1(2.4,6.2), m.d1(2.4,6.2), m.d1(2.4,6.2)]; var gd = 0; while((v[0]===v[1]||v[1]===v[2]||v[0]===v[2]) && gd++<50) v = [m.d1(2.4,6.2), m.d1(2.4,6.2), m.d1(2.4,6.2)]; var mx = v.indexOf(Math.max.apply(null,v)); var ch = v[mx]>th ? mx : 3; cnt[ch]++; rows.push(["#"+(i+1)].concat(v.map(function(x){return f(x,1);}))); }
    var k = m.i(0,2), L = ["A","B","C"];
    return {story:'Three bottle designs (A, B, C) were rated in a conjoint study. Total perceived values per respondent are below. Each respondent buys the option with the highest value, but <b>only if it exceeds '+th+'</b>.', table:tbl(["Respondent","A","B","C"], rows),
      parts:[{q:"Predicted market share of option <b>"+L[k]+"</b>? (in %)", a:cnt[k]/n*100, tol:0.6, unit:"%"},{q:"How many respondents buy nothing?", a:cnt[3], tol:0}],
      sol:'<p>Highest value per respondent, kept only if &gt; '+th+': A = '+cnt[0]+', B = '+cnt[1]+', C = '+cnt[2]+', no purchase = '+cnt[3]+'.</p><p>Share of '+L[k]+' = '+cnt[k]+' ÷ '+n+' = <b>'+f(cnt[k]/n*100,1)+'%</b>.</p>'}; }});

/* PART C · regression */
var REG = [
 {n:"Orion Bikes", y:"e-bikes sold per month", x:[["Price","average price (€)"],["SearchAds","search ads (€)"],["SocialAds","social ads (€)"]], d:["Season","1 = peak season"]},
 {n:"Bloomy", y:"bouquets sold per week", x:[["Price","price per bouquet (€)"],["Influencer","influencer spend (€)"],["Flyers","flyer spend (€)"]], d:["Holiday","1 = holiday week"]},
 {n:"Brewlane", y:"cans sold per month (thousands)", x:[["Price","price per can (€)"],["TV","TV spend (€k)"],["Online","online spend (€k)"]], d:["Summer","1 = summer month"]},
 {n:"StayNest", y:"bookings per month", x:[["Price","nightly price (€)"],["Search","search ads (€)"],["Email","email campaigns (€)"]], d:["Festival","1 = festival month"]}
];
function regGen(m){ var M = m.p(REG), co = [m.i(400,1500), -m.d1(0.05,0.9), m.d1(0.2,0.8), m.d1(0.9,1.8), m.i(300,1600)];
  var ns = m.p([1,1,2,3]); var p = [m.p(["0.01","0.02","0.00"]), "0.0"+m.i(1,4), "0.0"+m.i(1,4), "0.0"+m.i(1,4), "0.00"]; p[ns] = "0."+m.p(["12","18","09","26","31"]);
  if(co[2]>=co[3]) co[3] = Math.round((co[2]+0.5)*10)/10;
  return {M:M, b:co, p:p, ns:ns}; }
function regTable(g){ var names = ["Intercept"].concat(g.M.x.map(function(x){return x[0];})).concat([g.M.d[0]]);
  return tbl(["Variable","b","p-value"], names.map(function(n,k){ return [n, f(g.b[k], Math.abs(g.b[k])<10?2:0), g.p[k]]; })); }
function regStory(g){ return '<b>'+g.M.n+'</b> regressed <b>'+g.M.y+'</b> on '+g.M.x.map(function(x){return x[1];}).join(", ")+' and a dummy '+g.M.d[0]+' ('+g.M.d[1]+'). The model is significant overall.'; }

def("rpred", {part:"C", pts:"~1.5 pts", title:"Regression: forecast with the right coefficients", diag:"reg",
  guess:{q:"Price has b = −0.08 with p = 0.12. In the course's forecast, price…", o:["Is included as usual","Is left out (not significant)","Is doubled","Replaces the intercept"], a:1, why:"Course rule: keep the intercept, use only significant coefficients (p ≤ 0.05). The mock solution drops price for exactly this reason."},
  how:["Cross out every coefficient with p > 0.05 (not significant).","Always keep the intercept.","Dummy: multiply by 1 if the case applies (peak, holiday…), else 0.","Forecast = intercept + Σ (significant b × planned value)."],
  gen:function(m){ var g = regGen(m), v = [m.i(5,30)*(g.M.n==="Brewlane"?0.1:100), m.i(2,12)*(g.M.n==="Brewlane"?1:1000), m.i(2,12)*(g.M.n==="Brewlane"?1:1000)], dm = m.i(0,1);
    if(g.M.n==="Brewlane") v[0] = Math.round(v[0]*10)/10;
    var sum = g.b[0], line = [f(g.b[0],0)]; for(var k=1;k<=3;k++){ if(k!==g.ns){ sum += g.b[k]*v[k-1]; line.push(f(g.b[k],2)+" × "+f(v[k-1],v[k-1]%1?1:0)); } }
    if(g.ns!==4){ sum += g.b[4]*dm; line.push(f(g.b[4],0)+" × "+dm); }
    var names = g.M.x.map(function(x){return x[0];});
    return {story:regStory(g), table:regTable(g),
      parts:[{q:"Forecast for a "+(dm?"<b>"+g.M.d[0].toLowerCase()+"</b>":"<b>non-"+g.M.d[0].toLowerCase()+"</b>")+" period with "+names[0]+" = "+f(v[0],v[0]%1?1:0)+", "+names[1]+" = "+f(v[1],0)+", "+names[2]+" = "+f(v[2],0)+"?", a:sum, tol:Math.max(1,Math.abs(sum)*0.005)},
             {q:"Which variable did you leave out?", ch:names.concat(["None"]), a:g.ns-1}],
      sol:'<p>'+names[g.ns-1]+' has p = '+g.p[g.ns]+' &gt; 0.05 → not significant → left out. Intercept kept.</p><p>'+line.join(" + ")+' = <b>'+f(sum,1)+'</b></p>'}; }});

def("rshift", {part:"C", pts:"~1.5 pts", title:"Regression: reallocating a budget", diag:"reg",
  guess:{q:"Moving €3,000 from a channel with b = 0.45 to one with b = 1.20 changes sales by…", o:["+3,600","+2,250","−1,350","0"], a:1, why:"−0.45 × 3,000 + 1.20 × 3,000 = −1,350 + 3,600 = +2,250."},
  how:["Money taken out: −b(from) × amount.","Money put in: +b(to) × amount.","Net change = amount × (b to − b from).","A non-significant channel counts as 0 effect in the course."],
  gen:function(m){ var g = regGen(m); if(g.ns===2||g.ns===3) g.ns = 1, g.p[1] = "0.21", g.p[2] = "0.03", g.p[3] = "0.02"; var amt = m.i(1,8)*(g.M.n==="Brewlane"?1:1000), names = g.M.x.map(function(x){return x[0];}), dir = m.i(0,1), from = dir?2:3, to = dir?3:2;
    var net = amt*(g.b[to]-g.b[from]);
    return {story:regStory(g)+' Total spend stays the same: '+g.M.n+' moves <b>'+f(amt,0)+'</b> from '+names[from-1]+' to '+names[to-1]+'.', table:regTable(g),
      parts:[{q:"Expected net change in "+g.M.y+"?", a:net, tol:Math.max(1,Math.abs(net)*0.005)},{q:"Per € spent, which channel moves sales more?", ch:[names[1],names[2],"Cannot compare"], a:g.b[2]>g.b[3]?0:1}],
      sol:'<p>Out: −'+f(g.b[from],2)+' × '+f(amt,0)+' = '+f(-g.b[from]*amt,0)+'. In: +'+f(g.b[to],2)+' × '+f(amt,0)+' = '+f(g.b[to]*amt,0)+'.</p><p>Net = <b>'+f(net,0)+'</b>. Both channels are in € and significant, so their coefficients can be compared directly.</p>'}; }});

def("rread", {part:"C", pts:"~2 pts", title:"Regression: reading a table (interpretation)", diag:"reg",
  guess:{q:"Two ad channels, both in €, b = 0.45 and b = 1.20, both significant. Which should get more budget?", o:["The 0.45 one","The 1.20 one","Equal","Can't tell from b"], a:1, why:"Same units and both significant: the larger coefficient means more sales per extra €."},
  how:["Significant at 95% ⇔ p ≤ 0.05.","Coefficient = change in Y for +1 unit of X, holding everything else constant.","Dummy coefficient = difference vs the baseline group (0).","Compare sizes only if units are the same; a coefficient is an association, not proof of cause (omitted variables, reverse causality)."],
  gen:function(m){ var g = regGen(m), names = ["Intercept"].concat(g.M.x.map(function(x){return x[0];})).concat([g.M.d[0]]);
    var q3 = m.p([
      {q:"What does the "+g.M.d[0]+" coefficient ("+f(g.b[4],0)+") mean?", ch:["In "+g.M.d[0].toLowerCase()+" periods, "+g.M.y+" are "+f(g.b[4],0)+" higher than in other periods, all else equal","Every extra "+g.M.d[0].toLowerCase()+" day adds "+f(g.b[4],0),"The "+g.M.d[0].toLowerCase()+" causes all sales","It is the forecast when all variables are 0"], a:0},
      {q:"Which is the main limitation of using this model to claim ads <i>cause</i> sales?", ch:["Coefficients show associations: omitted variables or reverse causality may drive them","The intercept is too large","Dummies cannot be used in regression","R² is always too low"], a:0},
      {q:"Is the negative price coefficient a reliable effect here?", ch:[g.p[1]>"0.05"?"No, p > 0.05: not significant":"Yes, p ≤ 0.05: significant", g.p[1]>"0.05"?"Yes, it is negative so it matters":"No, negative coefficients are never significant","Only if R² is above 0.5","Only for the dummy"], a:0}]);
    return {story:regStory(g), table:regTable(g),
      parts:[{q:"Which variable is <b>not</b> significant at the 95% level?", ch:names.slice(1), a:g.ns-1},
             {q:"Per extra €, which ad channel is associated with more "+g.M.y+"?", ch:[g.M.x[1][0],g.M.x[2][0],"Can't compare"], a:(g.ns===2||g.ns===3)?2:(g.b[2]>g.b[3]?0:1)}, q3],
      sol:'<p>p-values: '+names.map(function(n,k){ return n+' '+g.p[k]; }).join(" · ")+'. Not significant: <b>'+names[g.ns]+'</b>.</p><p>'+((g.ns===2||g.ns===3)?'One channel is not significant, so the two cannot be ranked reliably.':'Both channels are in € and significant: '+(g.b[2]>g.b[3]?g.M.x[1][0]:g.M.x[2][0])+' has the larger b.')+'</p><p>Dummy: difference to the baseline group (0), holding everything else constant. Significant ≠ causal.</p>'}; }});

/* PART B */
def("viu", {part:"B", pts:"~3 pts", title:"Value-in-use (with downtime costs)", diag:"viu",
  guess:{q:"A part lasts twice as long. Ignoring downtime, its VIU vs the old price is…", o:["The same","Twice the old price","Half","Can't tell"], a:1, why:"One new part replaces two old ones, so it is worth twice as much. Downtime savings push it even higher."},
  how:["Old yearly cost = units × price × replacements + stops × cost per stop.","New yearly cost = units × VIU × new replacements + new stops × new cost per stop.","Set them equal and solve for VIU.","Buy if price < VIU. Higher downtime costs RAISE the VIU of the longer-lasting product."],
  gen:function(m){ var N = m.p([200,250,400,500]), P = m.p([6,8,12,20,40]), r = m.p([2,3,4]), lf = m.p([2,2,3]), nr = Math.round(r/lf*10)/10, C = m.p([800,1000,1200,2000,3000]), cf = m.p([1,0.5]);
    var base = P*r/nr, viu = (N*P*r + r*C - nr*C*cf)/(N*nr), price = Math.round(viu*m.p([0.7,0.85,1.1,1.25]));
    return {story:'A plant uses <b>'+N+'</b> parts. Each costs <b>€'+P+'</b> and is replaced <b>'+r+'×</b> per year; every replacement needs a stop costing <b>€'+f(C,0)+'</b>. A new part lasts '+lf+'× as long (<b>'+f(nr,1)+'</b> replacements per year)'+(cf<1?' and halves the cost per stop':'; the cost per stop stays the same')+'.',
      table:"", parts:[{q:"VIU ignoring stop costs?", a:base, tol:Math.max(0.05,base*0.01), unit:"€"},{q:"VIU including stop costs?", a:viu, tol:Math.max(0.05,viu*0.01), unit:"€"},{q:"The supplier asks €"+price+". Buy?", ch:["Yes, price < VIU","No, price > VIU"], a:price<viu?0:1}],
      sol:'<p>Without stops: '+N+' × '+P+' × '+r+' = '+N+' × VIU × '+f(nr,1)+' → VIU = <b>'+eur(base,2)+'</b></p><p>With stops: '+f(N*P*r,0)+' + '+r+' × '+f(C,0)+' = '+N+' × VIU × '+f(nr,1)+' + '+f(nr,1)+' × '+f(C*cf,0)+'</p><p>'+f(N*P*r+r*C,0)+' − '+f(nr*C*cf,0)+' = '+f(N*nr,0)+' × VIU → VIU = <b>'+eur(viu,2)+'</b></p><p>'+(price<viu?'€'+price+' &lt; VIU: buy, and the supplier should sell on total cost of ownership.':'€'+price+' &gt; VIU: too expensive.')+'</p>'}; }});

def("senti", {part:"B", pts:"~2 pts", title:"Sentiment and engagement KPIs", diag:"senti",
  guess:{q:"Share of positive sentiment =", o:["Positive ÷ negative","Positive ÷ total mentions","Positive ÷ reach","Positive − negative"], a:1, why:"Share = positive ÷ total (incl. neutral). The course's sentiment RATIO is positive ÷ negative: different measure, check which is asked."},
  how:["Share of positive = positive ÷ total mentions (incl. neutral).","Sentiment ratio (course slide) = positive ÷ negative.","Engagement rate changes are relative: 4.5% × 0.85 = 3.825%.","Conversational depth = comments per post."],
  gen:function(m){ var pl = m.p([["YouTube","LinkedIn"],["Instagram","TikTok"],["X","Reddit"]]), d = [0,1].map(function(){ var tot = m.i(6,14)*100, pos = Math.round(tot*m.d1(0.5,0.78)/10)*10, neg = Math.round((tot-pos)*m.d1(0.3,0.7)/10)*10; return {tot:tot,pos:pos,neg:neg,neu:tot-pos-neg, er:m.d1(1.5,5.5), cm:m.i(12,40)}; });
    var up = m.p([10,15,20,25]), dn = m.p([10,15,20]), e0 = d[0].er*(1+up/100), e1 = d[1].er*(1-dn/100);
    return {story:'A brand tracked a 30-day launch on '+pl[0]+' and '+pl[1]+'.', table:tbl(["Metric",pl[0],pl[1]],[["Total mentions",d[0].tot,d[1].tot],["Positive",d[0].pos,d[1].pos],["Neutral",d[0].neu,d[1].neu],["Negative",d[0].neg,d[1].neg],["Engagement rate",f(d[0].er,1)+"%",f(d[1].er,1)+"%"],["Comments per post",d[0].cm,d[1].cm]]),
      parts:[{q:"Share of positive sentiment on "+pl[0]+"? (in %)", a:d[0].pos/d[0].tot*100, tol:0.2, unit:"%"},{q:"Sentiment ratio (positive ÷ negative) on "+pl[1]+"?", a:d[1].pos/d[1].neg, tol:0.02},
             {q:pl[0]+" engagement rises "+up+"%, "+pl[1]+" falls "+dn+"% (relative). Which ends higher?", ch:pl, a:e0>e1?0:1}],
      sol:'<p>'+pl[0]+': '+d[0].pos+' ÷ '+d[0].tot+' = <b>'+f(d[0].pos/d[0].tot*100,1)+'%</b></p><p>'+pl[1]+' ratio: '+d[1].pos+' ÷ '+d[1].neg+' = <b>'+f(d[1].pos/d[1].neg,2)+'</b></p><p>'+f(d[0].er,1)+'% × '+f(1+up/100,2)+' = '+f(e0,2)+'% vs '+f(d[1].er,1)+'% × '+f(1-dn/100,2)+' = '+f(e1,2)+'% → <b>'+(e0>e1?pl[0]:pl[1])+'</b></p>'}; }});

def("clv", {part:"B", pts:"~3 pts", title:"CLV cohort table (retention, survival, profit)", diag:"clv",
  guess:{q:"Retention 60% in month 2 and 20% in month 3. Survival in month 3 is…", o:["20%","40%","12%","80%"], a:2, why:"Survival multiplies retention rates since acquisition: 0.6 × 0.2 = 0.12."},
  how:["Monthly margin (per customer) = margin per transaction × transactions per month.","Retention_t = customers kept to the end of t ÷ customers at the start of t.","Survival_t = survival_(t−1) × retention_t (month 1 = 100%).","Monthly profit_t = monthly margin_t × survival_t (minus the acquisition cost in month 1). Cumulative = running sum."],
  gen:function(m){ var mg = [m.p([80,100,120,150]), m.p([100,150,200]), m.p([100,150,200])], fr = [m.i(1,3), m.i(3,6), m.i(2,5)], n = m.p([1000,2000,1500]), cac = m.p([150,200,250,400]);
    var r2 = m.p([0.5,0.6,0.7,0.8]), r3 = m.p([0.3,0.4,0.5,0.6]), c2 = n, c3 = Math.round(n*r2), l2 = n - c3, l3 = Math.round(c3*(1-r3));
    var mm = mg.map(function(v,k){ return v*fr[k]; }), sv = [1, r2, r2*r3], pr = [mm[0]-cac, mm[1]*sv[1], mm[2]*sv[2]], cum = [pr[0], pr[0]+pr[1], pr[0]+pr[1]+pr[2]];
    return {story:'An online shop tracked a segment for three months (all values per customer). Acquisition cost: <b>€'+cac+'</b>.', table:tbl(["","Month 1","Month 2","Month 3"],[["Margin per transaction","€"+mg[0],"€"+mg[1],"€"+mg[2]],["Transactions per month",fr[0],fr[1],fr[2]],["Customers at start of month",n,c2,c3],["Customers lost by end of month",0,l2,l3]]),
      parts:[{q:"Monthly margin in month 2? (€)", a:mm[1], tol:0.5, unit:"€"},{q:"Retention rate in month 3? (%)", a:r3*100, tol:0.6, unit:"%"},{q:"Survival rate in month 3? (%)", a:sv[2]*100, tol:0.6, unit:"%"},{q:"Cumulative profit at the end of month 3? (€)", a:cum[2], tol:Math.max(1,Math.abs(cum[2])*0.01), unit:"€"}],
      sol:'<p>Monthly margin: '+mg.map(function(v,k){ return v+' × '+fr[k]+' = '+mm[k]; }).join(" · ")+'</p><p>Retention: month 2 = '+f(c3,0)+' ÷ '+n+' = '+pct(r2,0)+'; month 3 = '+f(c3-l3,0)+' ÷ '+f(c3,0)+' = <b>'+pct(r3,0)+'</b></p><p>Survival: 100% → '+pct(r2,0)+' → '+pct(r2,0)+' × '+pct(r3,0)+' = <b>'+pct(sv[2],1)+'</b></p><p>Profit: '+mm[0]+' − '+cac+' = '+f(pr[0],0)+' · '+mm[1]+' × '+f(sv[1],2)+' = '+f(pr[1],0)+' · '+mm[2]+' × '+f(sv[2],2)+' = '+f(pr[2],1)+'</p><p>Cumulative = <b>€'+f(cum[2],1)+'</b></p>'}; }});

def("funnel", {part:"B", pts:"~2 pts", title:"Website KPIs: CTR, conversion, cost per sale, ROI", diag:"funnel",
  guess:{q:"Conversion rate in the course =", o:["Clicks ÷ visitors","Sales ÷ clicks","Sales ÷ visitors","Revenue ÷ spend"], a:1, why:"CTR = clicks ÷ visitors; conversion = sales ÷ clicks on the product page; ROI = revenue ÷ ad spend."},
  how:["CTR = clicks ÷ visitors.","Conversion rate = sales ÷ clicks.","Cost per sale = ad spend ÷ sales.","ROI (course) = revenue (sales × price) ÷ ad spend."],
  gen:function(m){ var v = m.p([10000,20000,25000]), d = [0,1].map(function(){ var cl = Math.round(v*m.i(40,80)/1000), s = Math.round(cl*m.i(40,100)/1000); return {cl:cl, s:s, p:m.p([49,79,98,108,129]), sp:m.p([1200,1500,1800,2000,2500])}; });
    var roi = d.map(function(x){ return x.s*x.p/x.sp; });
    return {story:'A start-up compares two website versions (same traffic):', table:tbl(["","Version A","Version B"],[["Visitors",f(v,0),f(v,0)],["Clicks on product page",f(d[0].cl,0),f(d[1].cl,0)],["Sales",d[0].s,d[1].s],["Average price","€"+d[0].p,"€"+d[1].p],["Ad spend","€"+f(d[0].sp,0),"€"+f(d[1].sp,0)]]),
      parts:[{q:"CTR of version A? (%)", a:d[0].cl/v*100, tol:0.02, unit:"%"},{q:"Conversion rate of version B? (%)", a:d[1].s/d[1].cl*100, tol:0.02, unit:"%"},{q:"Cost per sale of version A? (€)", a:d[0].sp/d[0].s, tol:0.02, unit:"€"},{q:"Which version has the higher ROI?", ch:["A","B","Equal"], a:Math.abs(roi[0]-roi[1])<0.005?2:(roi[0]>roi[1]?0:1)}],
      sol:'<p>CTR A = '+f(d[0].cl,0)+' ÷ '+f(v,0)+' = <b>'+f(d[0].cl/v*100,2)+'%</b> · Conversion B = '+d[1].s+' ÷ '+f(d[1].cl,0)+' = <b>'+f(d[1].s/d[1].cl*100,2)+'%</b></p><p>Cost per sale A = '+f(d[0].sp,0)+' ÷ '+d[0].s+' = <b>€'+f(d[0].sp/d[0].s,2)+'</b></p><p>ROI: A = '+d[0].s+' × '+d[0].p+' ÷ '+f(d[0].sp,0)+' = '+f(roi[0],2)+' · B = '+d[1].s+' × '+d[1].p+' ÷ '+f(d[1].sp,0)+' = '+f(roi[1],2)+'</p>'}; }});

def("ret", {part:"B", pts:"~1.5 pts", title:"Customer metrics: lifetime, survival, acquisition", diag:"ret",
  guess:{q:"Constant retention of 75% means an average lifetime of…", o:["0.75 years","1.33 years","4 years","7.5 years"], a:2, why:"Lifetime = 1 ÷ (1 − 0.75) = 4 periods."},
  how:["Average lifetime = 1 ÷ (1 − retention); retention = 1 − 1 ÷ lifetime.","Survival after several periods = product of the retention rates.","Acquisition rate = acquired ÷ targeted.","Acquisition cost per customer = spend ÷ acquired (Maru: contact cost ÷ response rate)."],
  gen:function(m){ var L = m.p([2,4,5,8,10]), rr = [m.d1(0.5,0.8), m.d1(0.5,0.8), m.d1(0.5,0.8)], tg = m.p([100000,200000,250000]), aq = Math.round(tg*m.d1(0.1,0.35)/1000)*1000, sp = m.p([1,2,3,4])*1000000, cc = m.p([500,1000,1500]), resp = m.p([0.05,0.1,0.15,0.25]);
    return {story:'A festival organiser looks at its customer metrics.', table:"",
      parts:[{q:"Average customer lifetime is "+L+" years with constant retention. Retention rate? (%)", a:(1-1/L)*100, tol:0.2, unit:"%"},
             {q:"Retention in years 1–3 is "+rr.map(function(x){return pct(x,0);}).join(", ")+". Survival rate after year 3? (%)", a:rr[0]*rr[1]*rr[2]*100, tol:0.3, unit:"%"},
             {q:"It targeted "+f(tg,0)+" people and acquired "+f(aq,0)+". Acquisition rate? (%)", a:aq/tg*100, tol:0.1, unit:"%"},
             {q:"Each contact costs ¥"+cc+" and "+pct(resp,0)+" respond. Acquisition cost per customer? (¥)", a:cc/resp, tol:0.5}],
      sol:'<p>Retention = 1 − 1/'+L+' = <b>'+f((1-1/L)*100,1)+'%</b></p><p>Survival = '+rr.map(function(x){return f(x,1);}).join(" × ")+' = <b>'+f(rr[0]*rr[1]*rr[2]*100,1)+'%</b></p><p>Acquisition rate = '+f(aq,0)+' ÷ '+f(tg,0)+' = <b>'+f(aq/tg*100,1)+'%</b></p><p>Cost per customer = '+cc+' ÷ '+f(resp,2)+' = <b>¥'+f(cc/resp,0)+'</b></p>'}; }});

def("clus", {part:"B", pts:"~2 pts", title:"Reading a cluster (segment) table", diag:"clus",
  guess:{q:"To improve the least satisfied cluster, you focus on…", o:["What all clusters rate highest","What THIS cluster rates most important","The biggest cluster's needs","Its demographics"], a:1, why:"Read that cluster's own importance scores: the aspects it rates highest are what drive its experience."},
  how:["Least satisfied = lowest satisfaction score.","In that cluster's column, the two highest importance scores are the aspects to fix.","A cluster that doesn't care about X has a low importance score for X.","Attractiveness needs size, satisfaction, frequency; GE also needs company strengths, which a table often doesn't give ('not enough information')."],
  gen:function(m){ var asp = ["Retail offer","Events","Design and layout","Loyalty program"], cl = [0,1,2,3].map(function(){ return {imp:asp.map(function(){ return m.d1(1.8,6.8); }), sat:m.d1(3.2,6.2), n:m.i(150,340)}; });
    var sats = cl.map(function(c){return c.sat;}); var guard = 0; while(new Set(sats).size<4 && guard++<50){ cl.forEach(function(c){ c.sat = m.d1(3.2,6.2); }); sats = cl.map(function(c){return c.sat;}); }
    var lo = sats.indexOf(Math.min.apply(null,sats)), im = cl[lo].imp, o = im.map(function(v,k){return [v,k];}).sort(function(a,b){return b[0]-a[0];}), top = [o[0][1],o[1][1]].sort();
    var pairs = [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]], pi = pairs.map(function(p){return p.join();}).indexOf(top.join()), opts = m.sh([pi].concat(m.sh(pairs.map(function(p,k){return k;}).filter(function(k){return k!==pi;})).slice(0,3)));
    var cx = m.i(0,3), lowA = cl[cx].imp.indexOf(Math.min.apply(null,cl[cx].imp));
    return {story:'A shopping centre surveyed visitors (importance 1–7; satisfaction 1–7) and found four clusters.', table:tbl(["","C1","C2","C3","C4"], asp.map(function(a,k){ return [a].concat(cl.map(function(c){return f(c.imp[k],1);})); }).concat([["Satisfaction"].concat(cl.map(function(c){return f(c.sat,1);})),["Size (N)"].concat(cl.map(function(c){return c.n;}))])),
      parts:[{q:"Which cluster is the least satisfied?", ch:["Cluster 1","Cluster 2","Cluster 3","Cluster 4"], a:lo},
             {q:"What should the centre focus on to improve that cluster's experience?", ch:opts.map(function(k){ return asp[pairs[k][0]]+" and "+asp[pairs[k][1]]; }), a:opts.indexOf(pi)},
             {q:"Which aspect is least relevant to Cluster "+(cx+1)+"?", ch:asp, a:lowA}],
      sol:'<p>Lowest satisfaction: <b>Cluster '+(lo+1)+'</b> ('+f(cl[lo].sat,1)+').</p><p>Its importance scores: '+asp.map(function(a,k){return a+' '+f(im[k],1);}).join(", ")+' → top two: <b>'+asp[top[0]]+' and '+asp[top[1]]+'</b>.</p><p>Cluster '+(cx+1)+'\'s lowest importance: <b>'+asp[lowA]+'</b>.</p>'}; }});

/* method choice bank (Part A/B style) */
var MQ = [
 ["You want to know if a redesigned newsletter gets a higher click-through rate than the old one.","A/B test suitable?",["Yes","No"],0,"One change, two versions, random split, one KPI: classic A/B test."],
 ["You want to know if women are more likely to buy your new t-shirt than men are to buy your new shoes.","A/B test suitable?",["Yes","No"],1,"Different products AND different groups: nothing is randomly split, so no A/B test."],
 ["Does changing the checkout button from grey to dark blue raise the share who proceed to checkout?","A/B test suitable?",["Yes","No"],0,"Single design change, randomly shown to two halves of visitors."],
 ["You compare average willingness-to-buy (1–7 scale) between version A and B.","Which test?",["t-test","Chi-square test","Regression R²"],0,"Comparing MEANS of two groups → t-test (KPI: intention)."],
 ["You compare how many people chose version A vs B (yes/no purchase).","Which test?",["t-test","Chi-square test","Pearson r"],1,"Counts/choices, observed vs expected → chi-square (KPI: purchase)."],
 ["The t-test gives p = 0.120, the chi-square test p = 0.007.","What can the manager claim?",["B is better on both","B has a significantly higher choice rate, not a higher average WTB","Neither result means anything","B is better on WTB only"],1,"Only p ≤ 0.05 is significant: choice yes (0.007), WTB no (0.120)."],
 ["Segments are clustered on usage frequency and purchase recency.","Segmentation type?",["Behavioural","Psychographic","Demographic","Geographic"],0,"Observed behaviour (usage, recency) → behavioural. Psychographic = values, lifestyle, attitudes."],
 ["A table gives each cluster's size, satisfaction and visit frequency, but nothing about the company's strengths.","Can you place the clusters in a GE/McKinsey matrix?",["Yes","No, not enough information"],1,"GE needs segment attractiveness AND the company's strengths/competences."],
 ["A start-up wants to measure brand equity from reviews.","Is sentiment analysis alone sufficient?",["Yes","No"],1,"Sentiment captures short-term attitudes; brand equity also needs awareness, loyalty, perceived quality."],
 ["You want to estimate how much customers would pay for each feature combination of a new product before launch.","Best method?",["Conjoint analysis","A/B test","Data mining of past purchases","Focus group"],0,"Conjoint decomposes preferences for whole profiles into part-worths, including price."],
 ["A market changes quickly and there is no purchase history for the new category.","Which value measure is least suitable?",["Behavioural (choice models, data mining)","Perceptual (conjoint)","Objective (VIU)"],0,"Behavioural measures need past purchase data and are not good in dynamic markets."],
 ["A regression coefficient for 'number of reviews' on Airbnb prices is negative and significant.","Does more reviews cause lower prices?",["Yes","Not necessarily: it is an association"],1,"Possible reverse causality (cheaper places get booked and reviewed more) and omitted variables."],
 ["In the simulation (Marker Motion), you get fired if…","Which is a firing rule?",["Profitability below −50% in any quarter","Market share below 10%","Revenue falls once","Satisfaction below 3"],0,"Fired if any quarter < −50% profitability or negative profitability three quarters in a row."],
 ["Marker Motion's Segment D…","is best described as",["Price-sensitive, buys in bulk for large studies","Least price-sensitive, highly technical","Values battery life and needs customisation","Values small sensors and sales reps' expertise"],0,"A: battery + customisation · B: small/light + rep knowledge · C: least price-sensitive, technical · D: price-sensitive bulk."],
 ["Your share of positive sentiment fell but the sentiment ratio (positive ÷ negative) rose.","Possible?",["Yes, if neutral mentions grew while negatives fell","No, they always move together"],0,"Share uses total mentions (incl. neutral); the ratio ignores neutral."]
];
def("method", {part:"A/B", pts:"Part A + B", title:"Pick the right method or reading", diag:"clus",
  guess:{q:"An A/B test needs…", o:["Two versions shown to randomly split groups","Two different products","Two customer segments","A regression"], a:0, why:"One change, random split of one audience, compare one KPI."},
  how:["A/B test: same audience randomly split, one change, one KPI.","Means → t-test; choices/counts → chi-square; only p ≤ 0.05 is significant.","Behavioural segmentation uses observed behaviour; psychographic uses values and lifestyle.","Significant ≠ causal; GE needs attractiveness AND company strengths."],
  gen:function(m){ var idx = m.sh(MQ.map(function(x,k){return k;})).slice(0,3);
    return {story:"Three situations. Pick the answer for each.", table:"", parts:idx.map(function(k){ var x = MQ[k]; return {q:x[0]+" <b>"+x[1]+"</b>", ch:x[2], a:x[3], why:x[4]}; }),
      sol:idx.map(function(k){ return '<p><b>'+esc(MQ[k][2][MQ[k][3]])+'</b>: '+esc(MQ[k][4])+'</p>'; }).join("")}; }});


/* ---------- weights (mock 2026/27 first, 2020 exam second) and real exam questions ---------- */
var W = {viu:[3,"S6"], senti:[3,"S4"], rread:[2,"S9–10"], clus:[2,"S5"], clv:[2,"S8"], cimp:[1.5,"S7"], cbest:[1.5,"S7"], cprice:[1.5,"S7"], rpred:[1.5,"S9–10"], cmix:[1.5,"S7+S9"], method:[1.5,"S4–S6"], rshift:[1,"S9–10"], cshare:[1,"S7"], funnel:[1,"S6"], ret:[1,"S8"]};
var ORION = '<p class="note">A = Daily Commuters · B = Weekend Enthusiasts</p>'+tbl(["Level","A","B"],[["Intercept","1.8","2.2"],["Motor 250 W","0","0"],["Motor 350 W","0.6","0.9"],["Frame alloy","0","0"],["Frame carbon","0.4","0.6"],["Battery 60 km","0","0"],["Battery 90 km","1.0","0.7"],["€1,800","0","0"],["€2,200","−0.7","−0.5"],["€2,600","−1.4","−1.0"]]);
var ORREG = tbl(["","b","p"],[["b0 intercept","1,050","0.02"],["b1 Price (€)","−0.08","0.12"],["b2 SearchAds (€)","0.45","0.02"],["b3 SocialAds (€)","1.20","0.03"],["b4 Season (1 = peak)","1,500","0.00"]]);
var OFF = '<span class="pill solid">official solution</span>', MINE = '<span class="pill prog">no official key · my worked answer</span>';
var MOCK = {
 cimp:{src:"Mock exam 2026/27 · Part C Q1 (Orion Bikes)", q:"For Segment A (Daily Commuters), which attribute is the most important? Show your calculations."+ORION, sol:OFF+"<p>Ranges: motor 0.6 − 0 = 0.6 · frame 0.4 · battery 1.0 · price 0 − (−1.4) = 1.4. Sum 3.4 (motor = 0.6/3.4 = 17.6%). Largest range: <b>price</b>.</p>"},
 cbest:{src:"Mock exam 2026/27 · Part C Q2 (Orion Bikes)", q:"Which configuration would you recommend for each segment, and what is the difference in their total perceived value?"+ORION, sol:OFF+"<p>A: 350 W (+0.6), carbon (+0.4), 90 km (+1.0), €1,800 (0) + 1.8 = <b>3.8</b>. B: 0.9 + 0.6 + 0.7 + 0 + 2.2 = <b>4.4</b>. Difference <b>0.6</b>. Both segments prefer the same configuration.</p>"},
 cprice:{src:"Mock exam 2026/27 · Part C Q3 (Orion Bikes)", q:"Raise the Daily Commuter price from €1,800 to €2,050 (linear price utility). New price utility, new total value, still above 3.2? Implications?"+ORION, sol:OFF+"<p>250 ÷ 400 = 0.625 → −0.7 × 0.625 = <b>−0.4375</b>. 3.8 − 0.4375 = <b>3.36</b> &gt; 3.2 → Orion can raise the price without seriously hurting perceived value.</p>"},
 cshare:{src:"Session 7 class exercise (ESCP Merch bottles)", q:"Options A (plastic, 1000 ml, straw, €12), B (copper, 250 ml, €25), C (steel, 500 ml, €25). Each respondent buys the highest-value bottle only if its value exceeds 4. Market shares?", sol:OFF+"<p>A 5/9 = <b>56%</b>, B 1/9 = <b>11%</b>, C 3/9 = <b>33%</b>. A 10% price rise of A (€13.20, linear interpolation) keeps the same shares.</p>"},
 cmix:{src:"Mock exam 2026/27 · Part C Q6 (Orion Bikes)", q:"Scenario 1: Daily Commuter configuration supported mainly by Search Ads (€8,000/month). Scenario 2: Weekend Enthusiast configuration supported mainly by Social Ads (€8,000/month). Which should Orion prioritise? Use BOTH analyses."+ORION+ORREG, sol:OFF+"<p><b>Step 1, conjoint:</b> Segment B values the configuration more (4.4 vs 3.8). <b>Step 2, regression:</b> Social Ads (b = 1.20) bring almost 3× the sales per € of Search Ads (0.45); both significant. <b>Step 3, integrate:</b> the segment with the highest value matches the most effective channel → <b>Scenario 2</b>: higher perceived value and better media return.</p>"},
 rpred:{src:"Mock exam 2026/27 · Part C Q4 (Orion Bikes)", q:"Non-peak month, price €2,000, €8,000 Search Ads, €5,000 Social Ads. Expected sales?"+ORREG, sol:OFF+"<p>1,050 + 0.45 × 8,000 + 1.20 × 5,000 + 1,500 × 0 = <b>10,650</b>. Price is left out: p = 0.12, not significant.</p>"},
 rshift:{src:"Mock exam 2026/27 · Part C Q5 (Orion Bikes)", q:"Move €3,000 from Search Ads to Social Ads (non-peak). Net change in sales?"+ORREG, sol:OFF+"<p>−0.45 × 3,000 = −1,350; +1.20 × 3,000 = +3,600 → net <b>+2,250</b>. Both significant, so both count.</p>"},
 rread:{src:"Session 12 practice · Exercise 3 (H&amp;M sales forecast)", q:"b (p): outlets 2.12 (&lt;0.05), online spend 1.39 (&lt;0.05), billboard 0.03 (&lt;0.01), TV 0.31 (&lt;0.01), old sales −1.08 (&lt;0.05), new products −0.21 (&gt;0.05). a) strongest impact? b) advertising action? c) sales trend? d) limitation?", sol:MINE+"<p>a) Largest significant b: outlets (2.12) and online spend (1.39), but sizes are only comparable if units match. b) Shift ad budget to <b>online</b> (1.39 per unit vs TV 0.31, billboard 0.03; same units, all significant). c) Old sales −1.08 (significant): higher past sales go with lower current sales → points to a <b>negative trend</b>. d) No R² or intercept given, units differ, associations not causes (omitted variables, e.g. competitors, prices), new products not significant. Improve: standardised coefficients, add controls, test the model fit.</p>"},
 viu:{src:"Mock exam 2026/27 · Part B Ex. 2 (NordicAir)", q:"500 filters at €40, replaced 3× a year, each stop €1,200. New filter: 1.3 replacements a year, stop cost halved, price €60. VIU? Buy? Effect of +25% ground-handling costs?", sol:OFF+"<p>500 × 40 × 3 + 3 × 1,200 = 500 × VIU × 1.3 + 1.3 × 600 → 63,600 = 650 VIU + 780 → VIU = <b>€96.64 ≈ €97</b>. Price €60 &lt; VIU → <b>buy</b> (≈€35 surplus per filter). Handling +25% → saving per stop grows from €600 to €750 → <b>VIU rises</b>. Sell on total cost of ownership and downtime.</p>"},
 senti:{src:"Mock exam 2026/27 · Part B Ex. 1 (Volterra Motors)", q:"YouTube: 1,200 mentions (780 pos, 240 neu, 180 neg), ER 2.8%, 34 comments/post. LinkedIn: 900 (660, 150, 90), ER 4.5%, 22 comments/post. Higher positive share? Depth? Platform for advocacy? ER after LinkedIn −15%, YouTube +20%?", sol:OFF+"<p>YouTube 780/1,200 = 65%; LinkedIn 660/900 = <b>73.3%</b>. Depth: <b>YouTube</b> (34 vs 22 comments). Advocacy among professionals: <b>LinkedIn</b> (higher positive share and ER). After changes: YouTube 2.8 × 1.2 = 3.36%, LinkedIn 4.5 × 0.85 = <b>3.825%</b> → LinkedIn still higher.</p>"},
 clv:{src:"2020 exam · Part B Q2 (e-commerce cohorts)", q:"Segment A: margin/transaction €100, €200, €150; transactions 2, 5, 4; 1,000 customers; lost 0, 400, 480; CAC €250. Fill in A) monthly margin month 1, B–E) retention and survival months 2–3, F–G) profit and cumulative month 3. Segment B ends with cumulative €1,920. Which segment?", sol:MINE+"<p>A) 100 × 2 = <b>200</b> (200 − 250 = −50 ✓). Retention m2 = 600/1,000 = <b>60%</b>, survival <b>60%</b>. Retention m3 = 120/600 = <b>20%</b>, survival 0.6 × 0.2 = <b>12%</b>. Profit m3 = 600 × 0.12 = <b>72</b>, cumulative −50 + 600 + 72 = <b>622</b>. Segment B: 1,200 × 0.7 = 840; 2,800 × 0.35 = 980 → €1,920. Prefer <b>B</b>: higher cumulative profit over the 3-month lifetime despite the higher CAC.</p>"},
 funnel:{src:"Session 6 class exercise (OMG sneakers)", q:"A: 20,000 visitors, 1,298 clicks, 75 sales at €108, €1,800 ads. B: 20,000, 1,056 clicks, 92 sales at €98, €2,000 ads. CTR, conversion, cost per sale, ROI?", sol:OFF+"<p>CTR 6.49% / 5.28% · conversion 5.78% / 8.71% · cost per sale €24.00 / €21.74 · ROI 75 × 108 ÷ 1,800 = 4.50 / 92 × 98 ÷ 2,000 = 4.51 → about the same.</p>"},
 ret:{src:"Session 8 class examples (MadCool)", q:"Lifetime 4 years → retention? Retention 0.55, 0.62, 0.68, 0.73 → survival? 60,000 of 200,000 targeted acquired with €3m → acquisition rate and cost?", sol:OFF+"<p>1 − 1/4 = <b>75%</b> · survival 0.55, 0.34, 0.23, <b>0.17</b> · <b>30%</b> · €3m ÷ 60,000 = <b>€50</b>.</p>"},
 clus:{src:"Session 12 practice · Exercise 2 (shopping centre, 4 clusters)", q:"Satisfaction: C1 5.7, C2 5.3, C3 4.2, C4 3.5. Cluster 4 importance: retail 6.5, events 2.6, design 5.3, loyalty 2.3. Cluster 1: retail 5.8, events 5.1, design 5.6, loyalty 3.4. Cluster 3: design 6.7 (its highest). Least satisfied? Its focus? Cluster 1? Strategy for Cluster 3? GE priority?", sol:MINE+"<p>Least satisfied: <b>Cluster 4</b> (3.5) → focus on <b>retail offer and design/layout</b> (6.5, 5.3). Cluster 1: satisfied, but <b>loyalty program not relevant</b> (3.4, its lowest). Cluster 3: invest in <b>design and layout</b> (6.7). GE: <b>not enough information</b>, the table gives no company strengths.</p>"},
 method:{src:"Session 12 practice · Exercise 1 (A/B test or not?)", q:"a) rebranded vs old newsletter CTR · b) women buying a new t-shirt vs men buying new shoes · c) grey vs dark blue checkout button", sol:MINE+"<p>a) <b>True</b> b) <b>False</b>: different products and groups, no random split c) <b>True</b>.</p>"}
};
def("cmix", {part:"C", pts:"~1.5 pts", title:"Integrate conjoint + regression into one recommendation", diag:"reg", self:true,
  guess:{q:"The integration question is graded on…", o:["The final choice only","Evidence from BOTH analyses, then a choice","The regression alone","Length of the answer"], a:1, why:"The official answer has three steps: conjoint evidence, regression evidence, then why they point the same way."},
  how:["Step 1 · Conjoint: which segment values the offer more (total value), how price-sensitive is it?","Step 2 · Regression: which lever/channel is significant and has the larger effect per € (same units)?","Step 3 · Integrate: match the higher-value segment with the more effective channel; say what you choose and why.","Name the numbers (4.4 vs 3.8; 1.20 vs 0.45). Mention a limitation if time allows (associations, not causes)."],
  gen:function(m){ var c = conjTable(m), g = regGen(m); if(g.ns===2||g.ns===3){ g.ns = 1; g.p[1] = "0.21"; g.p[2] = "0.02"; g.p[3] = "0.01"; }
    var b0 = best(c.s[0]), b1 = best(c.s[1]), hi = b0>=b1?0:1, ch = g.b[2]>g.b[3]?0:1, names = g.M.x.map(function(x){return x[0];});
    return {story:'<b>'+c.P.n+'</b> must choose: Scenario 1 targets <b>'+c.P.seg[0]+'</b> mainly through '+names[1]+'; Scenario 2 targets <b>'+c.P.seg[1]+'</b> mainly through '+names[2]+'. Same budget. Write your answer on paper first (3 steps), then tick what it contained.', table:conjRows(c)+regTable(g),
      parts:[{q:"Your final choice", ch:["Scenario 1","Scenario 2","Neither is clearly better"], a:(hi===0&&ch===0)?0:(hi===1&&ch===1)?1:2},{q:"Did your written answer cite the conjoint values of BOTH segments?", ch:["Yes","No"], a:0},{q:"Did it cite and compare the two significant channel coefficients?", ch:["Yes","No"], a:0}],
      sol:'<p><b>Conjoint:</b> best-configuration value '+c.P.seg[0]+' '+f(b0,1)+' vs '+c.P.seg[1]+' '+f(b1,1)+'. <b>Regression:</b> '+names[1]+' b = '+f(g.b[2],2)+', '+names[2]+' b = '+f(g.b[3],2)+' (both significant, same units). <b>Integrate:</b> '+((hi===0&&ch===0)||(hi===1&&ch===1)?'the higher-value segment and the more effective channel coincide → <b>Scenario '+(hi+1)+'</b>.':'value and channel point in different directions → <b>neither is clearly better</b>; say so, and weigh segment value against channel effect (and segment size, if given).')+'</p>'}; }});

/* ---------- Part A true/false drill (applied statements, all sessions + simulation) ---------- */
var TF = [
 ["A retailer shows a new 'Reserve in Store' button to half its visitors and the old page to the other half, then compares conversion rates. An A/B test is appropriate.",1,"One change, random split, one KPI (mock exam).",6],
 ["Clustering customers on usage frequency and purchase recency is psychographic segmentation.",0,"It is behavioural: observed usage and recency (mock exam).",5],
 ["A higher proportion of positive mentions directly indicates stronger brand equity.",0,"Sentiment is short-term attitude; brand equity also needs awareness, loyalty, perceived quality.",4],
 ["The sentiment ratio in the course is positive mentions divided by negative mentions.",1,"Ratio = positive ÷ negative. Share of positive = positive ÷ total.",4],
 ["A Likert scale generates an ordinal variable in this course.",0,"Course convention: Likert = metric, interval.",2],
 ["Age groups such as 18–24 and 25–34 are ordinal.",1,"Ordered categories → ordinal. Age in exact years → ratio.",2],
 ["The median can be computed for nominal variables.",0,"Median needs an order. Mode works for any variable.",2],
 ["A Pearson correlation of 0 means there is no relationship at all.",0,"It means no LINEAR relationship; a curved one can still exist.",2],
 ["Exploratory research suits ambiguous problems such as 'sales are declining, why?'.",1,"Exploratory = ambiguous; causal = clearly defined (experiments).",1],
 ["Big data analytics mainly analyses cause-effect relationships.",0,"Big data focuses on predictive analytics and correlations.",1],
 ["Under the GDPR, silence can count as consent.",0,"Consent must be affirmative: silence is no consent.",1],
 ["Prescriptive analytics answers 'what is likely to happen?'.",0,"That is predictive. Prescriptive = what should we do.",1],
 ["Innovations are trends in themselves.",0,"Innovations are examples of how a trend exists, not trends.",3],
 ["A micro trend reaches mass adoption within one to two years.",1,"Micro: 1–2 years. Macro: at least 5 years.",3],
 ["Secondary data is usually more time- and cost-effective than primary data.",1,"'Usually' is the slide's word; 'always' would be false.",3],
 ["In k-means clustering, the number of clusters must be fixed in advance.",1,"K-means: yes. Hierarchical: read it from the dendrogram.",5],
 ["Segmentation descriptors explain why segments differ.",0,"Bases explain why (form segments); descriptors profile who they are.",5],
 ["On a perceptual map, brands close together are perceived as similar.",1,"Shorter distance = more similar.",5],
 ["'Identify consumer segments' is a step of positioning analysis.",0,"Positioning starts with 'select target segment'.",5],
 ["Net customer value is benefits minus costs.",1,"Value equation (Lilien).",6],
 ["Perceived risk is a benefit in the customer value equation.",0,"Risk is a cost (monetary, perceived risk, inconvenience).",6],
 ["Higher downtime costs lower the value-in-use of a longer-lasting part.",0,"They RAISE it: fewer stops save more.",6],
 ["Conjoint analysis is a perceptual, constrained measure of customer value.",1,"Perceptual constrained: conjoint and benchmarking.",6],
 ["Behavioural value measures work well in dynamic markets without purchase history.",0,"They need past purchase data and are not good in dynamic markets.",6],
 ["A Type I error means rejecting a null hypothesis that is actually true.",1,"Type I (α) = false alarm. Type II (β) = missing a real effect.",6],
 ["The GE/McKinsey matrix uses market growth and market share as its axes.",0,"That's BCG. GE: industry attractiveness × business unit strength.",7],
 ["In conjoint analysis, respondents directly state the value of each attribute level.",0,"Conjoint is decompositional: values are derived from overall ratings.",7],
 ["The relative importance of an attribute is its range divided by the sum of all ranges.",1,"Range = best − worst level.",7],
 ["The basic conjoint model is additive.",1,"Total value = sum of part-worths (2020 exam).",7],
 ["With conjoint results, market shares of product configurations can be simulated.",1,"Market simulations with a choice rule (e.g. highest value above a threshold).",7],
 ["CLV is a backward-looking measure of past revenues.",0,"CLV is forward-looking: present value of FUTURE net cash flows.",8],
 ["Retention and attrition rates are customer activity metrics.",1,"Activity: AIT, retention/attrition, survival, lifetime duration.",8],
 ["With constant retention of 80%, the average lifetime is 5 periods.",1,"1 ÷ (1 − 0.8) = 5.",8],
 ["The survival rate in period 3 equals the retention rate in period 3.",0,"Survival = product of retention rates since acquisition.",8],
 ["Marketing planning starts by formulating objectives.",0,"It starts with ANALYSIS of the market, then objectives.",9],
 ["The intercept is the observed value of Y when X is zero.",0,"It is the ESTIMATED value of Y when X = 0.",9],
 ["Nominal and ordinal variables can enter a regression as dummy variables.",1,"Transform them into binary dummies (k−1 for k categories).",9],
 ["R² can decrease when an extra independent variable is added.",0,"R² never falls when IVs are added → use adjusted R².",9],
 ["The t-value of a coefficient rises if its standard error falls, coefficient unchanged.",1,"t = coefficient ÷ standard error.",9],
 ["A coefficient with p = 0.09 is significant at the 95% level.",0,"Needs p ≤ 0.05.",9],
 ["A significant regression coefficient proves causality.",0,"Significance ≠ causality (endogeneity: reverse causality, omitted variables).",10],
 ["For a causal claim, x must precede y, be correlated with y, and not be explained by other causes.",1,"Antonakis et al. (2010).",10],
 ["In the Marker Motion simulation, Segment C is the least price-sensitive large-volume segment.",1,"C: highly technical, needs battery life and small sensors.",11],
 ["In the simulation, you are judged only on cumulative profit.",0,"Cumulative profit, cumulative revenue, customer satisfaction and market share.",11],
 ["In the simulation, negative profitability in three quarters in a row gets you fired.",1,"Also any single quarter below −50%.",11],
 ["In Mittal et al.'s meta-analysis (2023), customer satisfaction correlates strongly with retention and word of mouth.",1,"r = 0.60 with retention and 0.68 with WOM: large effects (meta-analysis of 245 articles, Session 8).",8],
 ["Customer satisfaction is more strongly associated with spending than with word of mouth.",0,"Spending r = 0.28 (moderate) vs WOM r = 0.68 (large) in Mittal et al. 2023.",8],
 ["The link between satisfaction and retention is stronger when retention is measured as an intention than as actual behaviour.",1,"Intentions r = 0.65 vs behaviour r = 0.21: stated loyalty overstates real loyalty (Mittal et al. 2023).",8],
 ["Customer satisfaction has a larger association with firm-level financial outcomes (profit, stock returns) than with customer-level outcomes such as retention.",0,"Firm-level links are small (profit r = 0.10, stock returns 0.08) compared with retention 0.60 (Mittal et al. 2023).",8],
 ["In B2B markets the satisfaction–retention link is weaker than in B2C markets.",0,"It is stronger in B2B (r = 0.66) than in B2C (r = 0.55), Mittal et al. 2023.",8],
 ["Coding 12 forum excerpts about Patagonia's repair service gives a sentiment ratio that represents all Patagonia customers.",0,"A small, self-selected forum sample is not representative; complaints are over-represented (Session 4 add-on).",4],
 ["In social listening, Google Trends data show how positively people feel about a topic.",0,"Google Trends shows relative search interest over time, not sentiment (Session 4 Ryanair add-on).",4]
];

ORDER.sort(function(a,b){ return W[b][0]-W[a][0]; });
/* ---------- progress ---------- */
function status(id){ var L = S.log[id]||[], days = {}; L.forEach(function(e){ if(e.ok && !e.help) days[e.d] = 1; }); var n = Object.keys(days).length;
  return n>=2 ? "ready" : n===1 ? (days[today()] ? "one-today" : "one") : L.length ? "tried" : "new"; }
var SLAB = {ready:"Exam-ready", "one-today":"1 of 2 · next one on another day", one:"1 of 2 · do it today", tried:"Started", "new":"Not started"};
function freshSeed(){ return Math.floor(Math.random()*1e9); }
function cur(id){ var c = S.cur[id]; if(!c){ c = S.cur[id] = {seed:freshSeed(), ans:{}, checked:false, help:false}; save(); } return c; }

/* ---------- views ---------- */
function partOf(id){ return T[id].part; }
function ladder(){
  var groups = [["C","Part C · mini case (≈ 8 points)"],["B","Part B · short exercises (≈ 10 points)"],["A/B","Methods and readings"]];
  var ready = ORDER.filter(function(id){ return status(id)==="ready"; }).length;
  var h = '<section class="card dpfin"><div class="eyebrow">MM03 · Tue 15 Dec · finish at 12:00</div><div class="big">'+ready+'<span style="font-size:22px"> of '+ORDER.length+'</span></div><p>exercise types exam-ready</p>'+
    '<div class="dplane">'+ORDER.map(function(id){ return '<i class="'+status(id)+'"></i>'; }).join("")+'</div>'+
    '<p class="note">Exam-ready = two correct answers <b>without help</b> on <b>different days</b> (spaced retrieval). Each try uses fresh numbers.</p></section>';
  var nxt = ORDER.filter(function(id){ var s = status(id); return s==="one" || s==="new" || s==="tried"; })[0];
  if(nxt) h += '<a class="btn" href="#dm/x/'+nxt+'">Next: '+esc(T[nxt].title)+'</a>';
  h += '<a class="btn ghost" href="#dm/tf">Part A · true/false drill ('+TF.length+' statements)</a><a class="btn ghost" href="#dm/cheat">Your A4 cheat sheet (print double-sided)</a>';
  h += '<section class="card"><h2>All exercise types, highest predicted points first</h2><p class="note">Weights: this year\'s mock first, the 2020 exam second. The real exam is longer than the mock, so nothing is safe to skip.</p>'+ORDER.map(function(id){ var s = status(id);
    return '<a class="dprow" href="#dm/x/'+id+'"><i class="dot '+s+'"></i><span><b>'+esc(T[id].title)+'</b><br><span class="note">≈'+W[id][0]+' pts · Part '+T[id].part+' · '+W[id][1]+' · '+SLAB[s]+'</span></span></a>'; }).join("")+'</section>';
  return h;
}
function norm(v){ v = String(v||"").replace(/[€¥%\s]/g,"").replace(/[−–]/g,"-"); if(/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(v)) v = v.replace(/,/g,""); else v = v.replace(",","."); return v; }
function partOk(p, v){ if(p.ch) return +v===p.a; var x = parseFloat(norm(v)); return !isNaN(x) && Math.abs(x - p.a) <= (p.tol||0) + 1e-9; }
function exView(id){
  var t = T[id], c = cur(id), ex = t.gen(mk(rng(c.seed))), seen = S.seen[id];
  var h = '<a class="back" href="#dm/prep">← Exam prep</a><div class="stack"><div class="eyebrow">Part '+t.part+' · '+t.pts+' · '+SLAB[status(id)]+'</div><h1>'+esc(t.title)+'</h1></div>';
  if(!seen){ var g = t.guess, gp = S.seen["g_"+id];
    h += '<section class="card"><div class="eyebrow">Your guess first</div><p class="lead">'+esc(g.q)+'</p><div class="opts">'+g.o.map(function(o,k){ return '<button type="button" class="opt" data-dpg="'+id+'|'+k+'" aria-pressed="'+(gp===k)+'">'+esc(o)+'</button>'; }).join("")+'</div>';
    if(gp!==undefined) h += '<p class="pl-calm"><b>'+(gp===g.a?'Right. ':'Not quite. ')+'</b>'+esc(g.why)+'</p>'+DIAG[t.diag]+'<h2>How it works</h2><ol class="dphow">'+t.how.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ol><button class="btn" data-dpseen="'+id+'">Try one with fresh numbers</button>';
    return h+'</section>'; }
  var mk2 = MOCK[id];
  if(mk2){ var ms = S.seen["m_"+id];
    h += '<details class="card dpmock"'+(S.seen["mo_"+id]?'':' open')+'><summary><b>The real exam question</b> · '+mk2.src+'</summary><p>'+mk2.q+'</p><p class="note">Try it on paper first. Then compare.</p>'+(ms?'<div class="dpsol">'+mk2.sol+'</div><button class="btn ghost small" data-dpmo="'+id+'">Done, collapse</button>':'<button class="btn small" data-dpms="'+id+'">Show the solution</button>')+'</details>'; }
  h += '<section class="card"><div class="eyebrow">Fresh numbers · counts towards exam-ready</div><p>'+ex.story+'</p>'+ex.table+'</section>';
  ex.parts.forEach(function(p,k){ var v = c.ans[k], ok = c.checked && partOk(p, v);
    h += '<section class="card dpq'+(c.checked?(ok?' ok':' no'):'')+'"><p><b>'+(k+1)+'.</b> '+p.q+'</p>';
    if(p.ch) h += '<div class="opts">'+p.ch.map(function(o,j){ return '<button type="button" class="opt'+(c.checked&&j===p.a?' right':'')+'" data-dpc="'+id+'|'+k+'|'+j+'" aria-pressed="'+(String(v)===String(j))+'"'+(c.checked?' disabled':'')+'>'+esc(o)+'</button>'; }).join("")+'</div>';
    else h += '<div class="dpin"><input inputmode="decimal" autocomplete="off" data-dpi="'+id+'|'+k+'" value="'+esc(v||"")+'"'+(c.checked?' disabled':'')+' placeholder="your answer'+(p.unit?' ('+p.unit+')':'')+'">'+(c.checked?'<span>'+(ok?'✓':'✗ '+f(p.a, Math.abs(p.a)<10?2:Math.abs(p.a)<1000?1:0))+'</span>':'')+'</div>';
    if(c.checked && p.why) h += '<p class="note">'+esc(p.why)+'</p>';
    h += '</section>'; });
  if(!c.checked) h += '<div class="two"><button class="btn ghost" data-dphelp="'+id+'">Show the method (counts as help)</button><button class="btn" data-dpcheck="'+id+'">Check my answers</button></div>'+(c.help?'<section class="card">'+DIAG[t.diag]+'<ol class="dphow">'+t.how.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ol></section>':'');
  else { var all = ex.parts.every(function(p,k){ return partOk(p, c.ans[k]); });
    h += '<section class="card dpsol"><div class="eyebrow">'+(all?(c.help?'All correct, with help: does not count towards exam-ready':'All correct without help ✓'):'Worked solution')+'</div>'+ex.sol+'</section>'+
      '<div class="two"><a class="btn ghost" href="#dm/prep">Back to the ladder</a><button class="btn" data-dpnew="'+id+'">New numbers</button></div>'; }
  return h;
}
function tfView(){
  var st = S.tf, order = st.order && st.order.length===TF.length ? st.order : (st.order = TF.map(function(x,k){return k;}).sort(function(){return Math.random()-0.5;}), st.i = 0, st.ok = 0, st.n = 0, save(), st.order);
  var i = st.i||0; if(i>=TF.length){ return '<a class="back" href="#dm/prep">← Exam prep</a><section class="card"><h2>Round done: '+st.ok+' of '+st.n+' right</h2><p class="lead">Statements you missed come back first next round.</p><button class="btn" data-tfreset="1">Start a new round</button></section>'; }
  var x = TF[order[i]], a = st.a;
  var h = '<a class="back" href="#dm/prep">← Exam prep</a><div class="eyebrow">Part A drill · '+(i+1)+' of '+TF.length+' · Session '+x[3]+' · '+st.ok+' right so far</div><section class="card"><p class="lead">'+esc(x[0])+'</p><div class="two"><button class="btn'+(a===1?(x[1]===1?' good':' bad'):'')+'" data-tf="1"'+(a!==undefined?' disabled':'')+'>True</button><button class="btn'+(a===0?(x[1]===0?' good':' bad'):'')+'" data-tf="0"'+(a!==undefined?' disabled':'')+'>False</button></div>';
  if(a!==undefined) h += '<p class="pl-calm"><b>'+(a===x[1]?'Right. ':'It is '+(x[1]?'TRUE':'FALSE')+'. ')+'</b>'+esc(x[2])+'</p><button class="btn" data-tfnext="1">Next statement</button>';
  return h+'</section>';
}
function cheat(){
  return '<div class="dpcheat"><div class="noprint"><a class="back" href="#dm/prep">← Exam prep</a><p class="note">Allowed: one A4 sheet, both sides. Print this page double-sided (it fits 2 pages at 100%), then add your own notes in the margins: writing it yourself helps you remember it.</p><button class="btn" onclick="window.print()">Print</button></div>'+
  '<section class="cs"><h3>MM03 cheat sheet · side 1: calculations</h3>'+
  '<h4>Website / funnel KPIs (S6)</h4><p>CTR = clicks ÷ visitors · Conversion = sales ÷ clicks · Cost per sale = ad spend ÷ sales · ROI = revenue ÷ ad spend · CAC = marketing costs ÷ customers acquired (optimise, has a time window) · Funnel: Awareness → Interest → Consideration → Intent (not AIDA)</p>'+
  '<h4>Value-in-use (S6)</h4><p>Old yearly cost = units × price × replacements + stops × cost/stop = units × VIU × new replacements + new stops × new cost/stop → solve VIU. No stops: VIU = price × old repl. ÷ new repl. Buy if price &lt; VIU. Higher downtime cost → VIU ↑. Sell on total cost of ownership. Supplier margins irrelevant.</p>'+
  '<h4>Sentiment / social (S4)</h4><p>Share positive = pos ÷ total (incl. neutral) · Sentiment ratio = pos ÷ neg · Relative change: 4.5% × 0.85 · Depth = comments per post · Sentiment alone ≠ brand equity</p>'+
  '<h4>Customer metrics (S8)</h4><p>Market share = own ÷ total · Sales growth = Δsales ÷ sales(t−1) · Acquisition rate = acquired ÷ targeted · Cost/acquired = spend ÷ acquired = contact cost ÷ response rate · Retention_t = kept ÷ start of t · Attrition = 1 − retention · Survival_t = survival_(t−1) × retention_t · Lifetime = 1 ÷ (1 − r) · r = 1 − 1/lifetime · Simple CLV = lifetime revenues − acquisition cost</p>'+
  '<h4>Cohort table</h4><p>Monthly margin (per customer) = margin/transaction × transactions · Profit_t = monthly margin × survival_t (month 1: − CAC) · Cumulative = running sum · Compare segments on cumulative profit over the lifetime</p>'+
  '<h4>Conjoint (S7)</h4><p>Range = best − worst level (baseline 0 counts; price = 0 − most negative) · Importance = range ÷ Σ ranges · Total value = intercept + Σ part-worths · Best config: highest level per attribute, cheapest price · Profiles = multiply levels; parameters = sum of levels · Interpolation: u = u1 + (u2 − u1) × (p − p1)/(p2 − p1) · Share: each buys highest value only if &gt; threshold; share = buyers ÷ all · Max WTP: price where value hits threshold or 2nd-best option</p>'+
  '<h4>Regression (S9–10)</h4><p>Forecast = intercept + Σ significant b × x (drop p &gt; 0.05; keep intercept) · Dummy: × 1 or 0; k categories → k−1 dummies; read vs baseline · Reallocate €X: X × (b_to − b_from) · b = change in Y per +1 X, all else constant · Compare b only if same units (and significant) · R² = explained ÷ total (0–1); adjusted R² for many IVs · F = whole model; t = coefficient (t = b ÷ SE) · Residual = observed − estimated · OLS minimises Σ squared residuals</p></section>'+
  '<section class="cs"><h3>Side 2: concepts and traps (true/false)</h3>'+
  '<h4>S1 · Data, analytics, ethics</h4><p>Research types: exploratory (ambiguous) · descriptive (aware; surveys, hypotheses in advance) · causal (clearly defined; experiments). Analytics: descriptive (what), diagnostic (why), predictive (what will), prescriptive (what to do). Big data = predictive, correlations. GDPR (May 2018): silence ≠ consent; rights: breach info, portability, copy, deletion. DSA: all digital services, strictest for &gt;45m users. Data as tool / industry (sell data) / strategy (new business models). Zuboff: behavioural surplus; GDPR not enough.</p>'+
  '<h4>S2 · Statistics</h4><p>Nominal (no order) · ordinal (ordered: age groups, purchase frequency, rank order, emotions) · interval (Likert, NPS, IQ; no true 0) · ratio (age in years, income; true 0). Mode any · median not nominal · mean/variance/SD metric only. Pearson r: linear, metric; r = 0 ≠ no relation. CSAT = 4–5 ÷ n · CES = 5–7 ÷ n · NPS = loyalty (−100..+100). Pie ≤ 6–7 slices, bar ≤ 10.</p>'+
  '<h4>S3 · Trends</h4><p>Trend = basic needs (rarely change) + drivers of change (shifts long-term, triggers short-term) + innovations (examples, not trends). Micro 1–2 y · macro ≥ 5 y. Canvas: ANALYSE (inspirations, needs, drivers, emerging expectations) → APPLY (innovation potential, who/personas = fictional). Evaluate: maturity, industry, locality. Look at OTHER industries. Secondary data usually cheaper.</p>'+
  '<h4>S4 · Social listening</h4><p>6 steps: objectives → collection → analysis → insights → engagement → monitoring. Tokenization = split; stemming = root form; TF-IDF = term weight. Visual: &gt;80% untapped.</p>'+
  '<h4>S5 · STP</h4><p>Bases form segments (why); descriptors profile (who). Behavioural = usage, recency. K-means: k fixed in advance; hierarchical not. Similar within, different between. Attractiveness: size/growth, structural (incl. saturation), product-market fit. GE: attractiveness × strengths (weak+low = exit; strong+low = protect). Positioning starts with target segment. Perceptual map: closer = similar; brand association map: qualitative, no axes.</p>'+
  '<h4>S6 · Value and testing</h4><p>Value = benefits (functional, psychological, economical) − costs (monetary, risk, inconvenience). Objective: engineering, indirect survey, VIU · perceptual unconstrained: focus groups, direct survey, importance ratings · constrained: conjoint, benchmarking · behavioural: choice models, data mining (need history). H0 = no effect; Type I = reject true H0 (α 5%). A/B: random split, one change; t-test = means (WTB), chi-square = choices.</p>'+
  '<h4>S7 · Portfolio and conjoint</h4><p>BCG: growth × share (stars, cows, dogs, question marks). GE: industry attractiveness × business unit strength (expanded BCG). Conjoint = decompositional, additive; Green &amp; Rao 1971. Characteristics objective, attributes subjective.</p>'+
  '<h4>S8 · CRM and CLV</h4><p>CRM maximises lifetime value of each typical customer; loyalty declining, acquisition costs rising. CLV = PV of future cash flows: forward-looking, predictive not precise, average customer of a segment. Metrics: traditional, acquisition, activity.</p>'+
  '<h4>S9–10 · Regression and causality</h4><p>Planning: analysis → objectives → strategy → implementation → control. DV metric; simple = 1 IV. Intercept = ESTIMATED Y at X = 0. Significant ≠ causal: endogeneity (reverse causality, omitted variables); causal needs precede + correlate + no other cause; exogenous = causal. Non-significant ≠ no relation.</p>'+
  '<h4>S11 · Simulation (Marker Motion)</h4><p>Fired if any quarter &lt; −50% profitability or 3 negative quarters in a row. Judged on cumulative profit, revenue, satisfaction, market share. A: battery + customisation · B: small/light + rep knowledge · C: least price-sensitive, technical · D: price-sensitive bulk · small via distributors: price, easy integration.</p></section></div>';
}

function view(r){
  if(r==="dm/prep") return '<div class="stack"><h1>DDM exam prep</h1><p class="lead">The exam is 20 points: Part A true/false (≈2), Part B short exercises (≈10), Part C mini case on conjoint and regression (≈8). Ordered by points.</p></div>'+ladder();
  var m = r.match(/^dm\/x\/([a-z]+)$/); if(m && T[m[1]]) return exView(m[1]);
  if(r==="dm/tf") return tfView();
  if(r==="dm/cheat") return cheat();
  return '<p>Not found.</p>';
}
var bound = false;
function after(r){
  if(bound) return; bound = true;
  var app = document.getElementById("app");
  function rerender(){ if(window.dmRender) window.dmRender(); }
  app.addEventListener("click", function(e){ var b = e.target.closest("[data-dpms],[data-dpmo],[data-dpg],[data-dpseen],[data-dpc],[data-dpcheck],[data-dphelp],[data-dpnew],[data-tf],[data-tfnext],[data-tfreset]"); if(!b) return;
    var d = b.dataset, rr = (location.hash||"").replace("#",""), id;
    if(d.dpms){ S.seen["m_"+d.dpms] = 1; }
    else if(d.dpmo){ S.seen["mo_"+d.dpmo] = 1; }
    else if(d.dpg){ var q = d.dpg.split("|"); S.seen["g_"+q[0]] = +q[1]; }
    else if(d.dpseen){ S.seen[d.dpseen] = 1; }
    else if(d.dpc){ var q2 = d.dpc.split("|"); cur(q2[0]).ans[q2[1]] = +q2[2]; }
    else if(d.dphelp){ cur(d.dphelp).help = true; }
    else if(d.dpcheck){ id = d.dpcheck; var c = cur(id); [].slice.call(document.querySelectorAll('[data-dpi^="'+id+'|"]')).forEach(function(inp){ c.ans[inp.dataset.dpi.split("|")[1]] = inp.value; });
      var ex = T[id].gen(mk(rng(c.seed))), ok = ex.parts.every(function(p,k){ return partOk(p, c.ans[k]); }); c.checked = true;
      (S.log[id] = S.log[id]||[]).push({d:today(), ok:ok, help:!!c.help}); }
    else if(d.dpnew){ S.cur[d.dpnew] = {seed:freshSeed(), ans:{}, checked:false, help:false}; window.scrollTo(0,0); }
    else if(d.tf){ S.tf.a = +d.tf; S.tf.n = (S.tf.n||0)+1; var x = TF[S.tf.order[S.tf.i]]; if(+d.tf===x[1]) S.tf.ok = (S.tf.ok||0)+1; else (S.tf.miss = S.tf.miss||[]).push(S.tf.order[S.tf.i]); }
    else if(d.tfnext){ S.tf.i++; delete S.tf.a; }
    else if(d.tfreset){ var miss = (S.tf.miss||[]).filter(function(v,k,a){ return a.indexOf(v)===k; }); var rest = TF.map(function(x,k){return k;}).filter(function(k){ return miss.indexOf(k)<0; }).sort(function(){return Math.random()-0.5;}); S.tf = {order:miss.concat(rest), i:0, ok:0, n:0}; }
    save(); rerender(); });
  app.addEventListener("input", function(e){ var i = e.target.dataset && e.target.dataset.dpi; if(!i) return; var q = i.split("|"); cur(q[0]).ans[q[1]] = e.target.value; save(); });
}
window.DMP = {view:function(r){ sync(); return view(r); }, after:function(r){ sync(); return after(r); }, T:T, TF:TF, status:function(){ sync(); return status.apply(null, arguments); }};
if(typeof render==='function' && /^#dm\//.test(location.hash||'')) setTimeout(render, 0);
})();
