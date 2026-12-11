/* DDM: timed full mock (official 2026/27 mock + Session 12 debrief answers) and Session 4 add-on exercises. */
(function(){
var KEY = "dmmock1";
function L(){ try{ return JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ return {}; } }
function SV(s){ try{ localStorage.setItem(KEY, JSON.stringify(s)); }catch(e){} }
function esc(t){ return String(t==null?"":t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }
function tb(h, rows, left){ return '<div class="dpt'+(left?' dmleft':'')+'"><table><thead><tr>'+h.map(function(x){return '<th>'+x+'</th>';}).join("")+'</tr></thead><tbody>'+rows.map(function(r){ return '<tr>'+r.map(function(c,i){ return i?'<td>'+c+'</td>':'<th>'+c+'</th>'; }).join("")+'</tr>'; }).join("")+'</tbody></table></div>'; }

var VOLT = tb(["Metric","YouTube","LinkedIn"],[["Total mentions","1,200","900"],["Positive","780","660"],["Neutral","240","150"],["Negative","180","90"],["Reach","1,000,000","480,000"],["Engagement rate","2.8%","4.5%"],["Avg comments per post","34","22"]]);
var ORION = tb(["Partial benefits","A · Daily Commuters","B · Weekend Enthusiasts"],[["Intercept","1.8","2.2"],["Motor 250 W","0","0"],["Motor 350 W","0.6","0.9"],["Frame alloy","0","0"],["Frame carbon","0.4","0.6"],["Battery 60 km","0","0"],["Battery 90 km","1.0","0.7"],["€1,800","0","0"],["€2,200","−0.7","−0.5"],["€2,600","−1.4","−1.0"]]);
var OREG = '<p class="note">Sales = b0 + b1·Price + b2·SearchAds + b3·SocialAds + b4·Season (1 = peak). Sales in units per month; spend in €. Model significant overall.</p>'+tb(["","b","p"],[["b0 intercept","1,050","0.02"],["b1 Price","−0.08","0.12"],["b2 SearchAds","0.45","0.02"],["b3 SocialAds","1.20","0.03"],["b4 Season","1,500","0.00"]]);

/* each item: id, part, pts, q, ch (options) + a (index) or open:true, sol */
var M = [
 {sec:"Part A · True/false on applied theory (8 questions, 2 points in the real exam; the mock shows 3)"},
 {id:"a1", pts:0.25, q:"NovaRetail, a fashion retailer, wants to test if adding a 'Reserve in Store' button increases purchases. It shows the new version to half of its visitors and the original to the other half, then compares conversion rates. Using an A/B test is an appropriate method to determine whether the new feature improves conversions.", ch:["True","False"], a:0, sol:"True: one change, a random split of visitors and one KPI (conversion) is exactly what an A/B test needs."},
 {id:"a2", pts:0.25, q:"A start-up wants to analyse customer reviews to measure brand equity. A sufficient method is sentiment analysis, assuming a higher proportion of positive mentions directly indicates stronger brand equity.", ch:["True","False"], a:1, sol:"False: sentiment analysis captures short-term attitudes or emotions, not the full construct of brand equity, which also includes awareness, loyalty and perceived quality."},
 {id:"a3", pts:0.25, q:"ModoCasa segments customers on how often they use and update connected devices (usage frequency and purchase recency) and clusters them for retention campaigns. This is psychographic segmentation, since it captures attitudes and lifestyles rather than behaviours.", ch:["True","False"], a:1, sol:"False: usage frequency and recency are behavioural variables. Psychographic segmentation would use values, interests or lifestyles."},
 {sec:"Part B · Exercise 1: Consumer sentiment and engagement (Volterra Motors, 3 points)", ctx:"Volterra Motors, an Italian EV start-up, launched its first premium model, the V1 Roadster (an electric convertible). It tracked sentiment and engagement on YouTube and LinkedIn over the first 30 days."+VOLT},
 {id:"b11", pts:0.75, q:"Which platform recorded the higher share of positive sentiment?", ch:["YouTube","LinkedIn","Equal","Cannot determine"], a:1, sol:"LinkedIn: 660 ÷ 900 = 73.3% vs YouTube 780 ÷ 1,200 = 65%."},
 {id:"b12", pts:0.75, q:"Which platform shows greater conversational depth?", ch:["YouTube","LinkedIn","Both equal","None drive conversation"], a:0, sol:"YouTube: 34 comments per post vs 22."},
 {id:"b13", pts:0.75, q:"If the goal shifts from brand awareness to building advocacy and trust among professionals, which platform should Volterra focus on?", ch:["YouTube, for scale and entertainment value","LinkedIn, for high positive sentiment and engagement rate","YouTube, because comments are longer","Both platforms equally"], a:1, sol:"LinkedIn: the higher positive share (73.3%) and engagement rate (4.5%) among a professional audience fit advocacy and trust."},
 {id:"b14", pts:0.75, q:"Halfway through, LinkedIn's engagement rate fell by 15% and YouTube's rose by 20% (relative to the table); reach stayed constant. Which platform ended with the higher engagement-to-reach ratio, and what does it suggest?", ch:["YouTube: audiences gravitate to immersive video; LinkedIn shows message saturation","LinkedIn: even after the dip, interactions per impression stayed stronger; credibility-led content converts better per exposure","YouTube: the improvement comes from a reach contraction","LinkedIn: comment depth is greater than on YouTube"], a:1, sol:"LinkedIn: 4.5% × 0.85 = 3.825% vs YouTube 2.8% × 1.2 = 3.36%. (d) is wrong because YouTube has more comments per post."},
 {sec:"Part B · Exercise 2: Value-in-use (NordicAir, 3 points)", ctx:"NordicAir uses 500 cabin air filters per aircraft. Each costs €40 and is replaced 3 times a year; each replacement stop costs €1,200 in labour and lost aircraft time. AeroClean's new filter lasts 9 months (1.3 replacements a year), installs twice as fast and cuts the cost per stop by 50%. Proposed price: €60 per filter."},
 {id:"b21", pts:0.75, q:"What is the value-in-use (VIU) of the new filter (rounded to the nearest integer)?", ch:["€80","€93","€97","€143"], a:2, sol:"Current annual cost: 500 × 40 × 3 + 3 × 1,200 = 63,600. New: 500 × VIU × 1.3 + 1.3 × 600 = 650·VIU + 780. Set equal: VIU = (63,600 − 780) ÷ 650 = €96.6 ≈ €97."},
 {id:"b22", pts:0.75, q:"If the new filter sells at €60, what do you recommend?", ch:["Purchase the new filters","Do not purchase","Cannot decide without a discount rate","Postpone until cost decreases"], a:0, sol:"Buy: the price (€60) is below the VIU (€97), so NordicAir gains about €37 per filter."},
 {id:"b23", pts:0.75, q:"Next year ground-handling costs rise by 25%. How does this affect the VIU?", ch:["VIU decreases","VIU increases, strengthening the business case","VIU stays the same","Insufficient data"], a:1, sol:"VIU increases: each avoided stop saves more money, and the new filter needs fewer and cheaper stops."},
 {id:"b24", pts:0.75, q:"What strategic insight should AeroClean's sales team draw?", ch:["Compete on lowest unit price only","Position filters as eco-friendly innovation","Emphasise total cost of ownership and downtime savings","Focus on increasing the margin per filter"], a:2, sol:"Sell on total cost of ownership and downtime savings: the filter is 50% more expensive per unit but cheaper to own."},
 {sec:"Part C · Mini case: Orion Bikes (8 points)", ctx:"Orion Bikes, a premium e-bike company, launches the urban Orion CityOne for two segments: Daily Commuters (A) and Weekend Enthusiasts (B). It ran a conjoint analysis (attributes: motor 250/350 W, frame alloy/carbon, battery 60/90 km, price €1,800/€2,200/€2,600) and a regression on 12 months of sales."+ORION},
 {id:"c1", pts:1.5, open:true, q:"For Segment A (Daily Commuters), which attribute is the most important? Show your calculations.", sol:"Ranges: motor 0.6 − 0 = 0.6 · frame 0.4 · battery 1.0 · price 0 − (−1.4) = 1.4. Sum = 3.4. Importance: price 41%, battery 29%, motor 18%, frame 12%. Most important: <b>price</b>."},
 {id:"c2", pts:1.5, open:true, q:"Which configuration would you recommend for each segment, and what is the difference in their total perceived value?", sol:"Both: 350 W, carbon, 90 km, €1,800. A: 1.8 + 0.6 + 0.4 + 1.0 + 0 = <b>3.8</b>. B: 2.2 + 0.9 + 0.6 + 0.7 + 0 = <b>4.4</b>. Difference <b>0.6</b>."},
 {id:"c3", pts:1.5, open:true, q:"Raise the Daily Commuter price from €1,800 to €2,050 (linear price utility). New price utility? New total value? Still above the minimum of 3.2? Implications?", sol:"€250 of the €400 step to €2,200 = 0.625 → −0.7 × 0.625 = <b>−0.4375</b>. Total 3.8 − 0.4375 = <b>3.36</b> &gt; 3.2 → Orion can raise the price without falling below the acceptable level, earning more per bike."},
 {sec:"Part C · Regression", ctx:OREG},
 {id:"c4", pts:1, open:true, q:"Forecast monthly sales in a non-peak month with price €2,000, €8,000 Search Ads and €5,000 Social Ads.", sol:"1,050 + 0.45 × 8,000 + 1.20 × 5,000 + 1,500 × 0 = <b>10,650 units</b>. Price is left out: p = 0.12 &gt; 0.05, not significant."},
 {id:"c5", pts:1, open:true, q:"In a non-peak month, Orion moves €3,000 from Search Ads to Social Ads. Expected net change in sales?", sol:"−0.45 × 3,000 = −1,350; +1.20 × 3,000 = +3,600 → net <b>+2,250 units</b>."},
 {id:"c6", pts:1.5, open:true, q:"Scenario 1: Daily Commuter configuration (€1,800, 350 W, carbon, 90 km) supported mainly by Search Ads (€8,000/month). Scenario 2: Weekend Enthusiast configuration (same specs) supported mainly by Social Ads (€8,000/month). Which should Orion prioritise? Integrate both analyses.", sol:"<b>Scenario 2.</b> Conjoint: Weekend Enthusiasts value the configuration more (4.4 vs 3.8). Regression: Social Ads bring 1.20 units per € vs 0.45 for Search Ads (both significant), so the same €8,000 yields about 9,600 vs 3,600 extra units. Higher perceived value plus the more effective channel."}
];
var TOT = M.filter(function(x){return x.id;}).reduce(function(t,x){return t+x.pts;},0);

function timeLeft(s){ if(!s.start) return null; return s.start + s.mins*60000 - Date.now(); }
function fmt(ms){ var m = Math.max(0, Math.floor(ms/60000)), sec = Math.max(0, Math.floor(ms/1000)%60); return m+":"+(sec<10?"0":"")+sec; }

function mockView(){
  var s = L(), done = !!s.done, started = !!s.start;
  var head = '<a class="back" href="#dm">← Data-Driven Marketing</a><div class="stack"><h1>Mock exam 2026/27</h1><p class="lead">The official mock, in exam order, with the answers from the Session 12 debrief. The real exam is longer (Part A has 8 statements, Part B 2–3 exercises) but has the same structure: A 2 pts · B 10 pts · C 8 pts.</p></div>';
  if(!started) return head+'<div class="card"><b>Before you start</b><p>Work on paper with your calculator and cheat sheet, as in the exam. Pick options here; for Part C write your numbers in the boxes. Answers appear only after you finish.</p></div>'+
    '<p class="note">The mock is worth about 14.75 points; at the real exam\'s pace (20 points in 90 minutes) that is 66 minutes, or 88 with your extra time.</p><button class="btn" data-dmm="start|88">Start · 88 min (with your extra time)</button><button class="btn ghost" data-dmm="start|66">Start · 66 min (standard pace)</button>';
  var left = timeLeft(s), score = 0, max = 0, out = [];
  M.forEach(function(x){
    if(x.sec){ out.push('<h2 style="margin:14px 0 4px">'+esc(x.sec)+'</h2>'+(x.ctx?'<div class="card">'+x.ctx+'</div>':'')); return; }
    var a = (s.ans||{})[x.id], html = '<div class="card"><div class="lead" style="font-size:12px">'+x.pts+' pts</div><p>'+esc(x.q)+'</p>';
    if(x.ch){ max += x.pts; html += x.ch.map(function(o,i){ var cls = ""; if(done){ if(i===x.a) cls=' style="border-color:var(--good);background:var(--good-bg)"'; else if(i===a) cls=' style="border-color:var(--warn);background:var(--warn-bg)"'; } else if(i===a) cls=' style="border-color:var(--ink)"';
        return '<button class="kmfbb"'+cls+' data-dmm="pick|'+x.id+'|'+i+'"'+(done?' disabled':'')+'>'+String.fromCharCode(97+i)+') '+esc(o)+'</button>'; }).join("");
      if(done && a===x.a) score += x.pts; }
    else { html += '<textarea class="kmta" rows="4" data-dmt="'+x.id+'" placeholder="Your calculation and answer"'+(done?' readonly':'')+'>'+esc((s.txt||{})[x.id]||"")+'</textarea>'; }
    if(done) html += '<div class="card" style="border-color:var(--good);margin-top:8px"><b>Official answer</b><div>'+x.sol+'</div></div>';
    out.push(html+'</div>');
  });
  var bar = done ? '<div class="card" style="border-color:var(--good)"><b>Result:</b> '+score.toFixed(2)+' of '+max.toFixed(2)+' points on the choice questions. Mark Part C yourself against the official answers ('+M.filter(function(x){return x.open;}).reduce(function(t,x){return t+x.pts;},0)+' pts).</div>'
    : '<div class="card" style="position:sticky;top:8px;z-index:5"><b>⏱ <span data-dmtimer>'+fmt(left)+'</span></b> left · <button class="btn small ghost" data-dmm="finish">Finish and show answers</button></div>';
  return head+bar+out.join("")+(done?'<button class="btn ghost" data-dmm="reset">Reset and retake</button>':'<button class="btn" data-dmm="finish">Finish and show answers</button>');
}

/* ---- Session 4 add-on exercises ---- */
var PAT = [["P1","Buying Patagonia is attractive because the in-house repair program has worked well.","Positive","Repair or warranty","Praise"],
 ["P2","A 10-year-old Black Hole roller bag was replaced without a problem after delamination.","Positive","Repair or warranty","Praise"],
 ["P3","A Black Hole backpack has lasted about 10 years, with the strap and zipper repaired.","Positive","Quality","Praise"],
 ["P4","A repair took almost 10 weeks, and a third-party facility returned the jacket unrepaired.","Negative","Service process","Complaint"],
 ["P5","After the failed repair, the store offered only 25% off a new item.","Negative","Price or value","Complaint"],
 ["P6","A six-year-old bag lost its water resistance, while support offered 25% or 40% off a replacement.","Negative","Repair or warranty","Complaint"],
 ["P7","A discount code felt like a push to buy more, which conflicted with the sustainability promise.","Negative","Sustainability or brand promise","Complaint"],
 ["P8","Customer service later became responsive, but the retail process created delay and opacity.","Mixed","Service process","Complaint"],
 ["P9","Some products cannot be repaired, and a 40% replacement discount may be reasonable.","Mixed","Repair or warranty","Comparison"],
 ["P10","Is this warranty issue specific to Europe, or are customers seeing it elsewhere?","Neutral","Repair or warranty","Question"],
 ["P11","Repair outcomes seem to vary by country and by whether the case is handled in-store or online.","Neutral","Service process","Comparison"],
 ["P12","Similar cases can lead to a repair, replacement, credit or refusal, depending on the employee.","Negative","Service process","Complaint"]];
function extraView(){
  var s = L(), sh = s.xsh||{};
  return '<a class="back" href="#dm">← Data-Driven Marketing</a><div class="stack"><h1>Session 4 add-on exercises</h1><p class="lead">The two evidence packs from Session 4 (social listening). There is no official key; the answers below are my worked versions, so small coding differences are fine if you can justify them.</p></div>'+
  '<h2>1 · Patagonia sentiment coding</h2><div class="card"><p>Code each excerpt as positive, negative, neutral or mixed, add one topic (quality · repair or warranty · price or value · service process · sustainability or brand promise) and one intent (praise · complaint · question · comparison · recommendation). Then calculate Positive ÷ Negative and write one managerial implication.</p>'+
   tb(["ID","Excerpt"], PAT.map(function(p){ return [p[0], esc(p[1])]; }), 1)+'</div>'+
   '<textarea class="kmta" rows="5" data-dmt="xpat" placeholder="Your coding, the ratio and one implication">'+esc((s.txt||{}).xpat||"")+'</textarea>'+
   (sh.pat ? '<div class="card" style="border-color:var(--good)"><b>Worked answer</b>'+tb(["ID","Sentiment","Topic","Intent"], PAT.map(function(p){ return [p[0],p[2],p[3],p[4]]; }), 1)+
     '<p><b>Count:</b> positive 3 (P1–P3), negative 5 (P4–P7, P12), mixed 2 (P8, P9), neutral 2 (P10, P11). <b>Positive ÷ Negative = 3 ÷ 5 = 0.6</b> (share of positive = 3 ÷ 12 = 25%).</p>'+
     '<p><b>Implication:</b> customers praise product durability and the idea of repair, but complain about the repair <i>process</i>: long delays, inconsistent outcomes by country, channel and employee, and discount codes that feel like a push to buy, which contradicts the "Don\'t Buy This Jacket" promise. Patagonia should standardise repair decisions and turnaround times across countries and channels, and offer repair or credit before discounts on new items. KPI: average repair turnaround time and share of negative mentions about the repair process.</p>'+
     '<p><b>Caveat:</b> 12 paraphrased excerpts from Reddit and Patagonia pages are not representative of all customers; complaints are over-represented on forums.</p></div>'
     : '<button class="btn" data-dmm="xshow|pat">Show worked answer</button>')+
  '<h2 style="margin-top:18px">2 · Ryanair baggage fee policy</h2><div class="card"><p><b>Decision question:</b> is Ryanair\'s baggage policy a clear choice architecture, or does it create avoidable frustration and reputational risk? Make one recommendation.</p>'+
   tb(["Policy element","Official page"],[["Basic fare","One small personal bag, 40 × 30 × 20 cm, under the seat"],["Priority & 2 Cabin Bags","Personal bag plus one 10 kg cabin bag, 55 × 40 × 20 cm"],["Checked options","10 kg, 20 kg (up to three bags) or 23 kg (one bag)"],["At the gate","A bag that doesn't fit the sizer may go in the hold for a gate fee"]], 1)+
   tb(["ID","Public signal"],[["R1","A Berlin traveller had to pay after a changed sizer, though the bag could be compressed under the seat."],["R2","Buying an exact-size bag made one traveller efficient; they never pay for a cabin bag."],["R3","A passenger was charged €180 after staff used a 40 × 20 × 25 cm sizer instead of the 40 × 30 × 20 cm on the ticket."],["R4","A forum poster: the rules are clear; visibly oversized bags shouldn't travel free."],["R5","Enforcement feels unfair when wheels or soft-bag bulges create borderline cases."],["R6","The Guardian: a larger free personal bag, but oversized bags could still incur £60 or £75 gate fees."],["R7","Consumer groups: reasonable hand baggage should be included. Airlines: extras preserve choice and help operations."],["R8","A travel forum: the limit is efficient, since free cabin bags could delay full flights."]], 1)+
   '<p><b>Team output:</b> Signal (opportunity, risk or noise?) · Evidence (one fact and one public reaction) · Action and KPI · Caveat. The course also asks you to check Google Trends for "Ryanair baggage" vs "Ryanair cabin bag" (do that live; don\'t invent the peaks).</p></div>'+
   '<textarea class="kmta" rows="5" data-dmt="xry" placeholder="Signal · evidence · action + KPI · caveat">'+esc((s.txt||{}).xry||"")+'</textarea>'+
   (sh.ry ? '<div class="card" style="border-color:var(--good)"><b>Worked answer</b>'+
     '<p><b>Signal: risk</b> (reputational), not noise. The policy itself is clear on paper, but enforcement at the gate creates the frustration.</p>'+
     '<p><b>Evidence:</b> fact: the ticket allows 40 × 30 × 20 cm, yet a passenger was charged €180 at a sizer measuring 40 × 20 × 25 cm (R3). Reaction: travellers find borderline cases unfair (R5) and feel caught by changed sizers (R1). Counter-evidence: some customers like the clarity (R2, R4, R8), so the price structure isn\'t the problem; inconsistency is.</p>'+
     '<p><b>Action:</b> make enforcement consistent: one standard sizer that matches the ticket dimensions at every airport, shown with a photo at booking and in the app. <b>KPI:</b> gate-fee disputes or refunds per 1,000 passengers, or the share of negative mentions containing "sizer".</p>'+
     '<p><b>Caveat:</b> forum posts are self-selected and paraphrased; Google Trends shows relative search interest, not sentiment, and differs between Germany and worldwide.</p></div>'
     : '<button class="btn" data-dmm="xshow|ry">Show worked answer</button>');
}

var tick = null;
function view(r){ return r==="dm/extra" ? extraView() : mockView(); }
var bound = false;
function after(r){
  if(tick){ clearInterval(tick); tick = null; }
  var s = L();
  if(r==="dm/mock" && s.start && !s.done){ tick = setInterval(function(){ var el = document.querySelector("[data-dmtimer]"); if(!el){ clearInterval(tick); return; } var l = timeLeft(L()); el.textContent = fmt(l); if(l<=0){ var z = L(); z.done = 1; SV(z); window.dmRender && window.dmRender(); } }, 1000); }
  if(bound) return; bound = true;
  var app = document.getElementById("app");
  app.addEventListener("click", function(e){ var b = e.target.closest("[data-dmm]"); if(!b) return;
    var p = b.dataset.dmm.split("|"), z = L();
    if(p[0]==="start"){ z = {start:Date.now(), mins:+p[1], ans:{}, txt:z.txt||{}, xsh:z.xsh}; }
    else if(p[0]==="pick"){ z.ans = z.ans||{}; z.ans[p[1]] = +p[2]; }
    else if(p[0]==="finish"){ z.done = 1; }
    else if(p[0]==="reset"){ z = {txt:{xpat:(z.txt||{}).xpat, xry:(z.txt||{}).xry}, xsh:z.xsh}; }
    else if(p[0]==="xshow"){ z.xsh = z.xsh||{}; z.xsh[p[1]] = 1; }
    SV(z); window.dmRender && window.dmRender(); });
  app.addEventListener("input", function(e){ var k = e.target.dataset && e.target.dataset.dmt; if(!k) return; var z = L(); z.txt = z.txt||{}; z.txt[k] = e.target.value; SV(z); });
}
window.DMM = {view:view, after:after};
})();
