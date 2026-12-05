/* Strategy · framework pages. #st/fw/five = Porter's Five Forces hub; #st/fw/five/frame = answer frame (learn → fill with help → write from memory). */
(function(){
var KEY = "stfw1";
var S = (function(){ try{ return JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ return {}; } })();
S.fill = S.fill || {}; S.txt = S.txt || {}; S.q = S.q || {};
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
function esc(t){ return String(t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }

/* five forces diagram: rivalry in the centre, the other four around it */
function diag(lab){ lab = lab || {};
  function box(x,y,w,t,sub,fill){ return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="54" rx="12" fill="'+fill+'"/><text x="'+(x+w/2)+'" y="'+(y+23)+'" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">'+t+'</text>'+(sub?'<text x="'+(x+w/2)+'" y="'+(y+42)+'" text-anchor="middle" font-size="11" fill="#fff">'+esc(sub)+'</text>':''); }
  function ar(x1,y1,x2,y2){ return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="#1f3d32" stroke-width="2.5" marker-end="url(#fa)"/>'; }
  return '<svg viewBox="0 0 360 300" class="fwsvg" role="img" aria-label="Porter\'s five forces"><defs><marker id="fa" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1f3d32"/></marker></defs>'+
    box(110,8,140,"New entrants",lab.entry||"threat of entry","#4a6fa5")+
    box(4,123,104,"Suppliers",lab.sup||"bargaining power","#8a5a9e")+
    box(124,118,112,"Rivalry",lab.riv||"among competitors","#c0392b")+
    box(252,123,104,"Buyers",lab.buy||"bargaining power","#b7791f")+
    box(110,238,140,"Substitutes",lab.sub||"threat of substitutes","#2f7d5b")+
    ar(180,62,180,114)+ar(108,150,122,148)+ar(252,150,238,148)+ar(180,238,180,176)+'</svg>'; }

/* ---------- the pre-written answer ---------- */
var FRAME = [
 ["intro","Porter's Five Forces assess an industry's attractiveness, meaning its long-run profitability: whether firms earn a return on invested capital above their cost of capital. Five pressures decide how much of the value created firms keep; the stronger they are, the lower the profits. Here the industry is ","[one-line definition]","."],
 ["riv","1. Rivalry among existing competitors, how hard current firms fight on price, features and advertising, is ","[high/medium/low]",": ","[number of rivals]",", and ","[price or differentiation fact]",". This ","[pushes prices down / raises marketing costs / keeps prices stable]","."],
 ["entry","2. The threat of new entrants, how easily newcomers can take share, is ","[…]"," because barriers are ","[low/high]",": ","[cost to start]"," and ","[regulation, brand, scale or network effects]","."],
 ["sub","3. The threat of substitutes, other products that do the same job differently, is ","[…]",": ","[named alternatives, ideally free or cheap]",". This caps what firms can charge."],
 ["buy","4. Buyer power, customers' ability to push prices down, is ","[…]",": switching costs are ","[low/high]",", buyers are ","[fragmented/concentrated]",", and ","[price-sensitivity fact]","."],
 ["sup","5. Supplier power, input providers' ability to raise costs or take margin, is ","[…]",": ","[key supplier + fee or share]",", and their inputs are ","[unique/easily replaced]","."],
 ["ver","Overall the forces are ","[mostly strong/weak]",", so the industry is ","[unattractive/attractive]",", which fits the case: ","[evidence, e.g. nobody profitable]",". The strongest forces are ","[X and Y]",", so a firm needs ","[success factor from X]"," and ","[success factor from Y]","."]
];
var WHY = {intro:"Point-earner 0: shows you know what the framework measures (profit vs cost of capital) and fixes the industry, which decides who counts as a rival or a substitute.", riv:"Force 1 = 1 point: name + definition + rating + case fact + effect on profit.", entry:"Force 2 = 1 point: barriers are what the rating hangs on.", sub:"Force 3 = 1 point: substitutes are OTHER products doing the same job, not rival apps.", buy:"Force 4 = 1 point: switching costs and concentration are the two drivers examiners look for.", sup:"Force 5 = 1 point: name the supplier and what it takes (a fee, a share, a scarce input).", ver:"The verdict + key success factors: the 'no padding, ends with a verdict' rubric line, and the course's KSF step (wrap-up slides 16–17)."};
function frameHtml(){ return FRAME.map(function(r){ return '<p class="fwp"><span class="fwtag">'+({intro:"Opening",riv:"Rivalry",entry:"Entry",sub:"Substitutes",buy:"Buyers",sup:"Suppliers",ver:"Verdict"})[r[0]]+'</span>'+r.slice(1).map(function(x){ return x.charAt(0)==="[" ? '<mark class="fwslot">'+esc(x)+'</mark>' : esc(x); }).join("")+'</p><p class="note fwwhy">'+esc(WHY[r[0]])+'</p>'; }).join(""); }
var UNDER = [["Rivalry","number of rivals, price levels, how alike the products are, profitability"],["Entry","cost to start, regulation or licences, brand, scale, network effects"],["Substitutes","free or cheap alternatives that do the same job"],["Buyers","switching costs, big clients or partners, price sensitivity"],["Suppliers","platforms, fees, scarce inputs or talent"]];
function underTbl(){ return '<div class="dpt"><table><thead><tr><th>Force</th><th style="text-align:left">What to underline in the case</th></tr></thead><tbody>'+UNDER.map(function(u){ return '<tr><th>'+u[0]+'</th><td style="text-align:left;white-space:normal">'+u[1]+'</td></tr>'; }).join("")+'</tbody></table></div>'; }

/* ---------- step 2: fill with help (Insight Timer, Dec 2023 exam) ---------- */
var IT_MODEL = "Porter's Five Forces assess an industry's attractiveness, meaning its long-run profitability: whether firms earn a return on invested capital above their cost of capital. Five pressures decide how much of the value created firms keep; the stronger they are, the lower the profits. Here the industry is subscription meditation apps.\n1. Rivalry among existing competitors, how hard current firms fight on price, features and advertising, is high: over 20,000 apps, and leaders Headspace and Calm both charge $69.99 and compete on content and celebrities. This keeps prices flat and marketing costs high.\n2. The threat of new entrants, how easily newcomers can take share, is high because barriers are low: an app costs $10k–100k to build and teaching meditation is unregulated. Only brand and content libraries protect incumbents.\n3. The threat of substitutes, other products that do the same job differently, is high: free YouTube meditations, Apple Watch mindfulness features, classes and therapy. This caps what apps can charge.\n4. Buyer power, customers' ability to push prices down, is medium to high: switching costs are low, much content is free, and corporate clients and partners like Walmart+ (60m members) negotiate hard.\n5. Supplier power, input providers' ability to raise costs or take margin, is medium to high: Apple and Google take 30% of subscription revenue, and star teachers and celebrities are scarce.\nOverall the forces are mostly strong, so the industry is unattractive, which fits the case: none of the major players is profitable. The strongest forces are rivalry and substitutes, so a firm needs a differentiated community that raises switching costs and content people cannot get for free.";
var FILL = [
 {k:"Industry", q:"Which one-line industry definition do you write?", o:["Subscription meditation apps","The global wellness market","Mobile apps"], a:0, w:"Narrow enough that rivals are clear (Headspace, Calm) and YouTube or therapy become substitutes. 'Wellness' or 'apps' would mix in gyms or games."},
 {k:"Rivalry", q:"Rivalry is HIGH. Which case fact proves it?", o:["Over 20,000 apps; Headspace and Calm both charge $69.99 and compete on content and celebrities","Apple and Google take 30% of subscription revenue","An app costs $10k–100k to build"], a:0, w:"Number of rivals plus identical prices = rivalry. The 30% fee is supplier power; build cost is entry."},
 {k:"Entry", q:"Threat of entry is HIGH. Which fact?", o:["Free YouTube meditations","An app costs $10k–100k to build and teaching meditation is unregulated","Walmart+ deal with 60m members"], a:1, w:"Low start-up cost and no regulation = low barriers. YouTube is a substitute; Walmart+ is a powerful buyer/partner."},
 {k:"Substitutes", q:"Substitutes are HIGH. Which fact?", o:["Over 20,000 meditation apps","Insight Timer has 70 employees, Headspace 800+","Free YouTube meditations, Apple Watch mindfulness features, classes and therapy"], a:2, w:"Substitutes do the same job in a DIFFERENT way. Other meditation apps are rivals; headcount is about one firm, not the industry."},
 {k:"Buyers", q:"Buyer power is MEDIUM TO HIGH. Which fact?", o:["Switching costs are low, much content is free, and corporate clients and partners like Walmart+ (60m members) negotiate hard","Insight Timer never advertises","Teachers keep half of the revenue after the app-store fee"], a:0, w:"Switching costs + concentrated big buyers = buyer power. Not advertising is Insight Timer's own strategy; the teacher split is a supplier fact."},
 {k:"Suppliers", q:"Supplier power is MEDIUM TO HIGH. Which fact?", o:["Running Insight Timer costs about $1M a month","Apple and Google take 30% of subscription revenue, and star teachers and celebrities are scarce","Calm's Sleep Stories with celebrities"], a:1, w:"Gatekeepers taking a fixed share + scarce talent = supplier power. Monthly costs describe one firm; Sleep Stories are how Calm differentiates."},
 {k:"Verdict", q:"Which verdict do you write?", o:["Attractive: 25 million users prove strong demand","Unattractive: the forces are mostly strong and none of the major players is profitable; a firm needs a community that raises switching costs and content people can't get for free","Neutral: the forces cancel each other out"], a:1, w:"Porter's core point: demand and growth don't make an industry attractive; the forces decide who keeps the profit. Then end with success factors from the strongest forces."}
];

/* ---------- step 3: write from memory ---------- */
var CASES = {
 velora:{n:"Velora (e-scooters)", q:"Using Porter's Five Forces, assess the attractiveness of the shared e-scooter industry in Germany and derive two key success factors. (5 points, about 30 minutes)",
  text:"Velora runs shared e-scooters in 12 German cities. Riders unlock scooters with an app and pay per minute. There are at least five other operators in Berlin alone, all charging about €0.25 per minute; new ones appear every year, often backed by venture capital, because scooters can be bought cheaply from Chinese manufacturers (three makers supply almost the whole market). Riders switch apps instantly and many have all of them installed. Cities increasingly cap fleet numbers and charge licence fees. Alternatives are public transport (the €58 Deutschlandticket), bike sharing, walking and owning an e-bike. Scooters wear out within 18 months; operators have high fixed costs for charging staff and warehouses. No operator has been consistently profitable.",
  model:"Porter's Five Forces assess an industry's attractiveness, meaning its long-run profitability: whether firms earn a return on invested capital above their cost of capital. Five pressures decide how much of the value created firms keep; the stronger they are, the lower the profits. Here the industry is shared e-scooter rental in German cities.\n1. Rivalry among existing competitors, how hard current firms fight on price, features and advertising, is high: at least five operators in Berlin alone, all charging about €0.25 per minute for near-identical scooters. High fixed costs for charging staff and warehouses push them to fight for every ride.\n2. The threat of new entrants, how easily newcomers can take share, is medium to high because barriers are low: scooters are cheap to buy from Chinese makers and venture capital funds new operators every year. City fleet caps and licence fees are a rising barrier.\n3. The threat of substitutes, other products that do the same job differently, is high: the €58 Deutschlandticket, bike sharing, walking and owning an e-bike. This caps what operators can charge.\n4. Buyer power, customers' ability to push prices down, is high: switching costs are zero, riders keep all apps installed and compare prices instantly.\n5. Supplier power, input providers' ability to raise costs or take margin, is medium to high: three manufacturers supply almost the whole market, scooters wear out within 18 months, and cities control access through licences.\nOverall the forces are mostly strong, so the industry is unattractive, which fits the case: no operator has been consistently profitable. The strongest forces are rivalry and buyer power, so a firm needs cost efficiency (longer scooter life, cheaper charging) and city licences or public-transport app partnerships that lock riders in."},
 insight:{n:"Insight Timer (real Dec 2023 exam)", q:"Using Porter's Five Forces framework, assess the attractiveness of the meditation application industry. (5 points, 30 minutes)",
  text:"Insight Timer: 25 million registered users, 180k free meditations from 16k teachers, no advertising, 12,000+ community groups. Subscription $60 a year; Apple or Google take 30%, teachers keep half of the rest. 70 employees (Headspace 800+, Calm 300); costs about $1M a month; not profitable. Rivals Headspace (science, gamification, Headspace for Work) and Calm (sleep stories, celebrities), both $69.99 a year. 20,000+ apps; an app costs $10k–100k to build; teaching meditation is unregulated; YouTube offers free content; Apple Watch has free mindfulness features. Deal with Walmart+ (60m members).",
  model:IT_MODEL}
};
var RUB = [
 ["Opening: what the framework measures", /return on invested capital|ROIC|long-run profit|cost of capital/i],
 ["Industry defined in one line", /industry (here )?is|industry here|market (here )?is/i],
 ["Rivalry named", /rivalry|existing competitors/i],
 ["Threat of new entrants named", /new entrants|threat of entry|barriers? to entry|entry barriers/i],
 ["Substitutes named", /substitut/i],
 ["Buyer power named", /buyer|bargaining power of (customers|buyers)|customers'? (bargaining )?power/i],
 ["Supplier power named", /supplier/i],
 ["A rating for each force (5× high/medium/low)", function(t){ return (t.match(/\b(high|medium|low|strong|weak)\b/gi)||[]).length>=5; }],
 ["Case numbers used (at least 4)", function(t){ return (t.match(/\d+([.,]\d+)?/g)||[]).length>=4; }],
 ["Verdict on attractiveness", /\b(unattractive|attractive|unprofitable industry)\b/i],
 ["Key success factors at the end", /key success|success factor|needs?\b|must\b/i],
 ["Enough room for facts (at least 230 words)", function(t){ return wc(t)>=230; }]
];
function wc(t){ return (String(t).trim().match(/\S+/g)||[]).length; }
function rubHtml(t){ var n = wc(t), ok = RUB.filter(function(r){ return typeof r[1]==="function" ? r[1](t) : r[1].test(t); }).length;
  return '<div class="fwrub"><div class="fwbar"><b>'+n+'</b> words · target 270–320'+(n>350?' · <span style="color:#b3261e">over one page: cut</span>':n>=270?' · ✓ length':'')+' · <b>'+ok+'/'+RUB.length+'</b> checks</div>'+RUB.map(function(r){ var hit = typeof r[1]==="function" ? r[1](t) : r[1].test(t); return '<div class="fwck'+(hit?' on':'')+'">'+(hit?'✓':'○')+' '+r[0]+'</div>'; }).join("")+'<p class="note">These checks only spot the pieces. Whether each fact is right and in the right force: compare with the model answer.</p></div>'; }

/* ---------- views ---------- */
function hub(){
  var ch = [["Answer frame","Learn the pre-written answer, fill it with help, then write it from memory with live checks.","#st/fw/five/frame","ready"],
            ["Deep dive A · Porter and the birth of the theory","Who Porter is, how the 1979 article came about, and why it changed strategy.","","soon"],
            ["Deep dive B · Evolution, disputes, what's outdated","The 2008 update, Rumelt vs McGahan & Porter, the resource-based view, the 'sixth force', platforms.","","soon"],
            ["Deep dive C · Real analyses","Porter's own industry comparisons and published case analyses, written in the 5-point frame.","","soon"],
            ["Practice with real course companies","Lufthansa, Netflix, Uber, Nespresso and more: sourced case cards, the frame, ≤320 words, marked out of 5.","","soon"]];
  return '<a class="back" href="#st">← Strategy</a><div class="stack"><div class="eyebrow">Strategy · frameworks</div><h1>Porter\'s Five Forces</h1><p class="lead">The framework behind 5 of the 20 points in your December 2023 past exam. Start with the answer frame; the deep dives follow chapter by chapter.</p></div><section class="card">'+diag()+'</section>'+
    ch.map(function(c,k){ return c[2] ? '<a class="dprow" href="'+c[2]+'"><i class="dot ready"></i><span><b>'+(k+1)+'. '+c[0]+'</b><br><span class="note">'+c[1]+'</span></span></a>' : '<div class="dprow" style="opacity:.55"><i class="dot"></i><span><b>'+(k+1)+'. '+c[0]+'</b><br><span class="note">Coming next · '+c[1]+'</span></span></div>'; }).join("");
}
function frame(){
  var st = S.step || 1, h = '<a class="back" href="#st/fw/five">← Five Forces</a><div class="stack"><div class="eyebrow">Five Forces · answer frame</div><h1>Prepare the answer before you read the case</h1></div>'+
    '<div class="fwsteps">'+[["1","Learn the frame"],["2","Fill it with help"],["3","Write it from memory"]].map(function(x){ return '<button type="button" class="fwstep'+(+x[0]===st?' on':'')+'" data-fwstep="'+x[0]+'">'+x[0]+' · '+x[1]+'</button>'; }).join("")+'</div>';
  if(st===1){
    var q = S.q.s1;
    h += '<section class="card"><div class="eyebrow">Your guess first</div><p class="lead">The exam answer has to fit on about one page (300–350 words) for 5 points. Where should most of the words go?</p><div class="opts">'+["Explaining the theory well","The case: one rated force per point, with facts and numbers","An introduction and a conclusion"].map(function(o,k){ return '<button type="button" class="opt'+(q!==undefined&&k===1?' right':'')+'" data-fwq="s1|'+k+'" aria-pressed="'+(q===k)+'">'+o+'</button>'; }).join("")+'</div>'+
      (q!==undefined?'<p class="pl-calm"><b>'+(q===1?'Right. ':'Not quite. ')+'</b>The marking checks: all five forces named, each rated with a case fact, specific numbers, a verdict, and no padding. Theory earns little on its own, so the frame packs each force\'s definition into the same sentence as the case fact: about 80% of your words end up on the case.</p>':'')+'</section>';
    if(q!==undefined) h += '<section class="card"><h2>The pre-written answer</h2><p class="note">Learn the plain text by heart. Fill the <mark class="fwslot">highlighted slots</mark> from the case. Under each part: which point it earns.</p>'+frameHtml()+'</section><section class="card"><h2>While you read the case: what to underline</h2>'+underTbl()+'<p class="note">Read the case once with five coloured pens (or five symbols), one per force. Then the answer almost writes itself.</p></section><button class="btn" data-fwstep="2">Step 2: fill it with help on a real exam case</button>';
    return h;
  }
  if(st===2){
    h += '<section class="card"><p class="lead"><b>Insight Timer</b>, your real December 2023 exam (Question 1, 5 points). For each slot, pick the case fact that belongs there.</p>'+diag({riv:"20,000+ apps, $69.99",entry:"$10k–100k, unregulated",sub:"YouTube, Apple Watch",buy:"low switching, Walmart+",sup:"30% to Apple/Google"})+'</section>';
    var done = 0;
    FILL.forEach(function(f,k){ var a = S.fill[k]; if(a!==undefined) done++;
      if(k>done) return;
      h += '<section class="card dpq'+(a!==undefined?(a===f.a?' ok':' no'):'')+'"><div class="eyebrow">Slot '+(k+1)+' of '+FILL.length+' · '+f.k+'</div><p><b>'+esc(f.q)+'</b></p><div class="opts">'+f.o.map(function(o,j){ return '<button type="button" class="opt'+(a!==undefined&&j===f.a?' right':'')+'" data-fwf="'+k+'|'+j+'" aria-pressed="'+(a===j)+'"'+(a!==undefined?' disabled':'')+'>'+esc(o)+'</button>'; }).join("")+'</div>'+(a!==undefined?'<p class="pl-calm"><b>'+(a===f.a?'Right. ':'Not this one. ')+'</b>'+esc(f.w)+'</p>':'')+'</section>'; });
    if(done===FILL.length){ var right = FILL.filter(function(f,k){ return S.fill[k]===f.a; }).length;
      h += '<section class="card dpsol"><div class="eyebrow">'+right+' of '+FILL.length+' slots right · here is the full answer (270 words)</div>'+IT_MODEL.split("\n").map(function(p){ return '<p>'+esc(p)+'</p>'; }).join("")+'</section><div class="two"><button class="btn ghost" data-fwreset="1">Do the slots again</button><button class="btn" data-fwstep="3">Step 3: write it from memory</button></div>'; }
    return h;
  }
  var c = S.case || "velora", C = CASES[c], t = S.txt[c] || "", shown = S.shown && S.shown[c];
  h += '<div class="opts" style="flex-direction:row;flex-wrap:wrap">'+Object.keys(CASES).map(function(id){ return '<button type="button" class="opt" style="flex:1" data-fwcase="'+id+'" aria-pressed="'+(id===c)+'">'+esc(CASES[id].n)+'</button>'; }).join("")+'</div>'+
    '<section class="card"><div class="eyebrow">Case</div><p>'+esc(C.text)+'</p><p class="lead"><b>'+esc(C.q)+'</b></p><p class="note">Cover the frame. Write it from memory, filling the slots from this case. The checks below update as you type.</p></section>'+
    '<section class="card"><textarea class="fwta" data-fwta="'+c+'" rows="16" placeholder="Porter\'s Five Forces assess…">'+esc(t)+'</textarea><div data-fwrub="1">'+rubHtml(t)+'</div></section>';
  h += shown ? '<section class="card dpsol"><div class="eyebrow">Model answer ('+wc(C.model)+' words) · compare force by force</div>'+C.model.split("\n").map(function(p){ return '<p>'+esc(p)+'</p>'; }).join("")+'</section>' : '<button class="btn" data-fwshow="'+c+'">I\'m done: show the model answer</button>';
  return h;
}
function view(r){ if(r==="st/fw/five/frame") return frame(); return hub(); }
var bound = false;
function after(){
  if(bound) return; bound = true;
  var app = document.getElementById("app");
  app.addEventListener("click", function(e){ var b = e.target.closest("[data-fwstep],[data-fwq],[data-fwf],[data-fwreset],[data-fwcase],[data-fwshow]"); if(!b || !/^#st\/fw\//.test(location.hash)) return; var d = b.dataset;
    if(d.fwstep){ S.step = +d.fwstep; window.scrollTo(0,0); }
    else if(d.fwq){ var q = d.fwq.split("|"); S.q[q[0]] = +q[1]; }
    else if(d.fwf){ var f = d.fwf.split("|"); S.fill[f[0]] = +f[1]; }
    else if(d.fwreset){ S.fill = {}; window.scrollTo(0,0); }
    else if(d.fwcase){ S.case = d.fwcase; }
    else if(d.fwshow){ S.shown = S.shown || {}; S.shown[d.fwshow] = 1; }
    save(); if(window.fwRender) window.fwRender(); });
  app.addEventListener("input", function(e){ var c = e.target.dataset && e.target.dataset.fwta; if(!c) return; S.txt[c] = e.target.value; save(); var box = document.querySelector("[data-fwrub]"); if(box) box.innerHTML = rubHtml(e.target.value); });
}
window.STFW = {view:view, after:after};
if(typeof render==='function' && /^#st\/fw\//.test(location.hash||'')) setTimeout(render, 0);
})();
