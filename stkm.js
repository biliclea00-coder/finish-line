/* Finish Line · Strategy: key-question map and layered concept cards.
   Pass 1 Overview (story + map per key question), then one card per concept with
   Understand -> Retrieve -> Apply -> Feedback. Data lives in stkmdata.js (window.STKMD). */
(function(){
var KEY = "stkm1";
function L(){ try{ return JSON.parse(localStorage.getItem(KEY)) || {st:{}, tx:{}, sh:{}}; }catch(e){ return {st:{}, tx:{}, sh:{}}; } }
function SV(s){ try{ localStorage.setItem(KEY, JSON.stringify(s)); }catch(e){} }
function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function rich(s){ return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }

var TY = {
  D:{n:"Definition", ic:"📖", obj:"Recognise and explain", col:"var(--info)", bg:"var(--info-bg)"},
  F:{n:"Framework", ic:"🧰", obj:"Recall and apply", col:"var(--good)", bg:"var(--good-bg)"},
  X:{n:"Distinction", ic:"↔️", obj:"Compare and differentiate", col:"var(--warn)", bg:"var(--warn-bg)"},
  B:{n:"Debate", ic:"⚖️", obj:"Argue both perspectives", col:"#8b5cf6", bg:"rgba(139,92,246,.14)"},
  S:{n:"Supporting theory", ic:"🔗", obj:"Integrate into reasoning", col:"var(--accent)", bg:"rgba(217,72,43,.12)"}
};
var RQ = {
  D:"Explain it in your own words: what is it, and what problem does it address?",
  F:"Recall its parts and what each part asks. Then say when you would use it.",
  X:"Name the difference: one sentence for each side, then one on why the difference matters.",
  B:"Who argued what, why, and on what evidence? Then: where do you stand for a case, and why?",
  S:"What does it claim or predict? Write one sentence that uses it to explain a company decision."
};
var STS = {
  u:{n:"Needs understanding", c:"var(--warn)"}, r:{n:"Retrieve next", c:"var(--info)"}, a:{n:"Apply next", c:"var(--info)"},
  w:{n:"Worked example, then retry", c:"var(--warn)"}, ok:{n:"Done", c:"var(--good)"}, fl:{n:"Flagged detail", c:"var(--warn)"}
};

var Q = [], C = {}, ORDER = [];
function load(){
  if(ORDER.length || !window.STKMD) return;
  Q = window.STKMD.slice().sort(function(a,b){ return a.n-b.n; });
  var k = 0;
  Q.forEach(function(q){ q.c.forEach(function(c){ k++; c.no = k; c.q = q.n; C[c.id] = c; ORDER.push(c.id); }); });
}

function tag(c){ var t = TY[c.t]; return '<span class="kmtag" style="color:'+t.col+';background:'+t.bg+'">'+t.ic+' '+t.n+'</span>'; }
function title(c){ return (c.s ? '<span class="kmstar">★</span> ' : '')+esc(c.nm)+(c.au ? ' <span class="kmau">('+esc(c.au)+')</span>' : '')+(c.rf ? ' <span class="kmrf">ref. '+esc(c.rf)+'</span>' : ''); }
function stDot(id, S){ var s = S.st[id]; return s ? '<span class="kmdot" style="background:'+STS[s].c+'" title="'+STS[s].n+'"></span>' : '<span class="kmdot kmnew"></span>'; }

/* ---------- visuals ---------- */
function flowVis(q, hi, S){
  return '<div class="kmflow">'+q.flow.map(function(f, i){
    return (i ? '<div class="kmarrow">↓</div>' : '')+'<div class="kmstep"><div class="kmsh">'+esc(f.h)+'</div>'+(f.t ? '<div class="kmst">'+rich(f.t)+'</div>' : '')+
      '<div class="kmchips">'+f.ids.map(function(id){ var c = C[id]; if(!c) return ""; var t = TY[c.t];
        return '<a href="#st/km/c/'+id+'" class="kmchip'+(id===hi?' kmhi':'')+'" style="border-color:'+t.col+(id===hi?';background:'+t.bg:'')+'">'+(S?stDot(id,S):'')+(c.s?'★ ':'')+(c.t==="B"?'⚖ ':'')+esc(c.short||c.nm)+'</a>'; }).join("")+'</div></div>';
  }).join("")+'</div>';
}
function partsVis(c){
  if(!c.p || !c.p.length) return "";
  var t = TY[c.t], vs = (c.t==="X" || c.t==="B");
  if(vs) return '<div class="kmvs">'+c.p.map(function(p, i){ return (i ? '<div class="kmvsx">vs</div>' : '')+'<div class="kmvsb" style="border-color:'+t.col+'"><b>'+esc(p[0])+'</b><div>'+rich(p[1])+'</div></div>'; }).join("")+'</div>';
  return '<div class="kmparts">'+c.p.map(function(p, i){ return '<div class="kmpart" style="border-color:'+t.col+'"><span class="kmpn" style="background:'+t.col+'">'+(i+1)+'</span><b>'+esc(p[0])+'</b>'+(p[1] ? '<div>'+rich(p[1])+'</div>' : '')+'</div>'; }).join("")+'</div>';
}

/* ---------- cases ---------- */
function CS(id){ return (window.STKMC||{})[id]; }
function caseBody(k){
  var c = CS(k); if(!c) return "";
  return '<div class="kmcase">'+c.text.map(function(p){ return '<p>'+p+'</p>'; }).join("")+
    (c.ex||[]).map(function(x){ return '<div class="kmex"><b>📊 '+esc(x.t)+'</b><table>'+x.r.map(function(r){ return '<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>'; }).join("")+'</table></div>'; }).join("")+
    '<div class="kmsrc">Sources: '+esc(c.src)+'</div></div>';
}
function caseCards(k){ return ORDER.filter(function(id){ return C[id].a && C[id].a.cs===k; }); }
function casePage(k){
  var c = CS(k); if(!c) return hub(); var S = L(), ids = caseCards(k), d = ids.filter(function(id){ return S.st[id]==="ok"; }).length;
  return '<div class="hr stack"><a href="#st/km" class="lead">‹ All key questions</a><div class="phero"><div class="lead">Case bank · '+esc(c.type)+'</div><div class="hq">'+c.icon+' '+esc(c.name)+'</div><div class="lead" style="font-size:13px">'+esc(c.date)+'</div></div>'+
    '<div class="card"><b>📄 The case</b>'+caseBody(k)+'</div>'+
    '<div class="card"><b>🧩 Practise this case: '+ids.length+' frameworks</b><div class="lead" style="font-size:13px">'+d+' done. Doing them all is close to a full mock exam on '+esc(c.name)+'.</div></div>'+
    ids.map(function(id){ var x = C[id]; return '<a class="tile" href="#st/km/c/'+id+'/a"><div class="row"><b>'+stDot(id,S)+(x.s?'★ ':'')+esc(x.short||x.nm)+'</b><span class="lead" style="font-size:12px">Q'+x.q+'</span></div><small>'+esc(x.a.q.slice(0,110))+(x.a.q.length>110?'…':'')+'</small></a>'; }).join("")+'</div>';
}

/* ---------- pages ---------- */
function hub(){
  var S = L(), tot = ORDER.length, done = ORDER.filter(function(id){ return S.st[id]==="ok"; }).length, gaps = ORDER.filter(function(id){ return /^(u|w|fl)$/.test(S.st[id]||""); }).length;
  return '<div class="hr stack"><a href="#st" class="lead">‹ Strategy exam</a><h1>Key questions & theories</h1>'+
    '<p class="lead">All '+tot+' concepts, sorted by the question they answer. Each question has a short story that connects its concepts, a map, and a card for every concept with its memory trick and exam line.</p>'+
    '<div class="card kmhow"><b>How to use it</b><ol>'+
      '<li><b>Overview (15–25 min):</b> read every question\'s story and glance at its map. Don\'t open cards yet.</li>'+
      '<li><b>Understand</b> one question family: open its cards in order.</li>'+
      '<li><b>Retrieve:</b> answer each card\'s prompt without looking, then compare.</li>'+
      '<li><b>Apply:</b> do the case question on the ★ and ⚖ cards.</li>'+
      '<li><b>Feedback:</b> tap how it went. Gaps are saved for later revision.</li></ol></div>'+
    '<div class="kmprog"><div style="width:'+Math.round(100*done/Math.max(1,tot))+'%"></div></div><div class="lead" style="font-size:14px">'+done+' of '+tot+' done'+(gaps?' · <a href="#st/km/gaps">'+gaps+(gaps===1?' gap':' gaps')+' to revisit</a>':'')+'</div>'+
    Q.map(function(q){ var ids = q.c.map(function(c){ return c.id; }), d = ids.filter(function(id){ return S.st[id]==="ok"; }).length;
      return '<a class="tile" href="#st/km/q'+q.n+'"><div class="row"><b>'+q.icon+' Q'+q.n+' · '+esc(q.q)+'</b></div><small>'+ids.length+' concepts · '+q.c.filter(function(c){return c.s;}).length+' ★ · '+d+' done</small><div class="kmprog sm"><div style="width:'+Math.round(100*d/ids.length)+'%"></div></div></a>'; }).join("")+
    '<h2 style="margin:6px 0 0">📚 Case bank</h2><p class="lead" style="font-size:14px">Six real cases. Every Apply question uses one of them, so each case comes back across many frameworks.</p>'+
    Object.keys(window.STKMC||{}).map(function(k){ var c = CS(k), n = caseCards(k).length; return '<a class="tile" href="#st/km/case/'+k+'"><div class="row"><b>'+c.icon+' '+esc(c.name)+'</b></div><small>'+esc(c.type)+' · '+n+' frameworks</small></a>'; }).join("")+
    '<div class="card"><b>Legend</b><div class="kmleg">'+Object.keys(TY).map(function(k){ return '<div>'+tag({t:k})+' <span class="lead">'+TY[k].obj+'</span></div>'; }).join("")+'<div><span class="kmstar">★</span> <span class="lead">name to memorise and cite</span></div><div><span class="kmrf">ref.</span> <span class="lead">for accuracy only, don\'t memorise</span></div></div></div>'+
    '<p class="lead"><a href="#st/overview">Old view by session</a></p></div>';
}

function qPage(n){
  var q = Q.filter(function(x){ return x.n===n; })[0]; if(!q) return hub();
  var S = L(), i = Q.indexOf(q), pv = Q[i-1], nx = Q[i+1];
  return '<div class="hr stack"><a href="#st/km" class="lead">‹ All key questions</a><div class="phero"><div class="lead">Key question '+q.n+'</div><div class="hq">'+q.icon+' '+esc(q.q)+'</div></div>'+
    '<div class="card"><b>📖 The story</b><div class="kmstory">'+q.story.map(function(p){ return '<p>'+rich(p)+'</p>'; }).join("")+'</div></div>'+
    '<div class="card"><b>🗺️ The map</b><div class="lead" style="font-size:13px">Tap a concept to open its card. Dots: grey new, blue in progress, orange gap, green done.</div>'+flowVis(q, null, S)+'</div>'+
    '<a class="btn" href="#st/km/c/'+q.c[0].id+'">Start the cards for Q'+q.n+'</a>'+
    '<h2 style="margin:6px 0 0">All concepts in Q'+q.n+'</h2>'+
    q.c.map(function(c){ return '<details class="kmrow"><summary>'+stDot(c.id,S)+' <span class="kmno">'+c.no+'.</span> '+title(c)+'</summary><div class="stack" style="margin-top:8px">'+tag(c)+
      '<div>'+rich(c.w)+'</div>'+(c.tr ? '<div class="hook"><b>🧠 Memory trick</b><div>'+rich(c.tr)+'</div></div>' : '')+(c.ex ? '<div class="exs"><b>✍️ Exam line</b><div>'+rich(c.ex)+'</div></div>' : '')+
      '<a class="btn small ghost" href="#st/km/c/'+c.id+'">Open card</a></div></details>'; }).join("")+
    '<div class="grid2">'+(pv?'<a class="btn ghost" href="#st/km/q'+pv.n+'">‹ Q'+pv.n+'</a>':'<span></span>')+(nx?'<a class="btn ghost" href="#st/km/q'+nx.n+'">Q'+nx.n+' ›</a>':'')+'</div></div>';
}

function card(id, stage){
  var c = C[id]; if(!c) return hub();
  var S = L(), q = Q.filter(function(x){ return x.n===c.q; })[0], i = ORDER.indexOf(id), pv = ORDER[i-1], nx = ORDER[i+1], st = S.st[id];
  if(!stage) stage = st==="r" ? "r" : (st==="a"||st==="w") && c.a ? "a" : "u";
  var stages = [["u","1 Understand"],["r","2 Retrieve"]].concat(c.a ? [["a","3 Apply"]] : []).concat([["f",(c.a?"4":"3")+" Feedback"]]);
  var body = "";
  if(stage==="u"){
    body = '<div class="card"><b>What it is</b><div>'+rich(c.w)+'</div></div>'+
      (c.y ? '<div class="card"><b>Why it exists</b><div>'+rich(c.y)+'</div></div>' : '')+
      (c.e ? '<div class="card"><b>Small example</b><div>'+rich(c.e)+'</div></div>' : '')+
      (c.tr ? '<div class="hook"><b>🧠 Memory trick</b><div>'+rich(c.tr)+'</div></div>' : '')+
      (c.ex ? '<div class="exs"><b>✍️ Exam line</b><div>'+rich(c.ex)+'</div></div>' : '')+
      '<a class="btn" href="#st/km/c/'+id+'/r">I\'ve got it: test me ›</a>';
  } else if(stage==="r"){
    var shown = S.sh[id+"r"];
    body = '<div class="card"><b>Without looking</b><div>'+rich(c.r || RQ[c.t])+'</div></div>'+
      '<textarea class="kmta" data-kmt="'+id+'r" rows="5" placeholder="Type or dictate your answer first…">'+esc(S.tx[id+"r"]||"")+'</textarea>'+
      (shown ? '<div class="card" style="border-color:var(--good)"><b>Compare with</b><div>'+rich(c.w)+'</div>'+(c.p?partsVis(c):'')+(c.y?'<div style="margin-top:6px"><b>Why: </b>'+rich(c.y)+'</div>':'')+'</div>'+
        '<div class="grid2">'+(c.a?'<a class="btn" href="#st/km/c/'+id+'/a">Apply it ›</a>':'<a class="btn" href="#st/km/c/'+id+'/f">How did it go? ›</a>')+'<a class="btn ghost" href="#st/km/c/'+id+'/f">Feedback</a></div>'
        : '<button class="btn" data-kmshow="'+id+'r">Reveal the answer</button>');
  } else if(stage==="a" && c.a){
    var sh2 = S.sh[id+"a"] || st==="w";
    var cz = CS(c.a.cs);
    body = (cz ? '<details class="card kmcasebox"><summary><b>📄 Case: '+cz.icon+' '+esc(cz.name)+'</b> <span class="lead" style="font-size:13px">tap to read the facts</span></summary>'+caseBody(c.a.cs)+'<a class="btn small ghost" href="#st/km/case/'+c.a.cs+'">All frameworks on this case ›</a></details>' : '')+
      '<div class="card"><div class="lead" style="font-size:13px">📎 '+(cz ? esc(cz.name)+' · '+esc(cz.type) : esc(c.a.src||''))+'</div><div>'+rich(c.a.q)+'</div><div class="lead" style="font-size:12px;margin-top:6px">Use only the facts in the case above, as in the exam.</div></div>'+
      '<textarea class="kmta" data-kmt="'+id+'a" rows="7" placeholder="Write your answer first: claim, case fact, so-what…">'+esc(S.tx[id+"a"]||"")+'</textarea>'+
      (sh2 ? '<div class="card" style="border-color:var(--good)"><b>'+(st==="w"?'Worked example: read it, then close it and retry in your own words':'Model answer')+'</b><div>'+rich(c.a.m)+'</div></div><a class="btn" href="#st/km/c/'+id+'/f">How did it go? ›</a>'
        : '<button class="btn" data-kmshow="'+id+'a">Show the model answer</button>');
  } else {
    body = '<div class="card"><b>Where are you with this concept?</b><div class="lead" style="font-size:14px">'+(c.a?'Did you connect the theory to the company\'s actions? ':'')+'Pick the line that fits; the app sends you to the right next step.</div></div>'+
      '<div class="kmfb">'+[
        ["u","I don't understand the terms","Back to Understand"],
        ["r","I understand it only when reading it","Retrieval practice"],
        ["a","I can explain it on my own",c.a?"Apply it to a case":"Move on"],
        ["w","I can't connect it to a business case",c.a?"Worked example, then retry":"Re-read the example"],
        ["ok","I can apply it and justify my reasoning","Move on"],
        ["fl","I'm stuck on a minor detail","Flag it and move on"],
        ["br","I'm hungry, exhausted or in pain","Break, then resume"]
      ].map(function(x){ return '<button class="kmfbb" data-kmfb="'+id+'|'+x[0]+'"><b>'+x[1]+'</b><small>→ '+x[2]+'</small></button>'; }).join("")+'</div>';
  }
  return '<div class="hr stack"><a href="#st/km/q'+c.q+'" class="lead">‹ Q'+c.q+' · '+esc(q.q)+'</a>'+
    '<div class="row" style="flex-wrap:wrap;gap:6px">'+tag(c)+'<span class="lead" style="font-size:13px">'+TY[c.t].obj+' · '+c.no+' of '+ORDER.length+'</span>'+(st?'<span class="pill" style="color:'+STS[st].c+'">'+STS[st].n+'</span>':'')+'</div>'+
    '<h1 style="font-size:24px;margin:0">'+title(c)+'</h1>'+
    (stage!=="r" ? partsVis(c) : '')+
    '<div class="kmstages">'+stages.map(function(s){ return '<a href="#st/km/c/'+id+'/'+s[0]+'"'+(s[0]===stage?' aria-current="page"':'')+'>'+s[1]+'</a>'; }).join("")+'</div>'+
    body+
    '<details class="card"><summary><b>🗺️ Where this sits in Q'+c.q+'</b></summary>'+flowVis(q, id, null)+'</details>'+
    '<div class="grid2">'+(pv?'<a class="btn ghost" href="#st/km/c/'+pv+'">‹ Previous</a>':'<span></span>')+(nx?'<a class="btn ghost" href="#st/km/c/'+nx+'">Next ›</a>':'')+'</div></div>';
}

function gaps(){
  var S = L(), ids = ORDER.filter(function(id){ return /^(u|w|fl|r|a)$/.test(S.st[id]||""); });
  return '<div class="hr stack"><a href="#st/km" class="lead">‹ All key questions</a><h1>Gaps to revisit</h1>'+
    (ids.length ? '<p class="lead">Concepts you marked as not yet done, with the step each one needs next.</p>'+ids.map(function(id){ var c = C[id];
      return '<a class="tile" href="#st/km/c/'+id+'"><div class="row"><b>'+c.no+'. '+(c.s?'★ ':'')+esc(c.nm)+'</b><span class="pill" style="color:'+STS[S.st[id]].c+'">'+STS[S.st[id]].n+'</span></div><small>Q'+c.q+'</small></a>'; }).join("")
      : '<div class="card">🌱 No gaps saved yet. Mark cards in their Feedback step and they collect here.</div>')+'</div>';
}

function brk(){
  var S = L(), back = S.last && C[S.last] ? "#st/km/c/"+S.last : "#st/km";
  return '<div class="hr stack"><div class="story" style="--t1:#0f4d34;--t2:#2f8f62"><div class="scard"><div class="semo">🍵</div><div class="sh">Break first</div><p class="sb">Eat, drink water, stretch, or lie down for 10–20 minutes. Your place is saved: the card you were on is marked, and the button below takes you back to it.</p><a class="sopt big" href="'+back+'">Resume where I stopped</a></div></div></div>';
}

function view(r){
  load();
  if(!ORDER.length) return '<p class="lead">Loading…</p>';
  var m;
  if(r==="st/km") return hub();
  if(r==="st/km/gaps") return gaps();
  if(r==="st/km/break") return brk();
  if((m = r.match(/^st\/km\/q(\d+)$/))) return qPage(+m[1]);
  if((m = r.match(/^st\/km\/case\/([a-z]+)$/))) return casePage(m[1]);
  if((m = r.match(/^st\/km\/c\/([a-z0-9-]+)(?:\/([uraf]))?$/))) return card(m[1], m[2]);
  return hub();
}
function after(r){
  document.querySelectorAll("[data-kmt]").forEach(function(t){ t.addEventListener("input", function(){ var S = L(); S.tx[t.getAttribute("data-kmt")] = t.value; SV(S); }); });
  document.querySelectorAll("[data-kmshow]").forEach(function(b){ b.addEventListener("click", function(){ var S = L(); S.sh[b.getAttribute("data-kmshow")] = 1; SV(S); window.kmRender && window.kmRender(); }); });
  document.querySelectorAll("[data-kmfb]").forEach(function(b){ b.addEventListener("click", function(){
    var p = b.getAttribute("data-kmfb").split("|"), id = p[0], s = p[1], S = L(), c = C[id], nx = ORDER[ORDER.indexOf(id)+1];
    if(s==="br"){ S.last = id; SV(S); location.hash = "#st/km/break"; return; }
    if(s==="a" && !c.a) s = "ok";
    S.st[id] = s; if(s==="w"){ delete S.sh[id+"a"]; } SV(S);
    location.hash = s==="u" ? "#st/km/c/"+id+"/u" : s==="r" ? "#st/km/c/"+id+"/r" : s==="a" ? "#st/km/c/"+id+"/a" : s==="w" ? (c.a ? "#st/km/c/"+id+"/a" : "#st/km/c/"+id+"/u") : (nx ? "#st/km/c/"+nx : "#st/km/q"+c.q);
  }); });
  if(r!==window.__kmLast){ window.scrollTo(0,0); window.__kmLast = r; }
}
window.STKM = {view:view, after:after};
})();
