/* Corporate Finance (FF01, Pape) exam prep: calculation ladder with fresh numbers, live checking, worked solutions,
   plus the course's own worked examples (official solutions from the session solution decks).
   Exam: Wed 16 Dec 2026, 10:00–12:00 (+40 min), closed book, calculator, formula sheet in the paper.
   Rule (as in DDM): a type is exam-ready after two unaided correct answers on different days. */
(function(){
var KEY = "cfprep1";
var S, ver = -1;
function load(){ var m = window.FLmod && window.FLmod.get(KEY), loc = null; try{ loc = JSON.parse(localStorage.getItem(KEY)); }catch(e){}
  S = m ? JSON.parse(JSON.stringify(m)) : (loc || {}); S.log = S.log || {}; S.seen = S.seen || {}; S.cur = S.cur || {}; S.tf = S.tf || {}; if(!m && loc && window.FLmod) window.FLmod.set(KEY, S); }
function sync(){ var v = window.FLmod ? window.FLmod.ver : 0; if(v !== ver){ ver = v; load(); } }
load();
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} if(window.FLmod) window.FLmod.set(KEY, JSON.parse(JSON.stringify(S))); }
function today(){ var d = new Date(); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); }
function esc(t){ return String(t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function rng(seed){ var s = seed >>> 0; return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function mk(R){ return { i:function(a,b){ return a + Math.floor(R()*(b-a+1)); }, p:function(a){ return a[Math.floor(R()*a.length)]; }, d1:function(a,b){ return Math.round((a + R()*(b-a))*10)/10; }, d2:function(a,b){ return Math.round((a + R()*(b-a))*100)/100; } }; }
function f(x, d){ if(d===undefined) d = 2; var neg = x<0; x = Math.abs(x); var s = (Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d); var p = s.split("."); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ","); return (neg?"−":"")+p.join("."); }
function eur(x, d){ return (x<0?"−":"")+"€"+f(Math.abs(x), d===undefined?0:d); }
function pc(x, d){ return f(x*100, d===undefined?2:d)+"%"; }
function tbl(head, rows){ return '<div class="dpt"><table><thead><tr>'+head.map(function(h){ return '<th>'+h+'</th>'; }).join("")+'</tr></thead><tbody>'+rows.map(function(r){ return '<tr>'+r.map(function(c,i){ return i? '<td>'+c+'</td>' : '<th>'+c+'</th>'; }).join("")+'</tr>'; }).join("")+'</tbody></table></div>'; }
function eq(k, small){ return '<div class="dpeq">'+k+(small?'<small>'+small+'</small>':'')+'</div>'; }
function sum(a){ return a.reduce(function(x,y){ return x+y; },0); }
function df(r,t){ return Math.pow(1+r,-t); }
/* answer parts: money (tol absolute), percent (a in %, tol in percentage points) */
function P(q, a, tol, unit, why){ return {q:q, a:a, tol:tol, unit:unit, why:why}; }

var T = {}, ORDER = [];
function def(id, o){ o.id = id; T[id] = o; ORDER.push(id); }

/* ---------------- Session 1 · NPV ---------------- */
def("npv", {s:"S1", title:"NPV of two mutually exclusive projects",
  diag:eq('<span class="k">NPV</span> = −C<sub>0</sub> + Σ C<sub>t</sub> × (1 + r)<sup>−t</sup>','Accept if NPV &gt; 0. Mutually exclusive: choose the highest NPV, not the highest total cash.'),
  guess:{q:"Two projects cost the same and both bring €130,000 in total. A gets more early, B more late. At 10%…", o:["Same NPV","A has the higher NPV","B has the higher NPV","Can't tell without IRR"], a:1, why:"Money earlier is discounted less, so the front-loaded project is worth more."},
  how:["Discount factor for year t: (1 + r)^−t (e.g. 1.10^−1 = 0.9091).","Multiply each cash flow by its factor and add them up.","Subtract the initial investment.","Choose the project with the highest positive NPV."],
  gen:function(m){ var r = m.p([0.06,0.08,0.1,0.12]), I = m.p([100000,120000,150000]), A = [], B = [], b = Math.round(I*m.d2(0.24,0.3)/1000)*1000;
    for(var t=1;t<=5;t++){ A.push(Math.round(I*m.d2(0.15,0.42)/1000)*1000); B.push(b); }
    var nA = -I + sum(A.map(function(c,k){ return c*df(r,k+1); })), nB = -I + sum(B.map(function(c,k){ return c*df(r,k+1); }));
    return {story:'ALPHA must choose between two mutually exclusive projects. Cost of capital '+pc(r,0)+'. No terminal value.', table:tbl(["Year","Project A","Project B"],[["0",eur(-I),eur(-I)]].concat(A.map(function(c,k){ return [String(k+1),eur(c),eur(B[k])]; }))),
      parts:[P("NPV of A (€)", nA, 30, "€"), P("NPV of B (€)", nB, 30, "€"), {q:"Which project should ALPHA choose?", ch:["A","B","Neither"], a: Math.max(nA,nB)<=0?2:(nA>nB?0:1)}],
      sol:tbl(["Year","Factor","PV A","PV B"],A.map(function(c,k){ return [String(k+1),f(df(r,k+1),4),eur(c*df(r,k+1)),eur(B[k]*df(r,k+1))]; }))+'<p>NPV A = <b>'+eur(nA)+'</b>, NPV B = <b>'+eur(nB)+'</b> → '+(Math.max(nA,nB)<=0?'<b>neither</b> (both destroy value).':'choose <b>'+(nA>nB?'A':'B')+'</b> (highest NPV).')+'</p>'}; }});

def("npvtax", {s:"S1", title:"NPV with taxes and depreciation",
  diag:eq('<span class="k">CF after tax</span> = (CF before tax − Depreciation) × (1 − T) + Depreciation','EBIT = CF b.t. − depreciation · NOPAT = EBIT × (1 − T) · add depreciation back (non-cash). Discount with the after-tax rate.'),
  guess:{q:"Depreciation is not a cash outflow. Why does it still matter for NPV?", o:["It doesn't","It lowers taxes (tax shield)","It increases revenue","It changes the discount rate"], a:1, why:"Depreciation reduces taxable profit, so taxes fall by depreciation × T. You add it back because it is not cash."},
  how:["Depreciation (straight line) = investment ÷ years.","EBIT = cash flow before tax − depreciation.","Taxes = EBIT × T; NOPAT = EBIT − taxes.","Cash flow after tax = NOPAT + depreciation. Discount at the after-tax rate and subtract the investment."],
  gen:function(m){ var I = m.p([1200000,1500000,2000000]), n = 4, T = m.p([0.25,0.3,0.4]), r = m.p([0.05,0.06,0.08]), D = I/n, C = [];
    for(var t=0;t<n;t++) C.push(Math.round(I*m.d2(0.28,0.42)/10000)*10000);
    var at = C.map(function(c){ return (c-D)*(1-T)+D; }), npv = -I + sum(at.map(function(c,k){ return c*df(r,k+1); }));
    return {story:'An investment of '+eur(I)+' is depreciated straight-line over '+n+' years to zero. Tax rate '+pc(T,0)+', after-tax discount rate '+pc(r,0)+'.', table:tbl(["Year"].concat(C.map(function(c,k){return String(k+1);})),[["Cash flow before tax"].concat(C.map(function(c){return eur(c);}))]),
      parts:[P("Cash flow after tax in year 1 (€)", at[0], 5, "€"), P("NPV (€)", npv, 300, "€")],
      sol:tbl(["Year"].concat(C.map(function(c,k){return String(k+1);})),[["CF b.t."].concat(C.map(function(c){return eur(c);})),["− Depreciation"].concat(C.map(function(){return eur(D);})),["= EBIT"].concat(C.map(function(c){return eur(c-D);})),["− Taxes"].concat(C.map(function(c){return eur((c-D)*T);})),["+ Depreciation"].concat(C.map(function(){return eur(D);})),["= CF a.t."].concat(at.map(function(c){return eur(c);})),["PV"].concat(at.map(function(c,k){return eur(c*df(r,k+1));}))])+'<p>NPV = −'+eur(I)+' + Σ PV = <b>'+eur(npv)+'</b>.</p>'}; }});

/* ---------------- Sessions 2–3 · risk and return ---------------- */
def("ret", {s:"S2", title:"Realized return: dividend yield + capital gain",
  diag:eq('<span class="k">R</span> = (Div + P<sub>1</sub> − P<sub>0</sub>) ÷ P<sub>0</sub> = Div ÷ P<sub>0</sub> + (P<sub>1</sub> − P<sub>0</sub>) ÷ P<sub>0</sub>','Dividend yield + capital gain yield. The number of shares doesn\'t change the %.'),
  guess:{q:"Bought at €50, €2 dividend, sold at €48. Return?", o:["−4%","0%","+4%","−2%"], a:1, why:"(2 + 48 − 50) ÷ 50 = 0%: the dividend exactly offsets the price drop."},
  how:["Dividend yield = dividend ÷ purchase price.","Capital gain yield = (sale price − purchase price) ÷ purchase price.","Total return = the sum.","Always divide by the PURCHASE price."],
  gen:function(m){ var p0 = m.i(30,90), d = m.d2(0.5,4), p1 = p0 + m.i(-12,15), dy = d/p0*100, cg = (p1-p0)/p0*100;
    return {story:'You bought 100 shares at '+eur(p0,2)+', received a dividend of '+eur(d,2)+' per share and sold them at '+eur(p1,2)+'.', table:"",
      parts:[P("Dividend yield (%)", dy, 0.05, "%"), P("Capital gain yield (%)", cg, 0.05, "%"), P("Realized return (%)", dy+cg, 0.05, "%")],
      sol:'<p>'+f(d)+' ÷ '+p0+' = <b>'+f(dy)+'%</b> · ('+p1+' − '+p0+') ÷ '+p0+' = <b>'+f(cg)+'%</b> · total <b>'+f(dy+cg)+'%</b>.</p>'}; }});

def("sd", {s:"S2", title:"Average return, variance and volatility",
  diag:eq('<span class="k">Var</span> = Σ (R<sub>t</sub> − R̄)² ÷ (n − 1) &nbsp; · &nbsp; <span class="k">SD</span> = √Var','Historical data: divide by n − 1, not n. Work in decimals (0.07), not percent (7).'),
  guess:{q:"For historical returns, the variance divides by…", o:["n","n − 1","n + 1","n²"], a:1, why:"The course (Berk/DeMarzo) uses the sample estimate: n − 1."},
  how:["Average R̄ = sum of returns ÷ n.","For each year: (R − R̄)², in decimals.","Variance = sum of squares ÷ (n − 1).","SD = √variance; convert to % at the end."],
  gen:function(m){ var n = m.p([4,5]), R = []; for(var i=0;i<n;i++) R.push(m.i(-12,30)/100);
    var avg = sum(R)/n, v = sum(R.map(function(x){ return (x-avg)*(x-avg); }))/(n-1), s = Math.sqrt(v);
    return {story:'A stock returned:', table:tbl(["Year"].concat(R.map(function(x,k){return String(k+1);})),[["Return"].concat(R.map(function(x){return f(x*100,0)+"%";}))]),
      parts:[P("Average return (%)", avg*100, 0.02, "%"), P("Variance (decimal, e.g. 0.0187)", v, 0.0001, ""), P("Volatility / SD (%)", s*100, 0.05, "%")],
      sol:'<p>R̄ = '+f(avg*100)+'%. Squares: '+R.map(function(x){ return '('+f(x,2)+' − '+f(avg,4)+')²'; }).join(' + ')+' = '+f(v*(n-1),5)+'. Var = '+f(v*(n-1),5)+' ÷ '+(n-1)+' = <b>'+f(v,5)+'</b>. SD = √'+f(v,5)+' = <b>'+f(s*100)+'%</b>.</p>'}; }});

def("pfer", {s:"S3", title:"Portfolio weights and expected return",
  diag:eq('<span class="k">w<sub>i</sub></span> = value in i ÷ total value &nbsp; · &nbsp; <span class="k">E(R<sub>P</sub>)</span> = Σ w<sub>i</sub> E(R<sub>i</sub>)','Expected return is always the weighted average. (Volatility is not!)'),
  guess:{q:"€10,000 in a stock expecting 10%, €30,000 in one expecting 16%. E(R_P)?", o:["13%","14.5%","16%","26%"], a:1, why:"0.25 × 10% + 0.75 × 16% = 14.5%."},
  how:["Total = sum of the amounts (\"the rest\" = total − the others).","Weight = amount ÷ total.","E(R_P) = Σ weight × expected return.","Weights must add to 100%."],
  gen:function(m){ var tot = m.p([60000,80000,85000,100000]), w1 = m.p([0.2,0.25,0.3,0.4]), a2 = Math.round(tot*m.d2(0.25,0.45)/1000)*1000, a1 = tot*w1, a3 = tot-a1-a2, e = [m.i(6,20),m.i(8,26),m.i(5,22)];
    var ws = [a1/tot,a2/tot,a3/tot], er = ws[0]*e[0]+ws[1]*e[1]+ws[2]*e[2];
    return {story:'You have '+eur(tot)+'. You put '+pc(w1,0)+' of it into stock 1 (expected return '+e[0]+'%), '+eur(a2)+' into stock 2 ('+e[1]+'%) and the rest into stock 3 ('+e[2]+'%).', table:"",
      parts:[P("Weight of stock 3 (%)", ws[2]*100, 0.05, "%"), P("Expected portfolio return (%)", er, 0.05, "%")],
      sol:'<p>Amounts: '+eur(a1)+', '+eur(a2)+', rest '+eur(a3)+'. Weights '+pc(ws[0])+', '+pc(ws[1])+', <b>'+pc(ws[2])+'</b>. E(R<sub>P</sub>) = '+ws.map(function(w,k){ return f(w,4)+' × '+e[k]+'%'; }).join(' + ')+' = <b>'+f(er)+'%</b>.</p>'}; }});

def("pfsd", {s:"S3", title:"Volatility of a two-stock portfolio",
  diag:eq('<span class="k">Var(R<sub>P</sub>)</span> = w<sub>1</sub>²SD<sub>1</sub>² + w<sub>2</sub>²SD<sub>2</sub>² + 2 w<sub>1</sub>w<sub>2</sub> ρ SD<sub>1</sub>SD<sub>2</sub>','With ρ &lt; 1 the portfolio SD is BELOW the weighted average of the SDs: that is diversification.'),
  guess:{q:"Two stocks, SD 41% and 28%, 50/50, correlation 0.48. Portfolio SD is…", o:["34.5% (the average)","Below 34.5%","Above 41%","Exactly 28%"], a:1, why:"Correlation below 1 means some risk cancels out: the course example gives 29.86%."},
  how:["E(R_P) = w1 E(R1) + w2 E(R2).","Var = w1²SD1² + w2²SD2² + 2 w1 w2 ρ SD1 SD2 (decimals).","SD = √Var.","Compare with the weighted average SD to show the diversification effect."],
  gen:function(m){ var w = m.p([0.3,0.4,0.5,0.6,0.7]), s1 = m.i(10,40)/100, s2 = m.i(5,30)/100, rho = m.p([-0.4,-0.3,0,0.2,0.46,0.6]), e1 = m.i(5,14), e2 = m.i(2,12);
    var er = w*e1+(1-w)*e2, v = w*w*s1*s1+(1-w)*(1-w)*s2*s2+2*w*(1-w)*rho*s1*s2;
    return {story:'Portfolio of '+pc(w,0)+' stock A and '+pc(1-w,0)+' stock B.', table:tbl(["","E(R)","SD"],[["A",e1+"%",f(s1*100,0)+"%"],["B",e2+"%",f(s2*100,0)+"%"]])+'<p>Correlation ρ = '+f(rho,2)+'</p>',
      parts:[P("Expected return (%)", er, 0.05, "%"), P("Volatility (%)", Math.sqrt(v)*100, 0.08, "%")],
      sol:'<p>E(R) = '+f(w,2)+' × '+e1+'% + '+f(1-w,2)+' × '+e2+'% = <b>'+f(er)+'%</b>.</p><p>Var = '+f(w,2)+'² × '+f(s1,2)+'² + '+f(1-w,2)+'² × '+f(s2,2)+'² + 2 × '+f(w,2)+' × '+f(1-w,2)+' × '+f(rho,2)+' × '+f(s1,2)+' × '+f(s2,2)+' = '+f(v,5)+' → SD = <b>'+f(Math.sqrt(v)*100)+'%</b> (weighted average SD would be '+f((w*s1+(1-w)*s2)*100)+'%).</p>'}; }});

def("mvp", {s:"S3", title:"Minimum variance portfolio",
  diag:eq('<span class="k">w<sub>1</sub></span> = (σ<sub>2</sub>² − σ<sub>1</sub>σ<sub>2</sub>ρ) ÷ (σ<sub>1</sub>² + σ<sub>2</sub>² − 2σ<sub>1</sub>σ<sub>2</sub>ρ)','w2 = 1 − w1. Then use the usual E(R) and volatility formulas.'),
  guess:{q:"In the minimum variance portfolio, the riskier stock usually gets…", o:["The bigger weight","The smaller weight","Exactly 50%","Zero"], a:1, why:"The formula puts more weight on the less volatile stock (course: 69% in the 15% stock, 31% in the 25% stock)."},
  how:["w1 = (σ2² − σ1σ2ρ) ÷ (σ1² + σ2² − 2σ1σ2ρ).","w2 = 1 − w1.","E(R_MVP) = w1 E(R1) + w2 E(R2).","Volatility with the two-asset formula."],
  gen:function(m){ var s1 = m.i(10,20)/100, s2 = m.i(21,35)/100, rho = m.p([-0.5,-0.3,-0.2,0,0.2]), e1 = m.i(5,10), e2 = m.i(11,18);
    var w1 = (s2*s2-s1*s2*rho)/(s1*s1+s2*s2-2*s1*s2*rho), er = w1*e1+(1-w1)*e2, v = w1*w1*s1*s1+(1-w1)*(1-w1)*s2*s2+2*w1*(1-w1)*rho*s1*s2;
    return {story:'Two stocks; find the minimum variance portfolio.', table:tbl(["","E(R)","σ"],[["1",e1+"%",f(s1*100,0)+"%"],["2",e2+"%",f(s2*100,0)+"%"]])+'<p>ρ = '+f(rho,1)+'</p>',
      parts:[P("Weight of stock 1 (%)", w1*100, 0.3, "%"), P("Expected return of the MVP (%)", er, 0.06, "%"), P("Volatility of the MVP (%)", Math.sqrt(v)*100, 0.08, "%")],
      sol:'<p>w<sub>1</sub> = ('+f(s2,2)+'² − '+f(s1,2)+' × '+f(s2,2)+' × '+f(rho,1)+') ÷ ('+f(s1,2)+'² + '+f(s2,2)+'² − 2 × '+f(s1,2)+' × '+f(s2,2)+' × '+f(rho,1)+') = <b>'+f(w1*100)+'%</b>, w<sub>2</sub> = '+f((1-w1)*100)+'%.</p><p>E(R) = <b>'+f(er)+'%</b> · Var = '+f(v,5)+' → σ = <b>'+f(Math.sqrt(v)*100)+'%</b>.</p>'}; }});

/* ---------------- Sessions 4–5 · CAPM and cost of capital ---------------- */
def("capm", {s:"S4–5", title:"CAPM cost of equity and project NPV",
  diag:eq('<span class="k">r<sub>E</sub></span> = r<sub>f</sub> + β × (r<sub>M</sub> − r<sub>f</sub>)','Market risk premium = r_M − r_f. If the premium is given directly, don\'t subtract r_f again.'),
  guess:{q:"r_f 3%, market return 9%, β 1.25. Cost of equity?", o:["11.25%","10.5%","14.25%","7.5%"], a:1, why:"3% + 1.25 × (9% − 3%) = 10.5%. The trap: multiplying β by 9% instead of the premium."},
  how:["Market risk premium = r_M − r_f.","r_E = r_f + β × premium.","Discount the project's cash flows at r_E (all-equity project).","NPV = −investment + Σ PV."],
  gen:function(m){ var rf = m.p([0.02,0.025,0.03,0.035]), rm = m.p([0.08,0.085,0.09,0.1]), b = m.p([0.8,0.9,1.1,1.25,1.4]), re = rf+b*(rm-rf), I = m.p([5,6,8])*1e6, C = [m.d1(0.28,0.4),m.d1(0.35,0.45),m.d1(0.4,0.55)].map(function(x){ return Math.round(I*x/100000)*100000; });
    var npv = -I + sum(C.map(function(c,k){ return c*df(re,k+1); }));
    return {story:'A project needs '+eur(I)+' and brings '+C.map(eur).join(', ')+' in years 1–3. Risk-free rate '+pc(rf,1)+', market return '+pc(rm,1)+', β = '+b+'.', table:"",
      parts:[P("Cost of equity (%)", re*100, 0.02, "%"), P("NPV (€)", npv, 3000, "€")],
      sol:'<p>r<sub>E</sub> = '+pc(rf,1)+' + '+b+' × ('+pc(rm,1)+' − '+pc(rf,1)+') = <b>'+pc(re,2)+'</b>.</p><p>NPV = −'+eur(I)+' + '+C.map(function(c,k){ return eur(c)+' × '+f(1+re,4)+'<sup>−'+(k+1)+'</sup>'; }).join(' + ')+' = <b>'+eur(npv)+'</b>.</p>'}; }});

def("kd", {s:"S4–5", title:"Cost of debt: expected loss and debt beta",
  diag:eq('<span class="k">r<sub>D</sub></span> = y − p × L &nbsp; or &nbsp; <span class="k">r<sub>D</sub></span> = r<sub>f</sub> + β<sub>D</sub> × MRP','y = yield to maturity (promised), p = default rate, L = loss rate (loss given default). The expected return is below the promised yield.'),
  guess:{q:"Why is a bond's expected return below its yield to maturity?", o:["Taxes","The yield assumes no default; expected return subtracts expected losses","Inflation","Coupons are reinvested"], a:1, why:"YTM is the promised return if everything is paid. Expected loss = default probability × loss rate."},
  how:["Approach 1: r_D = YTM − default rate × loss rate.","Approach 2: r_D = r_f + β_D × market risk premium.","Both are rough estimates; for AA/AAA debt, r_D ≈ yield.","Use r_D in the WACC."],
  gen:function(m){ var y = m.p([0.04,0.045,0.05,0.055,0.06]), p = m.p([0.005,0.011,0.022,0.03]), L = m.p([0.5,0.6]), rf = m.p([0.025,0.03]), mrp = m.p([0.05,0.06]), bd = m.p([0.11,0.15,0.21,0.26]);
    return {story:'A bond yields '+pc(y,1)+' to maturity. Default rate for its rating '+pc(p,1)+', loss rate '+pc(L,0)+'. Risk-free rate '+pc(rf,1)+', market risk premium '+pc(mrp,0)+', debt beta '+bd+'.', table:"",
      parts:[P("r_D via expected loss (%)", (y-p*L)*100, 0.02, "%"), P("r_D via debt beta (%)", (rf+bd*mrp)*100, 0.02, "%")],
      sol:'<p>'+pc(y,1)+' − '+pc(p,1)+' × '+f(L,2)+' = <b>'+pc(y-p*L,2)+'</b> · '+pc(rf,1)+' + '+bd+' × '+pc(mrp,0)+' = <b>'+pc(rf+bd*mrp,2)+'</b>. Both are below the promised yield.</p>'}; }});

def("ru", {s:"S4–5", title:"Unlevered (asset) cost of capital from a comparable",
  diag:eq('<span class="k">r<sub>U</sub></span> = E/(E+D) × r<sub>E</sub> + D/(E+D) × r<sub>D</sub> &nbsp; · &nbsp; <span class="k">β<sub>U</sub></span> = E/(E+D) × β<sub>E</sub> + D/(E+D) × β<sub>D</sub>','Pre-tax weights, market values. Two ways: average the returns, or unlever the beta and use the CAPM.'),
  guess:{q:"An all-equity, unlisted firm uses a levered comparable's β of 1.05 directly. The problem?", o:["None","The comparable's β includes its financial risk; unlever it first","β must be above 1","It should use book values"], a:1, why:"Leverage raises equity beta. Unlever to the asset beta, then apply."},
  how:["Comparable's r_E = r_f + β_E × MRP.","r_U = E/(E+D) × r_E + D/(E+D) × r_D.","Or: β_U = E/(E+D) × β_E + D/(E+D) × β_D, then r_U = r_f + β_U × MRP.","Use MARKET values of equity and debt."],
  gen:function(m){ var E = m.p([400,600,800,900]), D = m.p([200,300,500,600]), b = m.p([0.9,1.05,1.2,1.3]), rf = m.p([0.02,0.03]), mrp = m.p([0.05,0.06]), rd = m.p([0.03,0.032,0.035,0.04]);
    var re = rf+b*mrp, ru = (E*re+D*rd)/(E+D), bu = E*b/(E+D), ru2 = rf+bu*mrp;
    return {story:'Comparable firm CAR: equity market value €'+E+'m, β<sub>E</sub> = '+b+', debt €'+D+'m (AA rating: r<sub>D</sub> = yield = '+pc(rd,1)+', β<sub>D</sub> = 0). Risk-free rate '+pc(rf,0)+', market risk premium '+pc(mrp,0)+'.', table:"",
      parts:[P("CAR's cost of equity (%)", re*100, 0.02, "%"), P("Unlevered cost of capital, weighted average (%)", ru*100, 0.03, "%"), P("Unlevered beta", bu, 0.01, ""), P("Unlevered cost of capital via β_U (%)", ru2*100, 0.05, "%")],
      sol:'<p>r<sub>E</sub> = '+pc(rf,0)+' + '+b+' × '+pc(mrp,0)+' = <b>'+pc(re)+'</b> · r<sub>U</sub> = '+E+'/'+(E+D)+' × '+pc(re)+' + '+D+'/'+(E+D)+' × '+pc(rd,1)+' = <b>'+pc(ru)+'</b>.</p><p>β<sub>U</sub> = '+E+'/'+(E+D)+' × '+b+' = <b>'+f(bu,3)+'</b> → r<sub>U</sub> = '+pc(rf,0)+' + '+f(bu,3)+' × '+pc(mrp,0)+' = <b>'+pc(ru2)+'</b>. The two differ slightly because β<sub>D</sub> = 0 assumes r<sub>D</sub> = r<sub>f</sub>.</p>'}; }});

def("wacc", {s:"S4–5", title:"WACC after tax: market vs book values",
  diag:eq('<span class="k">r<sub>WACC</sub></span> = E/(E+D) × r<sub>E</sub> + D/(E+D) × r<sub>D</sub> × (1 − T)','Market values, not book values. Without the (1 − T) it is the pre-tax WACC = r_U.'),
  guess:{q:"Why is debt multiplied by (1 − T) in the WACC?", o:["Debt is riskier","Interest is tax-deductible, so debt costs less after tax","Equity is taxed twice","Convention only"], a:1, why:"Interest reduces taxable income: the interest tax shield."},
  how:["r_E with the CAPM; r_D (e.g. YTM − p × L).","Weights with MARKET values: E/(E+D) and D/(E+D).","WACC = w_E r_E + w_D r_D (1 − T).","Book-value weights give a different (wrong) answer when book ≠ market."],
  gen:function(m){ var rf = 0.03, rm = m.p([0.08,0.09]), b = m.p([1.1,1.25,1.4]), re = rf+b*(rm-rf), rd = m.p([0.035,0.037,0.04]), T = m.p([0.25,0.3]), E = m.p([600,800,1000]), D = m.p([500,900,700]), Eb = m.p([300,350,450]);
    var w = (E*re+D*rd*(1-T))/(E+D), wb = (Eb*re+D*rd*(1-T))/(Eb+D), ru = (E*re+D*rd)/(E+D);
    return {story:'Risk-free '+pc(rf,0)+', market return '+pc(rm,0)+', equity β '+b+'. Cost of debt '+pc(rd,1)+'. Tax rate '+pc(T,0)+'. Equity: market value €'+E+'m, book value €'+Eb+'m. Debt: €'+D+'m (market = book).', table:"",
      parts:[P("Cost of equity (%)", re*100, 0.02, "%"), P("Unlevered (pre-tax) cost of capital (%)", ru*100, 0.03, "%"), P("WACC after tax, market values (%)", w*100, 0.03, "%"), P("WACC after tax, book values (%)", wb*100, 0.03, "%")],
      sol:'<p>r<sub>E</sub> = '+pc(re)+' · r<sub>U</sub> = '+E+'/'+(E+D)+' × '+pc(re)+' + '+D+'/'+(E+D)+' × '+pc(rd,1)+' = <b>'+pc(ru)+'</b>.</p><p>WACC = '+E+'/'+(E+D)+' × '+pc(re)+' + '+D+'/'+(E+D)+' × '+pc(rd,1)+' × '+(1-T)+' = <b>'+pc(w)+'</b>. With book values: '+Eb+'/'+(Eb+D)+' … = <b>'+pc(wb)+'</b>. Book equity understates the weight of (expensive) equity, so the book WACC is too low: use market values.</p>'}; }});

/* ---------------- Sessions 6–7 · capital structure ---------------- */
def("mm2", {s:"S6–7", title:"MM proposition 2: leverage and the cost of equity",
  diag:eq('<span class="k">r<sub>E</sub></span> = r<sub>U</sub> + D/E × (r<sub>U</sub> − r<sub>D</sub>)','Perfect markets: the WACC stays equal to r_U whatever the debt level. Cheaper debt is offset by riskier equity.'),
  guess:{q:"Perfect markets, r_U = 15%, r_D = 5%. The firm moves from 0% to 50% debt. Its WACC…", o:["Falls to 10%","Stays 15%","Rises","Falls to 5%"], a:1, why:"MM: r_E rises to 25%, so 0.5 × 25% + 0.5 × 5% = 15%."},
  how:["r_E = r_U + D/E × (r_U − r_D).","Check: E/(E+D) × r_E + D/(E+D) × r_D = r_U.","D/E is debt ÷ EQUITY, not debt ÷ total value.","Leverage raises equity risk and its required return; the firm value doesn't change."],
  gen:function(m){ var ru = m.p([0.1,0.12,0.15]), rd = m.p([0.04,0.05,0.06]), d = m.p([0.2,0.4,0.5,0.6]), DE = d/(1-d), re = ru+DE*(ru-rd);
    return {story:'Perfect capital markets. Unlevered cost of capital '+pc(ru,0)+', risk-free debt at '+pc(rd,0)+'. The firm finances '+pc(d,0)+' of its value with debt.', table:"",
      parts:[P("Debt-to-equity ratio D/E", DE, 0.01, ""), P("Cost of levered equity (%)", re*100, 0.05, "%"), P("WACC (%)", ru*100, 0.05, "%")],
      sol:'<p>D/E = '+f(d,2)+' ÷ '+f(1-d,2)+' = <b>'+f(DE,3)+'</b> · r<sub>E</sub> = '+pc(ru,0)+' + '+f(DE,3)+' × ('+pc(ru,0)+' − '+pc(rd,0)+') = <b>'+pc(re)+'</b> · WACC = '+f(1-d,2)+' × '+pc(re)+' + '+f(d,2)+' × '+pc(rd,0)+' = <b>'+pc(ru)+'</b> = r<sub>U</sub>.</p>'}; }});

def("beta", {s:"S6–7", title:"Industry betas: unlever, average, relever",
  diag:eq('<span class="k">β<sub>U</sub></span> = β<sub>E</sub> ÷ (1 + D/E) &nbsp; · &nbsp; <span class="k">β<sub>E</sub></span> = β<sub>U</sub> × (1 + D/E)','With risk-free debt (β_D = 0). Never average levered betas: unlever first, average, then relever with YOUR D/E.'),
  guess:{q:"To use peers' betas for an unlisted firm, you first…", o:["Average the equity betas","Unlever each peer's beta, then average","Use the highest beta","Use 1.0"], a:1, why:"Peers have different leverage, so their equity betas aren't comparable until unlevered."},
  how:["For each peer: β_U = β_E ÷ (1 + D/E).","Average the asset betas.","Relever: β_E = β_U × (1 + D/E of your firm).","Cost of equity with the CAPM."],
  gen:function(m){ var n = 4, pe = []; for(var i=0;i<n;i++) pe.push([m.d2(0.8,1.4), m.p([0.1,0.2,0.23,0.3,0.45,0.5])]);
    var bu = pe.map(function(x){ return x[0]/(1+x[1]); }), avg = sum(bu)/n, de = m.p([0.3,0.4,0.5,0.6]), be = avg*(1+de), rf = m.p([0.02,0.025,0.03]), rm = m.p([0.08,0.085,0.09]), re = rf+be*(rm-rf);
    return {story:'An unlisted firm with D/E = '+de+' (risk-free debt) uses these peers. Risk-free rate '+pc(rf,1)+', market return '+pc(rm,1)+'.', table:tbl(["Peer","Equity β","D/E"],pe.map(function(x,k){ return ["ABCD"[k], f(x[0],2), f(x[1],2)]; })),
      parts:[P("Average asset beta", avg, 0.005, ""), P("Your levered equity beta", be, 0.01, ""), P("Your cost of equity (%)", re*100, 0.06, "%")],
      sol:'<p>Asset betas: '+bu.map(function(b,k){ return "ABCD"[k]+' '+f(pe[k][0],2)+' ÷ '+f(1+pe[k][1],2)+' = '+f(b,4); }).join(' · ')+' → average <b>'+f(avg,4)+'</b>.</p><p>β<sub>E</sub> = '+f(avg,4)+' × '+f(1+de,2)+' = <b>'+f(be,4)+'</b> · r<sub>E</sub> = '+pc(rf,1)+' + '+f(be,4)+' × '+pc(rm-rf,1)+' = <b>'+pc(re)+'</b>.</p>'}; }});

def("home", {s:"S6–7", title:"Homemade leverage (MM arbitrage)",
  diag:eq('Buy <span class="k">x%</span> of L\'s equity &nbsp;=&nbsp; buy <span class="k">x%</span> of U\'s equity + borrow <span class="k">x%</span> of L\'s debt','Same cash flows → same value. If investors can lever on their own, the firm\'s leverage can\'t create value.'),
  guess:{q:"To copy a 2% stake in a levered firm's equity using the unlevered twin, an investor…", o:["Buys 2% of U only","Buys 2% of U and borrows 2% of L's debt personally","Buys 4% of U","Lends money"], a:1, why:"Borrowing on your own reproduces the firm's leverage: homemade leverage."},
  how:["Stake % = investment ÷ value of L's equity.","Replication: buy that % of U's equity and borrow that % of L's debt.","Profit via L: % × (EBIT − interest). Via U: % × EBIT − interest on personal loan.","Equal profits ⇒ equal firm values (law of one price)."],
  gen:function(m){ var V = m.p([800000,1000000,1200000]), D = m.p([0.3,0.375,0.4,0.5])*V, rd = m.p([0.05,0.06]), ebit = V*m.p([0.08,0.1]), E = V-D, inv = m.p([5000,10000,20000]), s = inv/E;
    return {story:'U is all-equity financed (value '+eur(V)+'). L is identical but has '+eur(D)+' of debt at '+pc(rd,0)+'; its equity is worth '+eur(E)+'. Both earn '+eur(ebit)+' before interest. An investor wants leverage and invests '+eur(inv)+'; she can borrow at '+pc(rd,0)+'.', table:"",
      parts:[P("Stake in U she must buy to copy L (€)", s*V, 1, "€"), P("Personal loan (€)", s*D, 1, "€"), P("Her net profit either way (€)", s*(ebit-D*rd), 1, "€")],
      sol:'<p>Stake = '+eur(inv)+' ÷ '+eur(E)+' = '+pc(s,2)+'. Via L: '+pc(s,2)+' × ('+eur(ebit)+' − '+eur(D*rd)+') = <b>'+eur(s*(ebit-D*rd))+'</b>. Via U: buy '+pc(s,2)+' of U = <b>'+eur(s*V)+'</b>, borrow <b>'+eur(s*D)+'</b>; profit '+eur(s*ebit)+' − '+eur(s*D*rd)+' interest = '+eur(s*(ebit-D*rd))+'. Same profit, so both firms must be worth the same.</p>'}; }});

def("tax", {s:"S6–7", title:"Interest tax shield and levered firm value",
  diag:eq('<span class="k">Annual tax shield</span> = T × r<sub>D</sub> × D &nbsp; · &nbsp; <span class="k">PV</span> = T × D (permanent debt) &nbsp; · &nbsp; <span class="k">V<sub>L</sub></span> = V<sub>U</sub> + PV(tax shield)','Discount the tax shield at r_D (as in the course exercise).'),
  guess:{q:"Debt €300,000 at 5%, tax 35%, debt kept forever. PV of the tax shield?", o:["€5,250","€105,000","€15,000","€300,000"], a:1, why:"Annual 0.35 × 15,000 = 5,250; ÷ 0.05 = 105,000 = T × D."},
  how:["Interest = r_D × D; annual tax shield = T × interest.","Check with the income statement: total income to equity + debt is higher by exactly that amount.","PV = annual shield ÷ r_D = T × D.","V_L = V_U + PV(tax shield)."],
  gen:function(m){ var Vu = m.p([800000,1000000]), D = m.p([200000,300000,400000,500000]), rd = m.p([0.05,0.06]), T = m.p([0.25,0.3,0.35]), ts = T*rd*D;
    return {story:'U (all equity) is worth '+eur(Vu)+'. Its twin L has '+eur(D)+' of permanent debt at '+pc(rd,0)+'. Tax rate '+pc(T,0)+'.', table:"",
      parts:[P("Annual tax shield (€)", ts, 1, "€"), P("PV of the tax shields (€)", ts/rd, 10, "€"), P("Value of L (€)", Vu+ts/rd, 10, "€")],
      sol:'<p>'+pc(T,0)+' × '+eur(rd*D)+' = <b>'+eur(ts)+'</b> per year · ÷ '+pc(rd,0)+' = <b>'+eur(ts/rd)+'</b> (= T × D) · V<sub>L</sub> = '+eur(Vu)+' + '+eur(ts/rd)+' = <b>'+eur(Vu+ts/rd)+'</b>.</p>'}; }});

/* ---------------- Session 8 · payout ---------------- */
def("split", {s:"S8", title:"Stock split",
  diag:eq('<span class="k">a-for-b split</span>: shares × a/b, price × b/a','Firm value and shareholder value don\'t change; only the number of shares and the price.'),
  guess:{q:"A 3-for-2 split on a €120 share. New price?", o:["€180","€80","€40","€120"], a:1, why:"3 shares for every 2: 120 × 2/3 = €80."},
  how:["New shares = old × a/b (3-for-2: × 1.5).","New price = old price × b/a.","Shareholder: shares × a/b, value unchanged.","Market value of the firm unchanged."],
  gen:function(m){ var sp = m.p([[3,2],[2,1],[4,1],[5,4]]), N = m.p([60,80,100]), V = m.p([4800,9600,12000]), p = V/N, h = m.p([100,200,300]);
    return {story:'An all-equity firm worth €'+f(V,0)+'m has '+N+'m shares. It does a '+sp[0]+'-for-'+sp[1]+' split. You hold '+h+' shares.', table:"",
      parts:[P("Price per share before (€)", p, 0.01, "€"), P("Price per share after (€)", p*sp[1]/sp[0], 0.01, "€"), P("Your shares after", h*sp[0]/sp[1], 0.01, ""), P("Your shareholder value after (€)", h*p, 1, "€")],
      sol:'<p>€'+f(V,0)+'m ÷ '+N+'m = <b>'+eur(p,2)+'</b> → × '+sp[1]+'/'+sp[0]+' = <b>'+eur(p*sp[1]/sp[0],2)+'</b> · '+h+' × '+sp[0]+'/'+sp[1]+' = <b>'+f(h*sp[0]/sp[1],0)+'</b> shares · value stays <b>'+eur(h*p)+'</b>.</p>'}; }});

def("buyback", {s:"S8", title:"Share buyback: ROE, EPS and price",
  diag:eq('<span class="k">EPS</span> = net income ÷ shares &nbsp; · &nbsp; <span class="k">ROE</span> = net income ÷ book equity &nbsp; · &nbsp; <span class="k">price</span> = EPS × P/E','Course assumption: P/E stays constant. (Under MM the price stays the same if the buyback is at a fair price.)'),
  guess:{q:"A buyback lowers the number of shares. With unchanged net income, EPS…", o:["Falls","Rises","Stays","Halves"], a:1, why:"Same earnings over fewer shares."},
  how:["Shares bought = buyback amount ÷ price.","Book equity falls by the buyback amount.","New ROE = NI ÷ new equity; new EPS = NI ÷ new shares.","New price = new EPS × the old P/E."],
  gen:function(m){ var NI = m.p([80,100,120]), N = m.p([80,100,120]), Eq = m.p([1200,1500,1800]), pe = m.p([12,15,18]), eps = NI/N, p = eps*pe, bb = Math.round(N*m.p([0.05,0.1,0.15])*p);
    var n2 = N-bb/p;
    return {story:'Net income €'+NI+'m, book equity €'+Eq+'m, '+N+'m shares at '+eur(p,2)+'. The firm buys back shares worth €'+bb+'m at that price. Assume net income and P/E stay the same.', table:"",
      parts:[P("ROE after (%)", NI/(Eq-bb)*100, 0.03, "%"), P("EPS after (€)", NI/n2, 0.01, "€"), P("New share price (€)", NI/n2*pe, 0.05, "€")],
      sol:'<p>Shares bought = '+bb+' ÷ '+f(p,2)+' = '+f(bb/p,2)+'m → '+f(n2,2)+'m left. ROE '+pc(NI/Eq)+' → '+NI+' ÷ '+(Eq-bb)+' = <b>'+pc(NI/(Eq-bb))+'</b>. EPS '+eur(eps,2)+' → <b>'+eur(NI/n2,2)+'</b>. P/E = '+pe+' → price <b>'+eur(NI/n2*pe,2)+'</b>.</p>'}; }});

def("excash", {s:"S8", title:"Excess cash: hold, invest or buy back?",
  diag:eq('<span class="k">Equity value</span> = FCF ÷ r + cash &nbsp; · &nbsp; <span class="k">price</span> = equity value ÷ shares','A project returning less than r destroys value; a fair-price buyback leaves the price unchanged.'),
  guess:{q:"A firm invests €300m of excess cash in a project returning 5% while its cost of capital is 7%. The share price…", o:["Rises","Falls","Stays","Doubles"], a:1, why:"Negative NPV: the extra cash flow is worth less than the cash spent (agency cost of excess cash)."},
  how:["Hold: (FCF ÷ r + cash) ÷ shares.","Invest: (new FCF ÷ r) ÷ shares (the cash is spent).","Buyback: shares bought = cash ÷ current price; price = (value − cash) ÷ remaining shares.","Compare the three prices."],
  gen:function(m){ var F = m.p([120,150,200]), r = m.p([0.06,0.07,0.08]), C = m.p([200,300,400]), N = m.p([200,250,300]), g = m.p([0.05,0.08,0.1]);
    var hold = (F/r+C)/N, inv = F*(1+g)/r/N, nb = C/hold, buy = (F/r)/(N-nb);
    return {story:'PINK SE generates a perpetual free cash flow of €'+F+'m, cost of capital '+pc(r,0)+', excess cash €'+C+'m, '+N+'m shares. Options: (1) keep the cash, (2) invest it in a project that raises the FCF by '+pc(g,0)+', (3) buy back shares at the current price.', table:"",
      parts:[P("Share price if it keeps the cash (€)", hold, 0.02, "€"), P("Share price if it invests (€)", inv, 0.02, "€"), P("Share price after the buyback (€)", buy, 0.02, "€")],
      sol:'<p>(1) ('+F+' ÷ '+f(r,2)+' + '+C+') ÷ '+N+' = <b>'+eur(hold,2)+'</b>. (2) '+f(F*(1+g),1)+' ÷ '+f(r,2)+' ÷ '+N+' = <b>'+eur(inv,2)+'</b>: the project returns '+pc(F*g/C,1)+' vs '+pc(r,0)+' cost of capital → '+(F*g/C<r?'value destroyed.':'value created.')+' (3) '+C+' ÷ '+f(hold,2)+' = '+f(nb,2)+'m shares bought → '+f(F/r,1)+' ÷ '+f(N-nb,2)+' = <b>'+eur(buy,2)+'</b>, unchanged.</p>'}; }});

/* ---------------- Sessions 9–10 · long-term financing ---------------- */
def("vc", {s:"S9–10", title:"Venture capital: pre- and post-money",
  diag:eq('<span class="k">Pre-money</span> = post-money − new investment &nbsp; · &nbsp; <span class="k">price</span> = pre-money ÷ existing shares','VC ownership = investment ÷ post-money. New shares = investment ÷ price.'),
  guess:{q:"Post-money €10m, the VC invests €6m. VC ownership?", o:["40%","60%","6%","Depends on the share count"], a:1, why:"6 ÷ 10 = 60%."},
  how:["VC stake = investment ÷ post-money.","Pre-money = post-money − investment; price = pre-money ÷ shares before.","VC shares = investment ÷ price.","Your stake = your shares ÷ all shares after; value = stake × post-money."],
  gen:function(m){ var post = m.p([8,10,12,15]), inv = m.p([3,4,5,6]); if(inv>=post) inv = post/2; var you = m.p([600000,750000,800000]), ang = m.p([200000,250000,400000]), pre = post-inv, n0 = you+ang, price = pre*1e6/n0, vcs = inv*1e6/price, tot = n0+vcs;
    return {story:'You founded a company and hold '+f(you,0)+' shares; an angel investor holds '+f(ang,0)+'. A VC invests €'+inv+'m at a post-money valuation of €'+post+'m.', table:"",
      parts:[P("VC ownership (%)", inv/post*100, 0.05, "%"), P("Pre-money price per share (€)", price, 0.01, "€"), P("Value of your shares after the round (€)", you/tot*post*1e6, 500, "€")],
      sol:'<p>VC = '+inv+' ÷ '+post+' = <b>'+pc(inv/post,1)+'</b>. Pre-money €'+pre+'m ÷ '+f(n0,0)+' = <b>'+eur(price,2)+'</b>. VC shares '+f(vcs,0)+' → '+f(tot,0)+' in total. You own '+pc(you/tot,1)+' × €'+post+'m = <b>'+eur(you/tot*post*1e6)+'</b>.</p>'}; }});

def("ipo", {s:"S9–10", title:"Valuing an IPO with multiples",
  diag:eq('<span class="k">Price</span> = EPS × P/E &nbsp; · &nbsp; <span class="k">Price</span> = (revenue ÷ shares) × P/S','Several multiples give a range; underwriters set an initial price range from it.'),
  guess:{q:"Net income €15m, 20m shares, peer P/E 21.2. Value per share?", o:["€15.90","€0.75","€21.20","€318"], a:0, why:"EPS = 0.75; × 21.2 = €15.90."},
  how:["EPS = net income ÷ shares after the IPO.","Value = EPS × average P/E.","Revenue per share × average price-to-revenue multiple.","Report both and the resulting range."],
  gen:function(m){ var NI = m.p([12,15,18,20]), N = m.p([15,20,25]), pe = m.d1(16,24), Rv = m.p([250,325,400]), ps = m.d1(0.6,1.4);
    return {story:'A firm going public has revenue €'+Rv+'m, net income €'+NI+'m, and will have '+N+'m shares. Comparable IPOs: average P/E '+pe+', average price-to-revenue '+ps+'.', table:"",
      parts:[P("Value per share via P/E (€)", NI/N*pe, 0.02, "€"), P("Value per share via price-to-revenue (€)", Rv/N*ps, 0.02, "€")],
      sol:'<p>EPS = '+NI+' ÷ '+N+' = '+f(NI/N,3)+' × '+pe+' = <b>'+eur(NI/N*pe,2)+'</b> · '+Rv+' ÷ '+N+' × '+ps+' = <b>'+eur(Rv/N*ps,2)+'</b>.</p>'}; }});

def("rights", {s:"S9–10", title:"Rights offer: price after the issue and value of a right",
  diag:eq('<span class="k">P after</span> = (N<sub>old</sub>P<sub>old</sub> + N<sub>new</sub>P<sub>new</sub>) ÷ (N<sub>old</sub> + N<sub>new</sub>) &nbsp; · &nbsp; <span class="k">right</span> = (P<sub>old</sub> − P<sub>new</sub>) ÷ (N<sub>old</sub>/N<sub>new</sub> + 1)','A shareholder is equally well off whether she uses the rights or sells them.'),
  guess:{q:"40m shares at €13, 10m new shares at €10. Price after?", o:["€11.50","€12.40","€13.00","€10.60"], a:1, why:"(520 + 100) ÷ 50 = €12.40."},
  how:["Subscription ratio = old ÷ new shares.","Price after = total value after ÷ total shares.","Value of a right = (P_old − P_new) ÷ (ratio + 1) = P_old − P_after.","Shareholder: participate or sell the rights, total wealth is unchanged."],
  gen:function(m){ var No = m.p([40,50,60]), ratio = m.p([3,4,5]), Nn = No/ratio, Po = m.i(12,30), Pn = Po - m.i(2,6);
    var pa = (No*Po+Nn*Pn)/(No+Nn), r = (Po-Pn)/(ratio+1);
    return {story:'A firm with '+No+'m shares at '+eur(Po,2)+' issues '+f(Nn,0)+'m new shares at '+eur(Pn,2)+' in a rights offer (one right per old share).', table:"",
      parts:[P("Share price after the issue (€)", pa, 0.01, "€"), P("Value of one subscription right (€)", r, 0.01, "€")],
      sol:'<p>('+No+' × '+Po+' + '+f(Nn,0)+' × '+Pn+') ÷ '+f(No+Nn,0)+' = <b>'+eur(pa,2)+'</b> · ratio '+ratio+':1 → ('+Po+' − '+Pn+') ÷ ('+ratio+' + 1) = <b>'+eur(r,2)+'</b> (= '+Po+' − '+f(pa,2)+').</p>'}; }});

def("bond", {s:"S9–10", title:"Bond price and quotation",
  diag:eq('<span class="k">P<sub>0</sub></span> = coupon × annuity factor + face × (1 + y)<sup>−n</sup> &nbsp; · &nbsp; AF = (1 − (1+y)<sup>−n</sup>) ÷ y','Quotation = price ÷ face value. Coupon above the yield → priced above 100%.'),
  guess:{q:"A bond's coupon rate is 5% and market yields are 4%. It trades…", o:["At 100%","Above 100%","Below 100%","At 96%"], a:1, why:"It pays more than the market requires, so investors pay a premium."},
  how:["Coupon = coupon rate × face value.","PV of coupons = coupon × AF(y, n).","PV of face value = face × (1 + y)^−n.","Price = sum; quotation = price ÷ face."],
  gen:function(m){ var F = m.p([1000,5000,10000]), c = m.p([0.03,0.04,0.05,0.06]), y = m.p([0.03,0.04,0.05,0.06,0.07]), n = m.p([3,4,5,6]); if(y===c) y += 0.01;
    var cp = c*F, af = (1-Math.pow(1+y,-n))/y, pr = cp*af + F*Math.pow(1+y,-n);
    return {story:'A bond with face value '+eur(F)+', annual coupon '+pc(c,0)+', '+n+' years to maturity. The market yield is '+pc(y,0)+'.', table:"",
      parts:[P("Bond price (€)", pr, 0.5, "€"), P("Quotation (% of face)", pr/F*100, 0.02, "%")],
      sol:'<p>Coupon '+eur(cp)+' × AF('+pc(y,0)+'; '+n+') '+f(af,4)+' = '+eur(cp*af,2)+' + '+eur(F)+' × '+f(Math.pow(1+y,-n),4)+' = '+eur(F*Math.pow(1+y,-n),2)+' → <b>'+eur(pr,2)+'</b> = <b>'+f(pr/F*100)+'%</b>.</p>'}; }});

/* ---------------- Session 11 · derivatives ---------------- */
def("fwd", {s:"S11", title:"Hedging a currency receivable with a forward",
  diag:eq('<span class="k">€ amount</span> = $ amount ÷ ($ per €)','Quotes are $ per €1. A stronger euro (more $ per €) means fewer euros for the same dollars.'),
  guess:{q:"You will receive $250m. The euro strengthens from $1.12 to $1.25. In euros you get…", o:["More","Less","The same","Can't tell"], a:1, why:"250 ÷ 1.25 = €200m vs 250 ÷ 1.12 = €223m."},
  how:["Euros = dollars ÷ (dollars per euro).","With the forward: the amount is fixed at the forward rate, whatever happens.","Unhedged: depends on the future spot rate.","The hedge removes the risk, including the upside."],
  gen:function(m){ var A = m.p([100,150,250]), s = m.p([1.08,1.1,1.12]), fw = s + m.p([0.02,0.03]), up = m.p([1.2,1.25]), dn = m.p([1.0,1.05]);
    return {story:'A company will receive $'+A+'m in six months. Spot today: $'+s+'/€. Forward rate: $'+f(fw,2)+'/€. Scenarios: euro strengthens to $'+up+'/€, or weakens to $'+f(dn,2)+'/€.', table:"",
      parts:[P("€ received with the forward (€m)", A/fw, 0.02, "€m"), P("€ received unhedged if the euro strengthens (€m)", A/up, 0.02, "€m"), P("€ received unhedged if the euro weakens (€m)", A/dn, 0.02, "€m")],
      sol:'<p>Forward: '+A+' ÷ '+f(fw,2)+' = <b>€'+f(A/fw)+'m</b> in every scenario. Unhedged: '+A+' ÷ '+up+' = <b>€'+f(A/up)+'m</b>; '+A+' ÷ '+f(dn,2)+' = <b>€'+f(A/dn)+'m</b>.</p>'}; }});

def("put", {s:"S11", title:"Protective put: profit and loss at expiry",
  diag:eq('<span class="k">Long put P&amp;L</span> = max(K − S<sub>T</sub>, 0) − premium &nbsp; · &nbsp; <span class="k">stock P&amp;L</span> = S<sub>T</sub> − S<sub>0</sub>','Stock + put: the loss is capped at the premium (if K = S0); the upside stays, minus the premium.'),
  guess:{q:"Stock at €30, put with strike €30 bought for €2. At expiry the stock is €26. Total P&L?", o:["−€4","−€2","+€2","€0"], a:1, why:"Stock −4, put +4 − 2 = +2 → total −2. That's the maximum loss."},
  how:["Stock P&L = S_T − S_0.","Put P&L = max(K − S_T, 0) − premium.","Balance = sum.","Break-even of the hedged position: S_0 + premium."],
  gen:function(m){ var S0 = m.i(20,60), K = S0, pr = m.p([1,1.5,2,2.5,3]), ST = S0 + m.i(-6,6), sp = ST-S0, op = Math.max(K-ST,0)-pr;
    return {story:'You hold shares bought at '+eur(S0,2)+' and buy put options with strike '+eur(K,2)+' for '+eur(pr,2)+'. At expiry the share price is '+eur(ST,2)+'.', table:"",
      parts:[P("P&L on the stock (€)", sp, 0.005, "€"), P("P&L on the put (€)", op, 0.005, "€"), P("Balance (€)", sp+op, 0.005, "€")],
      sol:'<p>Stock '+f(ST)+' − '+f(S0)+' = <b>'+f(sp)+'</b>. Put max('+f(K)+' − '+f(ST)+', 0) − '+f(pr)+' = <b>'+f(op)+'</b>. Balance <b>'+f(sp+op)+'</b>. Below the strike the balance is always −'+f(pr)+'; above it, stock gain − '+f(pr)+'.</p>'}; }});

/* ---------------- types added from the 2025 mock exam ---------------- */
def("retsplit", {s:"S2", title:"Total return when there was a stock split", mock:"Mock MC 1",
  diag:eq('<span class="k">R</span> = (value of your shares now + dividends received − amount paid) ÷ amount paid','Count your shares AFTER the split: a 1:2 reverse split turns 100 shares into 50; a 2-for-1 split turns them into 200.'),
  guess:{q:"You bought 100 shares at €20. After a 1:2 reverse split the price is €40. Ignoring dividends, your return is…", o:["+100%","0%","−50%","+50%"], a:1, why:"You now hold 50 shares × €40 = €2,000, exactly what you paid."},
  how:["Shares now = shares bought × split factor (1:2 reverse → × ½; 2-for-1 → × 2).","Value now = shares now × price now.","Add all dividends received (total, not per share, if given as a total).","Return = (value now + dividends − amount paid) ÷ amount paid."],
  gen:function(m){ var sp = m.p([[1,2],[2,1],[3,2],[1,3]]), n = m.p([100,200,300]), p0 = m.d2(10,40), fac = sp[0]/sp[1], p1 = Math.round(p0/fac*m.d2(0.85,1.15)*100)/100, dv = m.d2(5,40), paid = n*p0, now = n*fac*p1, r = (now+dv-paid)/paid*100;
    return {story:'One year ago you bought '+n+' shares at '+eur(p0,2)+'. During the year the company did a '+(sp[0]<sp[1]?'"'+sp[0]+':'+sp[1]+' reverse stock split" ('+sp[0]+' new share for '+sp[1]+' old)':sp[0]+'-for-'+sp[1]+' stock split')+'. Today the share price is '+eur(p1,2)+'. You received '+eur(dv,2)+' of dividends in total.', table:"",
      parts:[P("Number of shares you hold now", n*fac, 0.01, ""), P("Total return (%)", r, 0.02, "%")],
      sol:'<p>Shares: '+n+' × '+sp[0]+'/'+sp[1]+' = <b>'+f(n*fac,0)+'</b>. ('+f(n*fac,0)+' × '+f(p1)+' + '+f(dv)+' − '+f(paid)+') ÷ '+f(paid)+' = <b>'+f(r)+'%</b>.</p>'}; }});

def("cagr", {s:"S2", title:"Yearly returns, CAGR and arithmetic average", mock:"Mock Part 2 Q1, MC 2",
  diag:eq('<span class="k">r<sub>t</sub></span> = (P<sub>t</sub> + Div<sub>t</sub>) ÷ P<sub>t−1</sub> − 1 &nbsp; · &nbsp; <span class="k">CAGR</span> = [(1+r<sub>1</sub>)(1+r<sub>2</sub>)…(1+r<sub>n</sub>)]<sup>1/n</sup> − 1','CAGR (geometric) describes past performance over time; the arithmetic average is the estimate of an expected return.'),
  guess:{q:"Which average is the better estimate of next year's expected return?", o:["CAGR","Arithmetic average","The last year's return","The dividend yield"], a:1, why:"The mock's solution: the CAGR is not a good estimate of the expected return; use the arithmetic average. CAGR compares past performance across time."},
  how:["Each year: (price + dividend) ÷ last year's price − 1.","Dividend yield = dividend ÷ last year's price.","CAGR = (product of (1 + r))^(1/n) − 1.","Arithmetic average = sum of returns ÷ n."],
  gen:function(m){ var p = [m.d2(30,60)]; for(var i=0;i<3;i++) p.push(Math.round(p[i]*m.d2(0.8,1.15)*100)/100); var d = [0,m.d2(0.8,2.5),m.d2(0.8,2.5),m.d2(0.8,2.5)];
    var r = [1,2,3].map(function(t){ return (p[t]+d[t])/p[t-1]-1; }), cg = Math.pow((1+r[0])*(1+r[1])*(1+r[2]),1/3)-1, ar = sum(r)/3;
    return {story:'A company pays one dividend a year, on the date shown. Dividends are reinvested.', table:tbl(["Year","Price","Dividend"],p.map(function(x,t){ return ["Year "+t, eur(x,2), t?eur(d[t],2):"—"]; })),
      parts:[P("Return in year 3 (%)", r[2]*100, 0.02, "%"), P("Dividend yield in year 3 (%)", d[3]/p[2]*100, 0.02, "%"), P("CAGR over the three years (%)", cg*100, 0.03, "%"), P("Arithmetic average return (%)", ar*100, 0.03, "%")],
      sol:'<p>Returns: '+r.map(function(x){ return pc(x); }).join(', ')+'. Dividend yield '+f(d[3])+' ÷ '+f(p[2])+' = <b>'+pc(d[3]/p[2])+'</b>. CAGR = ('+r.map(function(x){ return f(1+x,4); }).join(' × ')+')<sup>1/3</sup> − 1 = <b>'+pc(cg)+'</b>. Arithmetic <b>'+pc(ar)+'</b>; that one estimates the expected return.</p>'}; }});

def("sharpe", {s:"S3", title:"Sharpe ratio, slope of the SML and implied beta", mock:"Mock MC 4, 5, 6",
  diag:eq('<span class="k">Sharpe</span> = (E(R) − r<sub>f</sub>) ÷ σ &nbsp; · &nbsp; <span class="k">SML slope</span> = E(R<sub>M</sub>) − r<sub>f</sub> &nbsp; · &nbsp; <span class="k">β</span> = (E(R) − r<sub>f</sub>) ÷ (E(R<sub>M</sub>) − r<sub>f</sub>)','Higher Sharpe = better reward per unit of risk. The SML plots return against BETA, so its slope is the market risk premium (not the market\'s Sharpe ratio, which is the slope of the CML).'),
  guess:{q:"Market return 10%, volatility 25%, r_f 2%. Slope of the SML?", o:["0.32","0.08","0.40","0.10"], a:1, why:"SML slope = market risk premium = 8% = 0.08. 0.32 is the market's Sharpe ratio, the slope of the capital market line."},
  how:["Sharpe of each fund = excess return ÷ volatility; compare them (no 'above one' rule).","SML slope = E(R_M) − r_f.","Implied beta: solve the CAPM for β.","Careful which line: SML uses beta, CML uses volatility."],
  gen:function(m){ var rf = m.p([1,2,3]), a = [m.i(6,12), m.i(5,12)], b = [m.i(10,16), m.i(10,18)], rm = m.p([8,9,10]), ri = rm + m.i(1,5);
    var sa = (a[0]-rf)/a[1], sb = (b[0]-rf)/b[1];
    return {story:'Risk-free rate '+rf+'%. Fund X: expected return '+a[0]+'%, volatility '+a[1]+'%. Fund Y: '+b[0]+'%, volatility '+b[1]+'%. The market\'s expected return is '+rm+'%. A stock has an expected return of '+ri+'% under the CAPM.', table:"",
      parts:[P("Sharpe ratio of X", sa, 0.005, ""), P("Sharpe ratio of Y", sb, 0.005, ""), {q:"Which fund offers the better risk–return trade-off?", ch:["X","Y","The same"], a: Math.abs(sa-sb)<0.005?2:(sa>sb?0:1)}, P("Slope of the SML (decimal)", (rm-rf)/100, 0.0005, ""), P("Beta of the stock", (ri-rf)/(rm-rf), 0.005, "")],
      sol:'<p>X: ('+a[0]+' − '+rf+') ÷ '+a[1]+' = <b>'+f(sa,3)+'</b> · Y: ('+b[0]+' − '+rf+') ÷ '+b[1]+' = <b>'+f(sb,3)+'</b> → '+(sa>sb?'X':'Y')+' is better. SML slope = '+rm+'% − '+rf+'% = <b>'+f((rm-rf)/100,2)+'</b>. β = ('+ri+' − '+rf+') ÷ ('+rm+' − '+rf+') = <b>'+f((ri-rf)/(rm-rf),3)+'</b>.</p>'}; }});

def("mkteff", {s:"S4–5", title:"Is the market portfolio efficient? (Does the CAPM hold?)", mock:"Mock Part 2 Q3",
  diag:eq('The CAPM holds only if the <span class="k">market portfolio has the highest Sharpe ratio</span>.','Compute E(R_M) and σ_M with the two-asset formulas, then compare Sharpe ratios.'),
  guess:{q:"If one part of the market has a higher Sharpe ratio than the market itself…", o:["The CAPM holds","The market portfolio is not efficient, so the CAPM does not hold","Nothing follows","The risk-free rate is wrong"], a:1, why:"Mock solution: the market is efficient only if it has the highest Sharpe ratio."},
  how:["E(R_M) = weighted average of the two parts.","σ_M with the two-asset volatility formula.","Sharpe ratio of each part and of the market.","Market not the highest → not efficient → CAPM fails."],
  gen:function(m){ var e1 = m.i(14,22), s1 = m.i(25,40), e2 = m.i(4,8), s2 = m.i(4,10), rho = m.p([-0.2,-0.1,0,0.1]), rf = m.p([1,2]);
    var em = (e1+e2)/2, v = 0.25*s1*s1/1e4+0.25*s2*s2/1e4+2*0.25*rho*s1*s2/1e4, sm = Math.sqrt(v)*100, S1 = (e1-rf)/s1, S2 = (e2-rf)/s2, SM = (em-rf)/sm;
    return {story:'All stocks fall into two equally sized portfolios. Correlation '+rho+'. Risk-free rate '+rf+'%.', table:tbl(["","E(R)","σ"],[["Portfolio 1",e1+"%",s1+"%"],["Portfolio 2",e2+"%",s2+"%"]]),
      parts:[P("Expected market return (%)", em, 0.02, "%"), P("Market volatility (%)", sm, 0.05, "%"), P("Sharpe ratio of the market", SM, 0.005, ""), {q:"Does the CAPM hold?", ch:["Yes, the market has the highest Sharpe ratio","No, the market is not efficient"], a: SM>=Math.max(S1,S2)?0:1}],
      sol:'<p>E(R<sub>M</sub>) = <b>'+f(em)+'%</b> · Var = 0.25 × '+f(s1/100,2)+'² + 0.25 × '+f(s2/100,2)+'² + 2 × 0.25 × '+rho+' × '+f(s1/100,2)+' × '+f(s2/100,2)+' = '+f(v,5)+' → σ<sub>M</sub> = <b>'+f(sm)+'%</b>. Sharpe: P1 '+f(S1,2)+', P2 '+f(S2,2)+', market <b>'+f(SM,2)+'</b> → '+(SM>=Math.max(S1,S2)?'the market is efficient.':'a portfolio beats the market, so it is <b>not efficient</b> and the CAPM does not hold.')+'</p>'}; }});

def("target", {s:"S3", title:"Target-return weights and the zero-risk portfolio (ρ = −1)", mock:"Mock Part 2 Q2",
  diag:eq('<span class="k">w<sub>1</sub></span> = (target − E(R<sub>2</sub>)) ÷ (E(R<sub>1</sub>) − E(R<sub>2</sub>)) &nbsp; · &nbsp; with ρ = −1: <span class="k">w<sub>1</sub></span> = σ<sub>2</sub> ÷ (σ<sub>1</sub> + σ<sub>2</sub>) gives σ = 0','Perfect negative correlation lets you remove all risk.'),
  guess:{q:"Two stocks with correlation −1. Can a combination have zero volatility?", o:["No, never","Yes","Only with short selling","Only if their volatilities are equal"], a:1, why:"With ρ = −1, weighting by w1 = σ2 ÷ (σ1 + σ2) cancels all risk."},
  how:["Target weight: solve target = w1 E(R1) + (1 − w1) E(R2).","Zero-risk weight (ρ = −1): w1 = σ2 ÷ (σ1 + σ2).","w2 = 1 − w1; money = weight × budget.","Report % with two decimals, as the exam asks."],
  gen:function(m){ var e1 = m.i(8,15), e2 = e1 + m.i(3,8), s1 = m.i(8,15), s2 = m.i(18,30), t = e1 + m.i(1, e2-e1-1), B = m.p([10000,20000,50000]);
    var w = (t-e2)/(e1-e2), wz = s2/(s1+s2);
    return {story:'You have '+eur(B)+'. Two stocks with correlation −1: stock 1 E(R) '+e1+'%, σ '+s1+'%; stock 2 E(R) '+e2+'%, σ '+s2+'%.', table:"",
      parts:[P("Weight of stock 1 for an expected return of "+t+"% (%)", w*100, 0.02, "%"), P("Weight of stock 1 in the zero-volatility portfolio (%)", wz*100, 0.02, "%"), P("€ in stock 1 for the zero-volatility portfolio", wz*B, 2, "€")],
      sol:'<p>('+t+' − '+e2+') ÷ ('+e1+' − '+e2+') = <b>'+pc(w)+'</b> (stock 2: '+pc(1-w)+'). Zero risk: '+s2+' ÷ ('+s1+' + '+s2+') = <b>'+pc(wz)+'</b> → <b>'+eur(wz*B)+'</b> in stock 1, '+eur((1-wz)*B)+' in stock 2.</p>'}; }});

def("lev", {s:"S6–7", title:"Equity beta from the CAPM, then the asset beta", mock:"Mock Part 2 Q4",
  diag:eq('<span class="k">β<sub>E</sub></span> = (r<sub>E</sub> − r<sub>f</sub>) ÷ (r<sub>M</sub> − r<sub>f</sub>) &nbsp; · &nbsp; <span class="k">β<sub>U</sub></span> = E/(E+D) × β<sub>E</sub> + D/(E+D) × β<sub>D</sub>','With taxes and β_D = 0 (formula sheet): β_L = β_U [1 + (1 − τ) D/E]. Risky debt carries part of the risk, so the equity beta is LOWER than with risk-free debt.'),
  guess:{q:"Two firms, same assets and leverage; one has risky debt. Its equity beta is…", o:["Higher","Lower","The same","Zero"], a:1, why:"Debtholders bear part of the risk (β_D > 0), so less is left for equity: β_E = β_U + (β_U − β_D) D/E."},
  how:["Equity beta: solve the CAPM for β.","Asset beta = E/(E+D) × β_E (+ D/(E+D) × β_D, zero if debt is risk-free).","Explain: the asset beta removes the financial risk of leverage, so it's lower than the equity beta.","With taxes: β_L = β_U × [1 + (1 − τ) D/E]."],
  gen:function(m){ var E = m.p([100,200,300]), D = m.p([50,100,150]), rf = m.p([2,3]), rm = rf + m.p([4,5,6]), re = rf + m.d1(4,9), T = m.p([0.25,0.3]), de2 = m.p([0.5,0.8,1]);
    var be = (re-rf)/(rm-rf), bu = E/(E+D)*be, bl = bu*(1+(1-T)*de2);
    return {story:'A listed firm: equity €'+E+'bn, debt €'+D+'bn (risk-free), expected return on equity '+f(re,1)+'%. Risk-free rate '+rf+'%, expected market return '+rm+'%.', table:"",
      parts:[P("Equity beta", be, 0.005, ""), P("Asset (unlevered) beta", bu, 0.005, ""), P("Levered beta if D/E became "+de2+" with tax rate "+pc(T,0)+" (formula sheet)", bl, 0.01, "")],
      sol:'<p>β<sub>E</sub> = ('+f(re,1)+' − '+rf+') ÷ ('+rm+' − '+rf+') = <b>'+f(be,4)+'</b> · β<sub>U</sub> = '+E+'/'+(E+D)+' × '+f(be,4)+' = <b>'+f(bu,4)+'</b> · β<sub>L</sub> = '+f(bu,4)+' × [1 + '+f(1-T,2)+' × '+de2+'] = <b>'+f(bl,4)+'</b>.</p>'}; }});

def("margin", {s:"S6–7", title:"Return on own capital when you borrow (leverage)", mock:"Mock session excursus",
  diag:eq('<span class="k">r<sub>E</sub></span> = r + D/E × (r − r<sub>D</sub>)','Same logic as MM proposition 2: borrowing magnifies the return on your own money.'),
  guess:{q:"A stock returns 15%. You fund half with your own money and borrow half at 2%. Your return?", o:["15%","28%","30%","13%"], a:1, why:"15% + 1 × (15% − 2%) = 28%."},
  how:["D/E = borrowed ÷ own money.","r_E = r + D/E × (r − r_D).","Check with amounts: (total × r − debt × r_D) ÷ own money.","If r < r_D, leverage makes it worse."],
  gen:function(m){ var r = m.i(-10,25), w = m.p([0.4,0.5,0.6,0.75]), rd = m.p([2,3,4,5]), de = (1-w)/w, re = r+de*(r-rd);
    return {story:'A stock returned '+r+'% last year. A fund bought it putting in '+pc(w,0)+' own capital and borrowing the rest at '+rd+'%.', table:"",
      parts:[P("Debt-to-equity ratio", de, 0.005, ""), P("Return on the fund's own capital (%)", re, 0.02, "%")],
      sol:'<p>D/E = '+f(1-w,2)+' ÷ '+f(w,2)+' = <b>'+f(de,3)+'</b> · '+r+'% + '+f(de,3)+' × ('+r+'% − '+rd+'%) = <b>'+f(re)+'%</b>.</p>'}; }});

def("bookb", {s:"S9–10", title:"Book building: the issue price from the bids", mock:"Mock Part 2 Q6",
  diag:eq('<span class="k">Issue price</span> = the highest price at which cumulative demand ≥ shares offered','Add up demand from the highest price downwards. IPOs are usually priced below estimated value (underpricing), so first-day returns tend to be positive.'),
  guess:{q:"Bids are sorted from the highest price down. You stop at the first price where…", o:["Any bid exists","Cumulative demand covers the shares offered","Demand is largest","The price is lowest"], a:1, why:"Everyone bidding at or above that price gets shares at that single price (mock: €59.20 for 1 million shares)."},
  how:["Sort bids from the highest price.","Cumulate the number of shares.","The issue price is the first (highest) price where the cumulative demand reaches the offering.","Discuss underpricing: issued at a discount because of asymmetric information, so the first-day return is likely positive."],
  gen:function(m){ var p0 = m.i(20,60), rows = [], cum = 0, N = m.p([1000000,2000000,5000000]), unit = N/10;
    for(var i=0;i<7;i++){ var q = unit*m.p([1,1,2,2,3,5]); cum += q; rows.push([p0 - i*m.p([0.1,0.2,0.5]) , q, cum]); }
    rows.forEach(function(r,i){ if(i) r[0] = Math.min(r[0], rows[i-1][0]-0.1); r[0] = Math.round(r[0]*100)/100; });
    var hit = rows.filter(function(r){ return r[2]>=N; })[0]; if(!hit){ N = rows[5][2]; hit = rows[5]; }
    return {story:'A company wants to sell '+f(N,0)+' shares in a book-building IPO. The underwriter received these bids:', table:tbl(["Price","Shares bid"],rows.map(function(r){ return [eur(r[0],2), f(r[1],0)]; })),
      parts:[P("Issue price (€)", hit[0], 0.001, "€")],
      sol:tbl(["Price","Cumulative demand"],rows.map(function(r){ return [eur(r[0],2), f(r[2],0)+(r===hit?' ← first ≥ '+f(N,0):'')]; }))+'<p>Issue price <b>'+eur(hit[0],2)+'</b>.</p>'}; }});

def("optpay", {s:"S11", title:"Option payoff vs profit at expiry (long and short)", mock:"Mock MC 15, Part 2 Q7",
  diag:eq('<span class="k">Call payoff</span> = max(0, S − K) &nbsp; · &nbsp; <span class="k">Put payoff</span> = max(0, K − S)','Short position = minus the payoff. P&amp;L adds the premium: buyer pays it (−), seller receives it (+). The exam distinguishes PAYOFF from P&amp;L.'),
  guess:{q:"You SOLD a call for €1, strike €25; at expiry the stock is €27. Your payoff?", o:["−€2","−€1","+€1","€0"], a:0, why:"Payoff = −max(0, 27 − 25) = −€2. Your P&L is −2 + 1 = −€1 (mock MC 15: answer −2.00)."},
  how:["Long call: max(0, S − K). Long put: max(0, K − S).","Short: the negative of the same payoff.","P&L long = payoff − premium; P&L short = −payoff + premium.","Drawing: payoff on the y-axis, stock price at expiry on the x-axis, kink at the strike."],
  gen:function(m){ var t = m.p(["long call","short call","long put","short put"]), K = m.i(20,60), pr = m.p([1,2,3,5]), S = K + m.i(-10,10), call = /call/.test(t), lg = /long/.test(t);
    var pay = (call?Math.max(0,S-K):Math.max(0,K-S))*(lg?1:-1), pl = pay + (lg?-pr:pr);
    return {story:'You hold a <b>'+t+'</b> with strike '+eur(K,2)+'; the option premium was '+eur(pr,2)+'. At expiry the stock trades at '+eur(S,2)+'.', table:"",
      parts:[P("Payoff at expiry (€)", pay, 0.005, "€"), P("Profit or loss (€)", pl, 0.005, "€")],
      sol:'<p>'+(lg?'':'−')+'max(0, '+(call?f(S)+' − '+f(K):f(K)+' − '+f(S))+') = <b>'+f(pay)+'</b> · P&amp;L = '+f(pay)+(lg?' − ':' + ')+f(pr)+' = <b>'+f(pl)+'</b>.</p>'}; }});

T.capm.mock="Mock MC 6"; T.wacc.mock="Mock MC 10"; T.kd.mock="Mock MC 8"; T.rights.mock="Mock MC 12"; T.tax.mock="Mock Part 2 Q5, MC 11"; T.pfsd.mock="Mock MC 3, Part 2 Q3"; T.bond.mock="Mock MC 14 (callable bond)";
/* ---------------- course examples (official solutions from the session decks) ---------------- */
var OFF = '<span class="pill solid">course solution</span>', MINE = '<span class="pill prog">no official key · my worked answer</span>';
var COURSE = {
 npv:{src:"Session 1 · ALPHA Ltd (slides 14–15)", q:"Both projects cost €100,000, cost of capital 10%. A: 30,000, 40,000, 30,000, 20,000, 20,000. B: 26,000 a year for 5 years. NPVs? Which one?", sol:OFF+"<p>NPV A = <b>€8,946</b>, NPV B = <b>−€1,442</b> → choose <b>A</b>.</p>"},
 npvtax:{src:"Session 1 · NPV and taxes", q:"Investment €1,500,000, straight-line depreciation over 4 years (€375,000). Cash flows before tax 450,000, 500,000, 540,000, 570,000. T = 40%, after-tax rate 6%.", sol:OFF+"<p>CF after tax 420,000 · 450,000 · 474,000 · 492,000 → NPV <b>€84,411</b> (unrounded €84,414).</p>"},
 ret:{src:"Session 2 · Siemens", q:"100 Siemens shares bought at €60, dividend €3.00, sold at €70. Realized return?", sol:OFF+"<p>(3 + 70 − 60) ÷ 60 = <b>21.7%</b> = dividend yield 5.0% + capital gain 16.7%.</p>"},
 sd:{src:"Session 2", q:"Returns −4%, +28%, +12%, +4%. Average, variance, SD?", sol:OFF+"<p>Average <b>10%</b> · Var = <b>0.01867</b> · SD = <b>13.66%</b>.</p>"},
 pfer:{src:"Session 3", q:"€85,000: 25% in a stock expecting 18%, €38,000 in one expecting 25%, the rest in one expecting 22%. E(R_P)?", sol:OFF+"<p>Weights 25%, 44.71%, 30.29% → <b>22.34%</b>.</p>"},
 pfsd:{src:"Session 3 · two stocks", q:"Stock A: average 7%, SD 7.38%. Stock B: 2.4%, SD 3.16%. ρ = 0.46. Portfolio 70% A / 30% B?", sol:OFF+"<p>E(R) = <b>5.62%</b> · Var = 0.0032 → SD = <b>5.66%</b>.</p>"},
 mvp:{src:"Session 3 · minimum variance portfolio", q:"A: E(R) 10%, σ 15%. B: 15%, σ 25%. ρ = −0.3. MVP?", sol:OFF+"<p>w<sub>A</sub> = 0.686 ≈ <b>69%</b>, w<sub>B</sub> 31% · E(R) = <b>11.55%</b> · σ = <b>10.91%</b>.</p>"},
 capm:{src:"Sessions 4–5 · ESCP SE capital budgeting", q:"Cash flows €2.0m, €2.5m, €3.0m; investment €6m; r_f 3%, r_M 9%, β 1.25. Cost of equity and NPV?", sol:OFF+"<p>r<sub>E</sub> = <b>10.5%</b> · NPV = <b>€80,901</b>.</p>"},
 kd:{src:"Sessions 4–5 · ESCP SE bond (BB)", q:"YTM 5%, default rate 2.2%, loss rate 60%, r_f 2.5%, MRP 6%, debt β 0.21.", sol:OFF+"<p>5% − 2.2% × 0.6 = <b>3.68%</b> · 2.5% + 0.21 × 6% = <b>3.76%</b>. Both well below the promised yield.</p>"},
 ru:{src:"Sessions 4–5 · ABC Ltd and comparable CAR SE", q:"CAR: equity €600m, β 1.05, debt €500m (AA, 3.2%), r_f 3%, MRP 5%. r_E, r_U, β_U, r_U via β?", sol:OFF+"<p>r<sub>E</sub> <b>8.25%</b> · r<sub>U</sub> <b>5.95%</b> · β<sub>U</sub> <b>0.57</b> · r<sub>U</sub> via β <b>5.85%</b>.</p>"},
 wacc:{src:"Session 5 exercise · ESCP SE tourism", q:"r_f 3%, r_M 9%, β 1.25, BBB: p 0.5%, L 60%, YTM 4%, β_D 0.11. Equity market €600m (book €350m), debt €900m, T 30%.", sol:OFF+"<p>r<sub>E</sub> <b>10.5%</b> · r<sub>D</sub> 3.70% / 3.66% · r<sub>U</sub> <b>6.42%</b> (or 6.40% via β<sub>U</sub> 0.566) · WACC market <b>5.75%</b> · WACC book <b>4.80%</b>.</p>"},
 home:{src:"Session 7 exercise (a)", q:"U: equity €800,000. L: equity €500,000, debt €300,000 at 5%. EBIT €80,000. Investor puts in €10,000.", sol:OFF+"<p>2% of L = €10,000 → profit 2% × 65,000 = <b>€1,300</b>. Or 2% of U = <b>€16,000</b> with a <b>€6,000</b> loan: 1,600 − 300 = <b>€1,300</b>. Same profit → same value.</p>"},
 tax:{src:"Session 7 exercise (c)", q:"L has €300,000 debt at 5%, T = 35%. Tax shield and entity values?", sol:OFF+"<p>0.35 × 15,000 = <b>€5,250</b> a year → ÷ 0.05 = <b>€105,000</b> → V<sub>L</sub> = <b>€905,000</b>, V<sub>U</sub> €800,000.</p>"},
 mm2:{src:"Sessions 6–7 · MM table", q:"r_U 15%, r_D 5%. Cost of equity at 50% debt?", sol:OFF+"<p>15% + 1 × (15% − 5%) = <b>25%</b>; WACC stays <b>15%</b>.</p>"},
 beta:{src:"Sessions 6–7 · Delta Ltd industry betas", q:"Peers: A 1.10 (D/E 0.23), B 1.20 (0.45), C 1.30 (0.20), D 0.90 (0.10). Delta D/E 0.40, r_f 2.5%, r_M 8.5%.", sol:MINE+"<p>Asset betas 0.894, 0.828, 1.083, 0.818 → average <b>0.906</b> · Delta β<sub>E</sub> = 0.906 × 1.4 = <b>1.268</b> · r<sub>E</sub> = 2.5% + 1.268 × 6% = <b>10.11%</b>.</p>"},
 split:{src:"Session 8 · ESCP SE stock split", q:"Market value €9,600m, 80m shares, 3-for-2 split, you hold 100 shares.", sol:OFF+"<p>€120 → <b>€80</b> · 100 → <b>150</b> shares · value <b>€12,000</b> before and after.</p>"},
 buyback:{src:"Session 8 · share buyback", q:"Net income €100m, equity €1,500m → €1,350m after the buyback, 100m → 90m shares, P/E 15.", sol:OFF+"<p>ROE 6.67% → <b>7.40%</b> · EPS €1.00 → <b>€1.11</b> · price €15 → <b>€16.65</b> (constant P/E).</p>"},
 excash:{src:"Session 8 · PINK SE agency cost of excess cash", q:"FCF €150m, r 7%, cash €300m, 250m shares; project raises FCF by 10%.", sol:OFF+"<p>Hold <b>€9.77</b> · invest <b>€9.43</b> (project returns 5% &lt; 7%) · buyback of 30.71m shares → <b>€9.77</b>.</p>"},
 vc:{src:"Sessions 9–10 · venture capital", q:"You: 750,000 shares, angel 250,000. Post-money €10m, VC invests €6m.", sol:OFF+"<p>VC <b>60%</b> · pre-money €4m ÷ 1m = <b>€4</b> · VC gets 1.5m shares → you own 30% = <b>€3m</b>.</p>"},
 ipo:{src:"Sessions 9–10 · ESCP plc IPO", q:"Revenue €325m, net income €15m, 20m shares, P/E 21.2, price-to-revenue 0.9.", sol:OFF+"<p>EPS €0.75 × 21.2 = <b>€15.90</b> · €16.25 × 0.9 = <b>€14.63</b> → range e.g. €13–17 for the road show.</p>"},
 rights:{src:"Sessions 9–10 · ABC SE rights offer", q:"40m shares at €13; 10m new at €10. Price after, value of a right? A holder of 1,000 shares with €2,500 cash?", sol:OFF+"<p>(520 + 100) ÷ 50 = <b>€12.40</b> · (13 − 10) ÷ (4 + 1) = <b>€0.60</b> · wealth <b>€15,500</b> whether she participates or sells her rights.</p>"},
 bond:{src:"Sessions 9–10 · bond valuation", q:"Face €5,000, coupon €250 (5%), 5 years, yield 4%.", sol:OFF+"<p>€250 × 4.4518 + €5,000 × 0.8219 = <b>€5,222.45</b> → quotation <b>104.45%</b>.</p>"},
 fwd:{src:"Session 11 · Siemens hedges $250m", q:"Spot $1.12/€, forward $1.15/€; scenarios $1.25 and $1.05.", sol:OFF+"<p>Spot €223.21m · forward <b>€217.39m</b> · euro strong <b>€200.00m</b> · euro weak <b>€238.10m</b>.</p>"},
 retsplit:{src:"2025 mock, MC 1 · Atari", q:"100 shares bought at €20.25; 1:2 reverse split; price now €42.00; dividends €10.23 in total.", sol:OFF+"<p>(50 × 42 + 10.23 − 2,025) ÷ 2,025 = <b>4.21%</b> (answer G).</p>"},
 cagr:{src:"2025 mock, Part 2 Q1 · Ipsos", q:"€48.85 (2022) · €46.40 + 1.35 · €45.44 + 1.65 · €36.44 + 1.85 (2025). Return and dividend yield 2024–25; average over three years?", sol:OFF+"<p>Return <b>−15.74%</b>, dividend yield <b>4.07%</b> · CAGR <b>−5.80%</b>; use the arithmetic average (−5.50%) as the expected-return estimate, not the CAGR.</p>"},
 sharpe:{src:"2025 mock, MC 4–6", q:"UCL 10% / σ 10%, PL 14% / σ 12%, r_f 2%. Market 10% / σ 25%. A stock expecting 12%.", sol:OFF+"<p>Sharpe UCL <b>0.80</b>, PL <b>1.00</b> → UCL's trade-off is poorer · SML slope <b>0.08</b> · β = 10/8 = <b>1.25</b>.</p>"},
 mkteff:{src:"2025 mock, Part 2 Q3", q:"Innovative 20% / σ 40%, non-innovative 5% / σ 5%, equal sizes, ρ −0.1, r_f 2%.", sol:OFF+"<p>E(R<sub>M</sub>) <b>12.50%</b>, σ<sub>M</sub> <b>19.91%</b>. Sharpe 0.45 / 0.60 / market 0.53 → market not efficient, <b>CAPM does not hold</b>.</p>"},
 target:{src:"2025 mock, Part 2 Q2 · Lorna and Shore", q:"€10,000; Lorna 15% / σ 10%, Shore 20% / σ 25%, ρ = −1. Weights for 18%? Lowest volatility?", sol:OFF+"<p>Lorna <b>40%</b>, Shore 60% · zero-volatility: Lorna <b>71.43%</b> (€7,143), Shore 28.57% (€2,857), σ = 0.</p>"},
 lev:{src:"2025 mock, Part 2 Q4 · Smooth Operator", q:"Equity €100bn, debt €50bn (risk-free), r_E 8%, r_f 2%, r_M 6%.", sol:OFF+"<p>β<sub>E</sub> <b>1.5</b>, β<sub>U</sub> <b>1.0</b>; with risky debt the equity beta would be lower (risk shifts to debtholders).</p>"},
 margin:{src:"Session 12 · excursus", q:"Stock return 15%; 50% own capital, 50% borrowed at 2%.", sol:OFF+"<p>2 × 15% − 1 × 2% = <b>28%</b> = 15% + 1 × (15% − 2%).</p>"},
 bookb:{src:"2025 mock, Part 2 Q6 · Ghost Writer", q:"€60.00 100k · €59.60 200k · €59.50 200k · €59.20 500k · €59.10 500k · €59.00 250k · €58.50 250k. 1 million shares.", sol:OFF+"<p>Cumulative demand reaches 1,000,000 at <b>€59.20</b>. Priced below the €65 value (underpricing) → positive first-day return expected.</p>"},
 optpay:{src:"2025 mock, MC 15 and Part 2 Q7", q:"Short call sold for €1, K €25, S €27. Short put, K €45, premium €12: draw the payoff.", sol:OFF+"<p>Short call payoff <b>−€2.00</b> (P&amp;L −€1) · short put payoff −max(0, 45 − S): −45 at S = 0 up to 0 at S = 45, then flat.</p>"},
 put:{src:"Session 11 · AXA long put hedge", q:"Share €30, put strike €30 for €2. P&L table for share prices €26–34?", sol:OFF+"<p>Balance −2 for every price ≤ 30; then −1 (31), 0 (32), +1 (33), +2 (34). The put caps the loss at the premium.</p>"}
};

/* ---------------- concept true/false (from the session slides) ---------------- */
var TF = [
 ["A project with a positive NPV earns a return above the opportunity cost of capital.",1,"NPV > 0 ⇔ return > cost of capital (value creation).",1],
 ["NPV depends on the accounting method the firm uses.",0,"NPV uses only forecasted cash flows and the cost of capital, not accounting rules.",1],
 ["For mutually exclusive projects, choose the one with the highest NPV.",1,"Session 1 decision rule.",1],
 ["The historical variance of returns divides by n.",0,"By n − 1 (sample estimate).",2],
 ["A portfolio's expected return is the weighted average of the stocks' expected returns.",1,"Yes; its volatility is not (unless ρ = 1).",3],
 ["With a correlation below 1, a portfolio's volatility is below the weighted average of the volatilities.",1,"That is the diversification effect.",3],
 ["Diversification eliminates systematic (market) risk.",0,"It eliminates firm-specific risk; market risk remains and is what beta measures.",3],
 ["In the CAPM, the required return depends on total volatility.",0,"It depends on beta (systematic risk) only.",4],
 ["A stock with beta 1.5 tends to move 1.5% when the market moves 1%.",1,"Beta = sensitivity to market returns.",4],
 ["A bond's expected return is usually below its yield to maturity.",1,"YTM is the promised return; expected return subtracts expected default losses.",5],
 ["The WACC should be computed with book values of equity and debt.",0,"Market values (the course exercise shows book values understate the WACC).",5],
 ["In the WACC, the cost of debt is multiplied by (1 − T).",1,"Interest is tax-deductible.",5],
 ["MM proposition 1: in perfect markets, firm value does not depend on capital structure.",1,"Value comes from the assets' cash flows (left side of the balance sheet).",6],
 ["MM proposition 2: leverage increases the cost of equity.",1,"r_E = r_U + D/E × (r_U − r_D).",6],
 ["In perfect markets, adding cheap debt lowers the WACC.",0,"The cost of equity rises exactly enough to keep the WACC equal to r_U.",6],
 ["Homemade leverage means investors can copy a firm's leverage by borrowing themselves.",1,"So the firm's leverage can't create value in perfect markets.",6],
 ["To use industry betas, you average the peers' levered equity betas.",0,"Unlever first, average the asset betas, then relever.",6],
 ["The interest tax shield of permanent debt is worth T × D.",1,"Annual T × r_D × D, discounted at r_D.",7],
 ["Losing customers and suppliers are direct costs of financial distress.",0,"They are indirect; lawyers and court costs are direct.",7],
 ["Fire sales of assets are an indirect cost of financial distress.",1,"Session 6–7 slide.",7],
 ["Hidden information is uncertainty about the other party's behaviour during the contract.",0,"That's hidden action. Hidden information concerns quality before the contract (Akerlof's lemons).",7],
 ["Under MM, a stock split changes shareholder value.",0,"More shares at a lower price; value unchanged.",8],
 ["Investing excess cash in a project returning less than the cost of capital lowers the share price.",1,"Negative NPV: agency cost of excess cash.",8],
 ["A share buyback at a fair price leaves the share price unchanged in perfect markets.",1,"PINK SE example: €9.77 before and after.",8],
 ["The post-money valuation equals the pre-money valuation plus the new investment.",1,"Pre-money = post-money − investment.",9],
 ["A greenshoe lets the firm issue more shares (e.g. 10–15%) at the IPO price.",1,"Over-allotment option.",9],
 ["A lockup period stops outside investors from buying shares after an IPO.",0,"It stops insiders from SELLING, usually for 90–180 days.",9],
 ["In a rights offer, a shareholder who sells her rights is worse off than one who subscribes.",0,"Both end with the same wealth (ABC SE: €15,500).",9],
 ["A bond whose coupon rate is above the market yield trades above 100%.",1,"It pays more than required, so it sells at a premium.",9],
 ["A forward contract removes both the downside and the upside of currency moves.",1,"The rate is locked in.",11],
 ["A long put gives the holder the obligation to sell at the strike price.",0,"A right, not an obligation. The writer has the obligation.",11],
 ["Stock plus a long put at the money limits the maximum loss to the premium.",1,"AXA example: balance never below −€2.",11],
 ["To compare how different investments performed over past years, use the CAGR rather than the arithmetic average.",1,"Mock MC 2: CAGR = actual compound performance over time.",2],
 ["The CAGR is the best estimate of a stock's expected return next year.",0,"Use the arithmetic average (mock Part 2 Q1b).",2],
 ["The slope of the Security Market Line is the market's Sharpe ratio.",0,"The SML slope is the market risk premium; the market Sharpe ratio is the slope of the capital market line.",3],
 ["A fund with a Sharpe ratio below one is worse than the risk-free asset.",0,"Any positive Sharpe ratio beats the risk-free asset; compare Sharpe ratios between funds instead.",3],
 ["The CAPM holds only if the market portfolio has the highest Sharpe ratio of all portfolios.",1,"The market must be efficient (mock Part 2 Q3).",4],
 ["The CAPM implies investors should trade rarely because the market portfolio changes rarely.",1,"Mock MC 7.",4],
 ["A firm's yield to maturity is the best estimate of its cost of debt.",0,"The yield is the promised return; subtract expected default losses (mock MC 8).",5],
 ["Fixed costs make a project less risky than variable costs would.",0,"Fixed costs add operating leverage and raise risk; discount costs and revenues separately (mock MC 9).",5],
 ["With corporate taxes, debt raises firm value by the PV of all interest payments.",0,"By the PV of the interest TAX SHIELDS (mock MC 11).",7],
 ["Trade-off theory: the optimal debt level is where the marginal benefit of debt equals its marginal cost.",1,"Mock MC 11, answer B.",7],
 ["Personal taxes on dividends and interest can reduce the tax advantage of corporate debt.",1,"So statement C in mock MC 11 is false.",7],
 ["Risky debt (β_D > 0) makes the equity beta lower than with risk-free debt, for the same assets and leverage.",1,"Debtholders carry part of the risk (mock Part 2 Q4b).",6],
 ["Announcing a dividend increase usually lowers the share price.",0,"It signals confidence and tends to raise the price at the announcement (mock MC 13). The price drops by the dividend on the ex-date.",8],
 ["IPOs are usually priced below the shares' estimated value, so first-day returns tend to be positive.",1,"Underpricing (mock Part 2 Q6b).",9],
 ["The book-building issue price is the highest price at which cumulative demand covers the shares offered.",1,"Ghost Writer: €59.20 for 1 million shares.",9],
 ["A callable bond has a lower yield to maturity than an identical non-callable bond.",0,"The issuer's option makes it cheaper, so its yield is HIGHER (mock MC 14).",9],
 ["The payoff of a short call is −max(0, S − K).",1,"Payoff excludes the premium; the P&L adds it.",11],
 ["The payoff of a long put includes the premium paid.",0,"The payoff is max(0, K − S); profit/loss subtracts the premium.",11]
];

ORDER.forEach(function(id){});
/* ---------------- 2025 mock exam (official key from the answer sheet; explanations mine) ---------------- */
var MC = [
 {q:"One year ago, you bought 100 shares of Atari SA for €20.25 per share. Today Atari's stock is priced at €42.00, but the company did a \"1:2 reverse stock split\" during the year (1 new share for 2 old shares). You also received a total of €10.23 of dividends (on all your shares). Your total return, in percent rounded to two decimals, is closest to:", o:["None of the proposed alternatives","0%","−3.08%","3.70%","−4.21%","3.14%","4.21%","−3.20%"], a:6, why:"After the reverse split you hold 50 shares: (50 × 42 + 10.23 − 100 × 20.25) ÷ 2,025 = 4.21%.", t:"retsplit"},
 {q:"When should the compound annual growth rate of return (CAGR) be used instead of the arithmetic average of returns?", o:["When comparing the intertemporal performance of different investments","When determining the short-term performance of an investment","When estimating an investment's expected return over a future horizon","When estimating the required return of an investment","When computing the risk-free rate of return"], a:0, why:"CAGR describes what an investment actually earned per year over a past period, so it's the right tool to compare past performance. Expected and required returns use the arithmetic average.", t:"cagr"},
 {q:"Which of the following statements is CORRECT?", o:["The diversification effect exists when the expected return of a portfolio is lower than the weighted average expected return of its stocks","The risk premium of an investment is its excess volatility relative to the market portfolio","In finance, the variance of a return is also called its volatility","All statements are false","When two stocks are perfectly positively correlated, the portfolio volatility equals the weighted average volatility of the two stocks"], a:4, why:"With ρ = 1 nothing cancels out. Diversification concerns volatility (not expected return), the risk premium is an excess RETURN, and volatility is the standard deviation, not the variance.", t:"pfsd"},
 {q:"The UCL Fund has an expected return of 10% and a volatility of 10%. The PL Fund has 14% and 12%. The risk-free rate is 2%. Which statement about the Sharpe ratio of the UCL Fund is CORRECT?", o:["Since it is positive, UCL underperforms the risk-free asset","Since it is above one, UCL outperforms PL","Since it is below one, UCL underperforms the risk-free asset","Since it is above one, UCL offers an acceptable trade-off relative to PL","Since it is below one, UCL offers a poor risk-return trade-off relative to PL"], a:4, why:"UCL: (10 − 2) ÷ 10 = 0.80. PL: (14 − 2) ÷ 12 = 1.00. UCL is below one and below PL, so its trade-off is poorer than PL's.", t:"sharpe"},
 {q:"The market portfolio has an expected return of 10% and a volatility of 25%. The risk-free rate is 2%. What is the slope of the Security Market Line (SML)?", o:["0.08","0.06","0.3","0.24","None of the alternatives","0.42","4"], a:0, why:"The SML plots expected return against beta, so its slope is the market risk premium: 10% − 2% = 0.08. (0.32, the market Sharpe ratio, would be the slope of the capital market line.)", t:"sharpe"},
 {q:"The risk-free rate is 2% and the expected market return is 10%. Under the CAPM, the expected return on LandMarks PLC is 12%. What is its beta?", o:["1.75","1.50","1.25","1.20","None of the alternatives","2.00","1.00"], a:2, why:"2% + β × 8% = 12% → β = 10 ÷ 8 = 1.25.", t:"capm"},
 {q:"Why does the CAPM imply that investors should trade very rarely?", o:["Because stock prices change very rarely","Because the market portfolio changes very rarely","Because investors minimise transaction costs, even though they should trade every period","The CAPM is about pricing; it implies nothing about trading","Because trades take too long to execute"], a:1, why:"Under the CAPM everyone holds the market portfolio (plus the risk-free asset), and the market portfolio's composition changes little, so there is little reason to trade.", t:null},
 {q:"Which statement about estimating a firm's WACC is FALSE?", o:["The best estimate for the cost of debt is the firm's weighted-average yield to maturity across all its debt","Equity and debt should be measured at market value","The WACC is the weighted average after-tax return required by the capital providers on the firm's assets","The cost of equity can be estimated from historical price data, with some error"], a:0, why:"The yield to maturity is the PROMISED return; with default risk the expected return (the cost of debt) is lower: r_D = yield − p × L.", t:"kd"},
 {q:"A project's estimated costs are completely fixed, while its revenues are not. This implies that:", o:["Revenues and costs should be discounted separately, as they have different risk","The project's risk is lower than with variable costs","The beta of the costs equals the beta of the project","The cash flows should be discounted at the risk-free rate"], a:0, why:"Fixed costs are almost riskless, revenues are risky, so each needs its own discount rate. Fixed costs actually RAISE the project's risk (operating leverage), so B is wrong.", t:null},
 {q:"TesseracT SA: market capitalisation €50m, debt €30m, cost of equity 10%, pre-tax cost of debt 5%, tax rate 30%. Its WACC is closest to:", o:["7.00%","8.12%","7.56%","7.84%","None of the alternatives","7.28%"], a:2, why:"50/80 × 10% + 30/80 × 5% × 0.7 = 6.25% + 1.31% = 7.56%.", t:"wacc"},
 {q:"Which of the following statements is CORRECT?", o:["With corporate taxes as the only friction, more debt raises firm value by the PV of all interest payments","If an optimal capital structure exists, it is where the marginal cost of debt equals its marginal benefit","Personal taxes of shareholders and debtholders don't affect the tax advantage of debt","In perfect capital markets, financing choices can raise a project's NPV","With bankruptcy costs, more leverage hedges existing debtholders against default"], a:1, why:"Trade-off theory: add debt until the marginal benefit (tax shield) equals the marginal cost (distress, agency). A is wrong: value rises by the PV of the interest TAX SHIELDS, not of the interest.", t:"tax"},
 {q:"AKEI SE trades at 100 kr, with 100 million shares. It plans to issue 10 million new shares at 92 kr. The theoretical value of the right that prevents dilution of existing shareholders is closest to:", o:["1.02","0.73","0.08","No right is needed to avoid dilution","8.00"], a:1, why:"(100 − 92) ÷ (100/10 + 1) = 8 ÷ 11 = 0.73 kr.", t:"rights"},
 {q:"FF01 SA raises its dividend to €5.89 per share from €5. Which statement is CORRECT?", o:["The share price will not be affected","The share price will most likely rise when the dividend is paid out","The share price will most likely rise at the announcement","The market will react negatively to the announcement, as a dividend lowers the share price","All statements are false"], a:2, why:"Dividend signalling: a higher dividend signals management's confidence about future cash flows, so the price rises at the announcement. On payment the price falls by the dividend (ex-dividend).", t:null},
 {q:"How and why does the yield to maturity of a callable bond differ from that of an otherwise identical bond without the issuer's early redemption option?", o:["The option is valuable, so the callable bond's price is lower and its YTM lower","The option to redeem AFTER maturity is valuable, so price lower and YTM higher","The option is valuable, so the price is higher and the YTM lower","The option is valuable, so the callable bond's price is lower and its YTM higher"], a:3, why:"The call option belongs to the issuer, so investors pay less for the bond; a lower price means a higher yield.", t:"bond"},
 {q:"An investor holds a short call, sold for €1, which has just reached maturity. Strike €25, spot €27. The investor's payoff is closest to:", o:["2.00","−1.00","0.00","None of the alternatives","1.00","−2.00"], a:5, why:"Payoff = −max(0, 27 − 25) = −€2. (The P&L would be −2 + 1 = −€1: the exam asks for the payoff.)", t:"optpay"}
];
var P2 = [
 {h:"1. Ipsos SA: realized returns (1.5 points)", intro:'Annual dividends, reinvested. 30/09/2022: €48.85 · 30/09/2023: €46.40, dividend €1.35 · 30/09/2024: €45.44, dividend €1.65 · 30/09/2025: €36.44, dividend €1.85.', t:"cagr",
  sub:[["(a) Total realized return and dividend yield from 30 Sep 2024 to 30 Sep 2025? (0.75)", "R = (36.44 + 1.85) ÷ 45.44 − 1 = <b>−15.74%</b> · dividend yield 1.85 ÷ 45.44 = <b>4.07%</b>."],
   ["(b) Average realized return over the three years (dividends reinvested). Is it a good estimate of the expected return for someone investing on 1 Oct 2025? (0.75)", "Yearly returns −2.25%, +1.49%, −15.74%. CAGR = [(0.9775)(1.0149)(0.8426)]<sup>1/3</sup> − 1 = <b>−5.80%</b>. The CAGR is not a good estimate of the expected return; use the arithmetic average. <span class=\"note\">(The official sheet prints \"5.5%\"; the arithmetic average of the three returns is −5.50%. Either way, three years of data make it a very noisy estimate.)</span>"]]},
 {h:"2. Lorna and Shore: ρ = −1 (1.5 points)", intro:'€10,000 to invest. Lorna SE: E(R) 15%, σ 10%. Shore SE: E(R) 20%, σ 25%. Correlation −1.', t:"target",
  sub:[["(a) Weights of a portfolio with an expected return of 18%? (0.75)", "x<sub>Lorna</sub> = (18 − 20) ÷ (15 − 20) = <b>40%</b>, x<sub>Shore</sub> = <b>60%</b>."],
   ["(b) Lowest achievable volatility, and how much in each stock? (0.75)", "With ρ = −1 a zero-volatility portfolio exists: x<sub>Lorna</sub> = 25 ÷ (10 + 25) = <b>71.43%</b>, Shore 28.57% → <b>€7,143</b> in Lorna and <b>€2,857</b> in Shore. Volatility <b>0</b>."]]},
 {h:"3. Innovative vs non-innovative stocks (1.5 points)", intro:'Two equally sized portfolios, correlation −0.1. Innovative: E(R) 20%, σ 40%. Non-innovative: 5%, σ 5%. Risk-free rate 2%.', t:"mkteff",
  sub:[["(a) Expected return and volatility of the market (equal-weighted)? (0.75)", "E(R<sub>M</sub>) = <b>12.50%</b> · σ<sub>M</sub> = √(0.25 × 0.16 + 0.25 × 0.0025 − 2 × 0.25 × 0.1 × 0.4 × 0.05) = √0.039625 = <b>19.91%</b>."],
   ["(b) Does the CAPM hold? (Is the market portfolio efficient?) (0.75)", "Sharpe ratios: innovative 0.45, non-innovative <b>0.60</b>, market 0.53. The market is efficient only if it has the highest Sharpe ratio, so it is <b>not efficient and the CAPM does not hold</b>."]]},
 {h:"4. Smooth Operator and Rocky Biz (1.5 points)", intro:'Smooth Operator SA: market cap €100bn, debt €50bn, no excess cash, expected equity return 8%. Risk-free 2%, market 6%. Perfect capital markets.', t:"lev",
  sub:[["(a) With risk-free debt, the asset (unlevered) beta? Why does it differ from the equity beta? (0.75)", "β<sub>E</sub> = (8 − 2) ÷ (6 − 2) = <b>1.5</b> · β<sub>U</sub> = 100/150 × 1.5 = <b>1.0</b>. The asset beta removes the financial risk of leverage and reflects only the assets' risk, so it is lower than the equity beta of a levered firm."],
   ["(b) Rocky Biz: same assets, value and leverage, but its debt is risky. How does its equity beta compare? (0.75, no calculation)", "Same assets → same asset beta. Risky debt means debtholders carry part of the risk, so Rocky Biz's <b>equity beta is lower</b>: a risk transfer from shareholders to debtholders (β<sub>E</sub> = β<sub>U</sub> + (β<sub>U</sub> − β<sub>D</sub>) D/E; e.g. with β<sub>D</sub> = 0.2: 1.4 instead of 1.5)."]]},
 {h:"5. Club Med leveraged recap (1.5 points)", intro:'Issue €2bn of perpetual bonds at 5% and buy back €2bn of equity. Tax rate 25% for the foreseeable future. Financial distress costs negligible.', t:"tax",
  sub:[["(a) Impact of the new bonds on firm value (tax shield as risky as the bonds)? (0.75)", "Interest €100m a year → tax shield €25m a year → PV = 25 ÷ 0.05 = <b>€500m</b> (= τ × D = 0.25 × €2bn)."],
   ["(b) Pre-tax profit was €0.5bn. Could more debt still be advantageous for taxes? (0.75)", "Interest is €0.1bn a year, below the €0.5bn pre-tax profit, so the firm still has taxable income to shield: <b>yes</b>, more debt could add tax shields and value. Also accepted: we can't say for sure without knowing whether interest deductibility is capped (e.g. at 30% of EBIT)."]]},
 {h:"6. Ghost Writer IPO (1.5 points)", intro:'Bids: €60.00 100,000 · €59.60 200,000 · €59.50 200,000 · €59.20 500,000 · €59.10 500,000 · €59.00 250,000 · €58.50 250,000.', t:"bookb",
  sub:[["(a) Issue price for 1 million shares? (0.75)", "Cumulative demand: 100,000 · 300,000 · 500,000 · <b>1,000,000 at €59.20</b> → issue price <b>€59.20</b>."],
   ["(b) The underwriter valued the shares at at least €65. Why the lower issue price, and what about the first-day return? (0.75)", "Signalling / asymmetric information: firms can only issue equity at a discount to outside investors (underpricing). On the first trading day investors buy as long as the price is below the true value, so the <b>first-day return is likely clearly positive</b>, roughly the size of the underpricing."]]},
 {h:"7. Short put on Renault (1 point)", intro:'You sold a put on Renault (stock at €35.15), strike €45, one year, premium €12. Draw the PAYOFF at expiration against the stock price. Label the axes.', t:"optpay",
  sub:[["Draw the payoff.", 'Payoff = −max(0, 45 − S): <b>−45 at S = 0</b>, rising one-for-one to <b>0 at S = 45</b>, then flat at 0. Axes: stock price at expiration (€) and payoff at expiration (€); mark the strike. A P&amp;L graph (shifted up by the €12 premium) earned only 0.5 points.'+shortPutSvg()]]}
];
function shortPutSvg(){ return '<svg viewBox="0 0 320 170" class="dpsvg" role="img" aria-label="Short put payoff: minus 45 at zero, rising to zero at the strike of 45, flat afterwards"><line x1="40" y1="20" x2="40" y2="150" stroke="currentColor"/><line x1="40" y1="30" x2="310" y2="30" stroke="currentColor"/><polyline points="40,140 140,30 300,30" fill="none" stroke="#c0392b" stroke-width="3"/><line x1="140" y1="22" x2="140" y2="150" stroke="#4a6fa5" stroke-dasharray="4 3"/><text x="142" y="160" font-size="10">K = 45</text><text x="4" y="143" font-size="10">−45</text><text x="20" y="34" font-size="10">0</text><text x="200" y="22" font-size="10">stock price at expiry →</text><text x="44" y="60" font-size="10">payoff (€)</text></svg>'; }
function mockView(){ var M = S.mock = S.mock || {a:{}, done:false, p2:{}};
  var h = '<a class="back" href="#cf/prep">← Finance prep</a><div class="stack"><div class="eyebrow">FF01 · 2025/26 mock exam · official answer key</div><h1>Mock exam</h1><p class="lead">Same format as Wednesday: Part 1 has 15 multiple-choice questions (⅔ mark each, 10 marks), Part 2 short calculations and explanations (10 marks). 2 hours, + 40 min for you. Keep the <a href="#cf/sheet">formula sheet</a> open, like in the exam.</p></div>';
  var right = MC.filter(function(q,i){ return M.a[i]===q.a; }).length;
  h += '<section class="card"><h2>Part 1 · multiple choice'+(M.done?' · '+right+' of 15 = '+f(right*2/3,2)+' of 10 marks':'')+'</h2>'+(M.done?'':'<p class="note">Pick one answer each, then hand in Part 1.</p>')+'</section>';
  h += MC.map(function(q,i){ var my = M.a[i];
    var s = '<section class="card'+(M.done?(my===q.a?' dpq ok':' dpq no'):'')+'"><p><b>Q'+(i+1)+'.</b> '+esc(q.q)+'</p><div class="opts">'+q.o.map(function(o,k){ return '<button type="button" class="opt'+(M.done&&k===q.a?' right':'')+'" data-cfm="'+i+'|'+k+'" aria-pressed="'+(my===k)+'"'+(M.done?' disabled':'')+'><b>'+"ABCDEFGH"[k]+'</b> · '+esc(o)+'</button>'; }).join("")+'</div>';
    if(M.done) s += '<p class="pl-calm"><b>'+(my===q.a?'Right. ':'Answer '+"ABCDEFGH"[q.a]+'. ')+'</b>'+esc(q.why)+'</p>'+(q.t&&T[q.t]?'<a class="btn ghost small" href="#cf/x/'+q.t+'">Practise: '+esc(T[q.t].title)+'</a>':'');
    return s+'</section>'; }).join("");
  h += M.done ? '<button class="btn ghost" data-cfmreset="1">Clear Part 1 and retake</button>' : '<button class="btn" data-cfmdone="1">Hand in Part 1 ('+Object.keys(M.a).length+' of 15 answered)</button>';
  h += '<section class="card"><h2>Part 2 · short answers and calculations</h2><p class="note">Write on paper with your main steps, numbers to four decimals and percentages to two, as the instructions ask. Then open the official solution and mark yourself.</p></section>';
  h += P2.map(function(q,i){ return '<section class="card"><h2>'+q.h+'</h2><p>'+q.intro+'</p>'+q.sub.map(function(s,j){ var k = i+"_"+j, st = M.p2[k];
    return '<div style="margin:10px 0"><p><b>'+s[0]+'</b></p>'+(st?'<div class="dpsol" style="padding:10px;border-radius:12px">'+s[1]+'</div><div class="two">'+[["full","Got it"],["part","Partly"],["miss","Missed"]].map(function(b){ return '<button class="btn small'+(st===b[0]?(b[0]==="full"?' good':b[0]==="miss"?' bad':''):' ghost')+'" data-cfp2="'+k+'|'+b[0]+'">'+b[1]+'</button>'; }).join("")+'</div>':'<button class="btn small" data-cfp2="'+k+'|open">Show the official solution</button>')+'</div>'; }).join("")+(T[q.t]?'<a class="btn ghost small" href="#cf/x/'+q.t+'">Practise this type with fresh numbers</a>':'')+'</section>'; }).join("");
  return h+'<p class="note">Source: FF01 Corporate Finance 2025/26 final exam, Group A, with solutions; Session 12 mock exam presentation. Explanations of the multiple-choice answers are mine; the answers are the official key.</p>';
}
function sheetView(){ return '<a class="back" href="#cf/prep">← Finance prep</a><div class="stack"><div class="eyebrow">Given in the exam paper</div><h1>Formula sheet</h1><p class="lead">This is what you get. Everything else (NPV, MM, tax shield T × D, rights value, payoff vs P&amp;L, book building) you need to know.</p></div>'+
 '<section class="card"><h2>1. Returns</h2>'+eq('r<sub>t1,t2</sub> = (P<sub>t2</sub> + Div<sub>t2</sub>) ÷ P<sub>t1</sub> − 1','One period, dividend paid at the end.')+eq('r<sub>t1,tn</sub> = (1 + r<sub>t1,t2</sub>)(1 + r<sub>t2,t3</sub>)…(1 + r<sub>tn−1,tn</sub>) − 1','Several periods, dividends reinvested.')+eq('Arithmetic average = (1/n) Σ r<sub>i</sub> &nbsp; · &nbsp; Geometric (CAGR) = [(1+r<sub>1</sub>)…(1+r<sub>n</sub>)]<sup>1/n</sup> − 1')+'</section>'+
 '<section class="card"><h2>2. Risk</h2>'+eq('σ = √[ 1/(n−1) Σ (r<sub>i</sub> − r̄)² ] &nbsp; · &nbsp; σ<sub>annual</sub> = σ<sub>monthly</sub> × √12')+eq('β<sub>j,M</sub> = ρ<sub>j,M</sub> σ<sub>j</sub> ÷ σ<sub>M</sub> = Cov(r<sub>j</sub>, r<sub>M</sub>) ÷ Var(r<sub>M</sub>)')+'</section>'+
 '<section class="card"><h2>3. Portfolio theory and CAPM</h2>'+eq('r<sub>p</sub> = w<sub>1</sub>r<sub>1</sub> + (1 − w<sub>1</sub>) r<sub>2</sub>')+eq('σ<sub>P</sub> = √(w<sub>1</sub>²σ<sub>1</sub>² + w<sub>2</sub>²σ<sub>2</sub>² + 2 w<sub>1</sub>w<sub>2</sub>σ<sub>1</sub>σ<sub>2</sub>ρ<sub>1,2</sub>)')+eq('Sharpe S<sub>j</sub> = (E(r<sub>j</sub>) − r<sub>f</sub>) ÷ σ<sub>j</sub> &nbsp; · &nbsp; CAPM E(r<sub>j</sub>) = r<sub>f</sub> + β<sub>j</sub> (E(r<sub>M</sub>) − r<sub>f</sub>)')+'</section>'+
 '<section class="card"><h2>4. Corporate finance</h2>'+eq('Gordon growth: P<sub>t1</sub> = Div<sub>t2</sub> ÷ (r − g)')+eq('r<sub>D</sub> = contractual yield − prob(default) × expected loss rate')+eq('r<sub>WACC</sub> = E/(E+D) r<sub>E</sub> + D/(E+D) r<sub>D</sub> (1 − τ)')+eq('τ = 0: β<sub>U</sub> = E/(E+D) β<sub>L</sub> + D/(E+D) β<sub>D</sub> &nbsp; · &nbsp; τ ≠ 0, β<sub>D</sub> = 0: β<sub>L</sub> = β<sub>U</sub> [1 + (1 − τ) D/E]')+'</section>'+
 '<section class="card"><h2>5. Risk management</h2>'+eq('π<sub>Call</sub> = max(0, S − K) &nbsp; · &nbsp; π<sub>Put</sub> = max(0, K − S)','Payoffs at maturity, for the buyer. Seller: the negative.')+'</section><p class="note">Source: FF01 formula sheet (attached to the exam paper).</p>'; }

/* ---------------- progress and views ---------------- */
function status(id){ var L = S.log[id]||[], days = {}; L.forEach(function(e){ if(e.ok && !e.help) days[e.d] = 1; }); var n = Object.keys(days).length;
  return n>=2 ? "ready" : n===1 ? (days[today()] ? "one-today" : "one") : L.length ? "tried" : "new"; }
var SLAB = {ready:"Exam-ready", "one-today":"1 of 2 · next one on another day", one:"1 of 2 · do it today", tried:"Started", "new":"Not started"};
function freshSeed(){ return Math.floor(Math.random()*1e9); }
function cur(id){ var c = S.cur[id]; if(!c){ c = S.cur[id] = {seed:freshSeed(), ans:{}, checked:false, help:false}; save(); } return c; }
var SESS = [["S1","Session 1 · NPV review"],["S2","Session 2 · returns and risk"],["S3","Session 3 · portfolios"],["S4–5","Sessions 4–5 · CAPM and cost of capital"],["S6–7","Sessions 6–7 · capital structure"],["S8","Session 8 · payout policy"],["S9–10","Sessions 9–10 · long-term financing"],["S11","Session 11 · options and hedging"]];
function ladder(){
  var ready = ORDER.filter(function(id){ return status(id)==="ready"; }).length;
  var h = '<section class="card dpfin"><div class="eyebrow">FF01 · Wed 16 Dec · 10:00, finish at 12:40</div><div class="big">'+ready+'<span style="font-size:22px"> of '+ORDER.length+'</span></div><p>calculation types exam-ready</p>'+
    '<div class="dplane">'+ORDER.map(function(id){ return '<i class="'+status(id)+'"></i>'; }).join("")+'</div>'+
    '<p class="note">Exam-ready = two correct answers <b>without help</b> on <b>different days</b>. Each try uses fresh numbers; the course\'s own example with its official solution sits on top of each type. The exam paper gives you a formula sheet, so the skill is choosing and applying the formula.</p></section>';
  h += '<section class="card"><h2>The exam: 20 marks in 2 hours</h2><p><b>Part 1:</b> 15 multiple-choice questions, ⅔ mark each (10 marks): mostly concepts plus quick calculations. <b>Part 2:</b> 6–7 short questions of 0.75 + 0.75 marks: a calculation and a one-paragraph explanation. Formula sheet given.</p><div class="two"><a class="btn" href="#cf/mock">Do the 2025 mock</a><a class="btn ghost" href="#cf/sheet">See the formula sheet</a></div></section>';
  var mk2 = ORDER.filter(function(id){ return T[id].mock; });
  h += '<section class="card"><h2>Start here: what the 2025 mock tested</h2>'+mk2.map(function(id){ var st = status(id); return '<a class="dprow" href="#cf/x/'+id+'"><i class="dot '+st+'"></i><span><b>'+esc(T[id].title)+'</b><br><span class="note">'+T[id].mock+' · '+SLAB[st]+'</span></span></a>'; }).join("")+'</section>';
  var nxt = mk2.concat(ORDER).filter(function(id){ var s = status(id); return s==="one" || s==="new" || s==="tried"; })[0];
  if(nxt) h += '<a class="btn" href="#cf/x/'+nxt+'">Next: '+esc(T[nxt].title)+'</a>';
  h += '<a class="btn ghost" href="#cf/tf">Concept drill: true or false ('+TF.length+' statements)</a>';
  h += '<h2 style="margin-top:18px">All types by session</h2>';
  h += SESS.map(function(s){ var ids = ORDER.filter(function(id){ return T[id].s===s[0]; }); return '<section class="card"><h2>'+s[1]+'</h2>'+ids.map(function(id){ var st = status(id);
    return '<a class="dprow" href="#cf/x/'+id+'"><i class="dot '+st+'"></i><span><b>'+esc(T[id].title)+'</b><br><span class="note">'+SLAB[st]+'</span></span></a>'; }).join("")+'</section>'; }).join("");
  return h;
}
function norm(v){ v = String(v||"").replace(/[€$%\sm]/g,"").replace(/[−–]/g,"-"); if(/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(v)) v = v.replace(/,/g,""); else v = v.replace(",","."); return v; }
function partOk(p, v){ if(p.ch) return +v===p.a; var x = parseFloat(norm(v)); return !isNaN(x) && Math.abs(x - p.a) <= (p.tol||0) + 1e-9; }
function shown(p){ var a = Math.abs(p.a); return f(p.a, a<1?4:a<100?2:a<10000?2:0); }
function exView(id){
  var t = T[id], c = cur(id), ex = t.gen(mk(rng(c.seed))), seen = S.seen[id];
  var h = '<a class="back" href="#cf/prep">← All calculation types</a><div class="stack"><div class="eyebrow">'+t.s+' · '+SLAB[status(id)]+'</div><h1>'+esc(t.title)+'</h1></div>';
  if(!seen){ var g = t.guess, gp = S.seen["g_"+id];
    h += '<section class="card"><div class="eyebrow">Your guess first</div><p class="lead">'+esc(g.q)+'</p><div class="opts">'+g.o.map(function(o,k){ return '<button type="button" class="opt" data-cpg="'+id+'|'+k+'" aria-pressed="'+(gp===k)+'">'+esc(o)+'</button>'; }).join("")+'</div>';
    if(gp!==undefined) h += '<p class="pl-calm"><b>'+(gp===g.a?'Right. ':'Not quite. ')+'</b>'+esc(g.why)+'</p>'+t.diag+'<h2>How it works</h2><ol class="dphow">'+t.how.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ol><button class="btn" data-cpseen="'+id+'">Try one with fresh numbers</button>';
    return h+'</section>'; }
  var ce = COURSE[id];
  if(ce){ var ms = S.seen["m_"+id];
    h += '<details class="card dpmock"'+(S.seen["mo_"+id]?'':' open')+'><summary><b>The course example</b> · '+ce.src+'</summary><p>'+ce.q+'</p><p class="note">Try it on paper first. Then compare.</p>'+(ms?'<div class="dpsol">'+ce.sol+'</div><button class="btn ghost small" data-cpmo="'+id+'">Done, collapse</button>':'<button class="btn small" data-cpms="'+id+'">Show the solution</button>')+'</details>'; }
  h += '<section class="card"><div class="eyebrow">Fresh numbers · counts towards exam-ready</div><p>'+ex.story+'</p>'+ex.table+'<p class="note">Type numbers only. Percentages as 10.5 (not 0.105); € amounts without the sign.</p></section>';
  ex.parts.forEach(function(p,k){ var v = c.ans[k], ok = c.checked && partOk(p, v);
    h += '<section class="card dpq'+(c.checked?(ok?' ok':' no'):'')+'"><p><b>'+(k+1)+'.</b> '+p.q+'</p>';
    if(p.ch) h += '<div class="opts">'+p.ch.map(function(o,j){ return '<button type="button" class="opt'+(c.checked&&j===p.a?' right':'')+'" data-cpc="'+id+'|'+k+'|'+j+'" aria-pressed="'+(String(v)===String(j))+'"'+(c.checked?' disabled':'')+'>'+esc(o)+'</button>'; }).join("")+'</div>';
    else h += '<div class="dpin"><input inputmode="decimal" autocomplete="off" data-cpi="'+id+'|'+k+'" value="'+esc(v||"")+'"'+(c.checked?' disabled':'')+' placeholder="your answer'+(p.unit?' ('+p.unit+')':'')+'">'+(c.checked?'<span>'+(ok?'✓':'✗ '+shown(p))+'</span>':'')+'</div>';
    h += '</section>'; });
  if(!c.checked) h += '<div class="two"><button class="btn ghost" data-cphelp="'+id+'">Show the method (counts as help)</button><button class="btn" data-cpcheck="'+id+'">Check my answers</button></div>'+(c.help?'<section class="card">'+t.diag+'<ol class="dphow">'+t.how.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ol></section>':'');
  else { var all = ex.parts.every(function(p,k){ return partOk(p, c.ans[k]); });
    h += '<section class="card dpsol"><div class="eyebrow">'+(all?(c.help?'All correct, with help: does not count towards exam-ready':'All correct without help ✓'):'Worked solution')+'</div>'+ex.sol+'</section>'+
      '<div class="two"><a class="btn ghost" href="#cf/prep">Back to the list</a><button class="btn" data-cpnew="'+id+'">New numbers</button></div>'; }
  return h;
}
function tfView(){
  var st = S.tf, order = st.order && st.order.length===TF.length ? st.order : (st.order = TF.map(function(x,k){return k;}).sort(function(){return Math.random()-0.5;}), st.i = 0, st.ok = 0, st.n = 0, save(), st.order);
  var i = st.i||0; if(i>=TF.length){ return '<a class="back" href="#cf/prep">← Finance prep</a><section class="card"><h2>Round done: '+st.ok+' of '+st.n+' right</h2><p class="lead">Statements you missed come back first next round.</p><button class="btn" data-cftreset="1">Start a new round</button></section>'; }
  var x = TF[order[i]], a = st.a;
  var h = '<a class="back" href="#cf/prep">← Finance prep</a><div class="eyebrow">Concept drill · '+(i+1)+' of '+TF.length+' · Session '+x[3]+' · '+st.ok+' right so far</div><section class="card"><p class="lead">'+esc(x[0])+'</p><div class="two"><button class="btn'+(a===1?(x[1]===1?' good':' bad'):'')+'" data-cft="1"'+(a!==undefined?' disabled':'')+'>True</button><button class="btn'+(a===0?(x[1]===0?' good':' bad'):'')+'" data-cft="0"'+(a!==undefined?' disabled':'')+'>False</button></div>';
  if(a!==undefined) h += '<p class="pl-calm"><b>'+(a===x[1]?'Right. ':'It is '+(x[1]?'TRUE':'FALSE')+'. ')+'</b>'+esc(x[2])+'</p><button class="btn" data-cftnext="1">Next statement</button>';
  return h+'</section>';
}
function view(r){
  if(r==="cf/prep") return '<div class="stack"><div class="eyebrow">Corporate Finance · FF01 · Pape</div><h1>Finance exam prep</h1><p class="lead">Every calculation the sessions and the 2025 mock exam practise. Guess first, then fresh numbers, instant check, worked solution.</p></div>'+ladder();
  var m = r.match(/^cf\/x\/([a-z0-9]+)$/); if(m && T[m[1]]) return exView(m[1]);
  if(r==="cf/tf") return tfView();
  if(r==="cf/mock") return mockView();
  if(r==="cf/sheet") return sheetView();
  return '<p>Not found.</p>';
}
var bound = false;
function after(r){
  if(bound) return; bound = true;
  var app = document.getElementById("app");
  function rerender(){ if(window.cfRender) window.cfRender(); }
  app.addEventListener("click", function(e){ var b = e.target.closest("[data-cpms],[data-cpmo],[data-cpg],[data-cpseen],[data-cpc],[data-cpcheck],[data-cphelp],[data-cpnew],[data-cft],[data-cftnext],[data-cftreset],[data-cfm],[data-cfmdone],[data-cfmreset],[data-cfp2]"); if(!b) return;
    var d = b.dataset, id;
    if(d.cpms){ S.seen["m_"+d.cpms] = 1; }
    else if(d.cpmo){ S.seen["mo_"+d.cpmo] = 1; }
    else if(d.cfm){ var mm = d.cfm.split("|"); S.mock = S.mock || {a:{}, done:false, p2:{}}; if(!S.mock.done) S.mock.a[mm[0]] = +mm[1]; }
    else if(d.cfmdone){ S.mock.done = true; window.scrollTo(0,0); }
    else if(d.cfmreset){ S.mock.a = {}; S.mock.done = false; window.scrollTo(0,0); }
    else if(d.cfp2){ var pp = d.cfp2.split("|"); S.mock = S.mock || {a:{}, done:false, p2:{}}; S.mock.p2[pp[0]] = pp[1]; }
    else if(d.cpg){ var q = d.cpg.split("|"); S.seen["g_"+q[0]] = +q[1]; }
    else if(d.cpseen){ S.seen[d.cpseen] = 1; }
    else if(d.cpc){ var q2 = d.cpc.split("|"); cur(q2[0]).ans[q2[1]] = +q2[2]; }
    else if(d.cphelp){ cur(d.cphelp).help = true; }
    else if(d.cpcheck){ id = d.cpcheck; var c = cur(id); [].slice.call(document.querySelectorAll('[data-cpi^="'+id+'|"]')).forEach(function(inp){ c.ans[inp.dataset.cpi.split("|")[1]] = inp.value; });
      var ex = T[id].gen(mk(rng(c.seed))), ok = ex.parts.every(function(p,k){ return partOk(p, c.ans[k]); }); c.checked = true;
      (S.log[id] = S.log[id]||[]).push({d:today(), ok:ok, help:!!c.help}); }
    else if(d.cpnew){ S.cur[d.cpnew] = {seed:freshSeed(), ans:{}, checked:false, help:false}; window.scrollTo(0,0); }
    else if(d.cft){ S.tf.a = +d.cft; S.tf.n = (S.tf.n||0)+1; var x = TF[S.tf.order[S.tf.i]]; if(+d.cft===x[1]) S.tf.ok = (S.tf.ok||0)+1; else (S.tf.miss = S.tf.miss||[]).push(S.tf.order[S.tf.i]); }
    else if(d.cftnext){ S.tf.i++; delete S.tf.a; }
    else if(d.cftreset){ var miss = (S.tf.miss||[]).filter(function(v,k,a){ return a.indexOf(v)===k; }); var rest = TF.map(function(x,k){return k;}).filter(function(k){ return miss.indexOf(k)<0; }).sort(function(){return Math.random()-0.5;}); S.tf = {order:miss.concat(rest), i:0, ok:0, n:0}; }
    save(); rerender(); });
  app.addEventListener("input", function(e){ var i = e.target.dataset && e.target.dataset.cpi; if(!i) return; var q = i.split("|"); cur(q[0]).ans[q[1]] = e.target.value; save(); });
}
window.CFP = {view:function(r){ sync(); return view(r); }, after:function(r){ sync(); return after(r); }, T:T, TF:TF, gen:function(id,seed){ return T[id].gen(mk(rng(seed))); }, COURSE:COURSE};
if(typeof render==='function' && /^#cf\//.test(location.hash||'')) setTimeout(render, 0);
})();
