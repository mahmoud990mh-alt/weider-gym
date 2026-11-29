var WDN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
var WDORDER=[6,0,1,2,3,4,5];
var GOALS={muscle:'تضخيم عضلات',fat:'تنشيف / حرق دهون',strength:'قوة',fit:'لياقة وثبات'};
var LVN={1:'مبتدئ',2:'متوسط',3:'متقدم'};
var SYS={full:'جسم كامل',ul:'علوي / سفلي',ppl:'دفع / سحب / رجل',pplul:'مختلط 5 أيام',bro:'عضلة لكل يوم',x55:'5×5 (قوة)',cardio:'كارديو وتخسيس'};
var SYSD={full:['كل تمرينة بتشتغل فيها على الجسم كله. ممتاز للمبتدئين.',2,4],ul:['يوم للجزء العلوي ويوم للسفلي بالتبادل.',3,5],ppl:['دفع (صدر وأكتاف وتراي) ثم سحب (ضهر وباي) ثم رجل.',3,6],pplul:['دفع وسحب ورجل ثم علوي وسفلي. مناسب لـ 5 أيام.',5,6],bro:['عضلة أو عضلتين في اليوم بحجم تمرين كبير لكل عضلة. مناسب للي عنده خبرة.',4,6],x55:['تمارين أساسية تقيلة (سكوات، بنش، سحب، أكتاف، ديدلفت) بـ 5 مجموعات × 5 تكرارات. زوّد الوزن شوية كل تمرينة. الأفضل للقوة.',2,4],cardio:['خليط كارديو ثابت ودوائر حديد قصيرة وإنتروفال لحرق الدهون. المدة بتتظبط على مستواك وهدفك.',2,6]};
var TPL={
full:[{n:'جسم كامل أ',m:['chest','back','quads','shoulders','abs']},{n:'جسم كامل ب',m:['back','chest','hams','shoulders','triceps']},{n:'جسم كامل ج',m:['quads','chest','back','biceps','calves']}],
ul:[{n:'علوي',m:['chest','back','shoulders','biceps','triceps']},{n:'سفلي',m:['quads','hams','glutes','calves','abs']}],
ppl:[{n:'دفع',m:['chest','shoulders','triceps']},{n:'سحب',m:['back','biceps','abs']},{n:'رجل',m:['quads','hams','glutes','calves']}],
pplul:[{n:'دفع',m:['chest','shoulders','triceps']},{n:'سحب',m:['back','biceps','abs']},{n:'رجل',m:['quads','hams','glutes','calves']},{n:'علوي',m:['chest','back','shoulders','biceps','triceps']},{n:'سفلي',m:['quads','hams','glutes','calves','abs']}],
bro:[{n:'صدر وتراي',m:['chest','triceps']},{n:'ضهر وباي',m:['back','biceps']},{n:'رجل',m:['quads','hams','calves']},{n:'أكتاف وبطن',m:['shoulders','abs']},{n:'ذراعين وبطن',m:['biceps','triceps','abs']}]
};
var S;
function def(){return {p:{name:'',sex:'m',age:'',h:'',w:'',goal:'muscle',lv:1,eq:'gym',days:[6,1,3],gym:true,sports:[],routine:'',m:{},sys:'',fav:{}},plan:null,diet:null,logs:[],sets:{},weights:[],meas:[],set:{theme:'dark',rem:{on:false,h:17,m:0}}}}
function load(){try{var s=JSON.parse(localStorage.getItem('gymapp1'));if(s&&s.p){var d=def();for(var k in d){if(!(k in s))s[k]=d[k]}if(s.p.age===16&&s.p.h===170&&s.p.w===65&&!s.p.name){s.p.age='';s.p.h='';s.p.w=''}return s}}catch(e){}return def()}
function save(){try{localStorage.setItem('gymapp1',JSON.stringify(S))}catch(e){}}
function $(i){return document.getElementById(i)}
function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function toast(t){var e=$('toast');e.textContent=t;e.className='show';setTimeout(function(){e.className=''},2200)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function vid(q){var u='https://www.youtube.com/results?search_query='+encodeURIComponent(q);if(window.Android&&Android.openUrl){Android.openUrl(u)}else{window.open(u,'_blank')}}
function vidEx(id){var e=EXI[id];vid(e.ar+' شرح '+e.en+' proper form')}
function vidQ(q){vid(q)}
/* modal */
function modal(h){$('modal').innerHTML='<div class="mbox">'+h+'</div>';$('modal').style.display='flex'}
function closeModal(){$('modal').style.display='none';$('modal').innerHTML=''}
/* systems */
function suggestions(n,lv,goal){var r;if(n<=2)r=['full'];else if(n==3)r=lv==1?['full','ppl']:['ppl','full'];else if(n==4)r=['ul','ppl','full'];else if(n==5)r=['pplul','bro'];else r=['ppl','pplul'];
 if(goal=='fat')r.unshift('cardio');else if(goal=='strength'&&n>=2&&n<=4)r.unshift('x55');
 ['full','ul','ppl','pplul','bro','x55','cardio'].forEach(function(k){if(r.indexOf(k)<0)r.push(k)});return r}
function gymDayCount(p){var D=p.days.length;if(!p.sports.length)return p.gym?D:0;if(!p.gym)return 0;return D-Math.min(p.sports.length,Math.floor(D/2))}
/* plan generation */
function pickEx(m,k,v,p){var l=EX.filter(function(e){return e[3]==m&&(p.eq=='gym'||e[4]=='home')&&e[5]<=p.lv});if(!l.length)l=EX.filter(function(e){return e[3]==m&&(p.eq=='gym'||e[4]=='home')});l=l.slice().sort(function(a,b){return b[6]-a[6]});var r=[],st=l.length?(v*k)%l.length:0;for(var i=0;i<Math.min(k,l.length);i++)r.push(l[(st+i)%l.length]);return r}
function mkItem(e,p){var comp=e[6],g=p.goal,isT=(e[0]=='plank'),sets=p.lv==3?4:(p.lv==2&&comp?4:3),reps;
 if(e[3]=='cardio'){return {id:e[0],ar:e[1],en:e[2],sets:1,reps:'15 دقيقة',rest:0,m:'cardio'}}
 if(isT)reps='30-45 ثانية';else if(e[3]=='abs')reps='15-20';else if(e[3]=='calves')reps='15-20';
 else if(g=='fat')reps='12-15';else if(g=='strength')reps=comp?'4-6':'8-10';else if(g=='fit')reps='10-12';else reps=comp?'6-10':'10-12';
 if(g=='strength'&&comp&&e[3]!='abs'&&e[3]!='calves')sets=Math.max(sets,4);
 return {id:e[0],ar:e[1],en:e[2],sets:sets,reps:reps,rest:(g=='strength'&&comp)?150:(comp?100:70),m:e[3]}}
function pick1(ids,p){for(var i=0;i<ids.length;i++){var e=EXI[ids[i]];if(!e)continue;if(ids[i]=='deadlift'&&p.lv<3)continue;if(p.eq!='gym'&&e.eq!='home')continue;if(e.lv>Math.max(p.lv,2))continue;return EX.filter(function(x){return x[0]==ids[i]})[0]}return null}
function itm(e,sets,reps,rest){return {id:e[0],ar:e[1],en:e[2],sets:sets,reps:reps,rest:rest,m:e[3]}}
function cardioMin(p){var m=p.lv==1?20:(p.lv==2?30:40);if(p.goal=='fat')m+=10;else if(p.goal=='muscle')m=Math.max(15,m-10);else if(p.goal=='strength')m=Math.max(15,m-10);if(p.age>=45)m=Math.max(15,m-5);return m}
function cardioItem(e,txt){return {id:e[0],ar:e[1],en:e[2],sets:1,reps:txt,rest:0,m:'cardio'}}
function x55Tpl(p){var D=gymDayCount(p);return D>=4?[{n:'5×5 أ',k:'x55a'},{n:'5×5 ب',k:'x55b'},{n:'تكميلي وكارديو خفيف',k:'x55c'}]:[{n:'5×5 أ',k:'x55a'},{n:'5×5 ب',k:'x55b'}]}
function cardioTpl(p){var D=gymDayCount(p);return D<=2?[{n:'دوائر حديد',k:'cc'},{n:'كارديو ثابت',k:'cs'}]:[{n:'دوائر حديد',k:'cc'},{n:'كارديو ثابت',k:'cs'},{n:'إنتروفال HIIT',k:'ci'}]}
function buildSpecial(t,p,gi){var it=[],g=p.goal,lv=p.lv,k=t.k,rest=(g=='strength')?180:(g=='fit'?90:150),sets=lv==1?3:5,reps='5';if(g=='fit'){sets=3;reps='8';rest=90}
 var sq=pick1(['bb_squat','goblet','bw_squat'],p),bn=pick1(['bb_bench','db_bench','pushup'],p),rw=pick1(['bb_row','db_row'],p),op=pick1(['ohp','db_press','pike_pu'],p),dl=pick1(['deadlift','rdl','db_rdl'],p);
 if(k=='x55a'||k=='x55b'){if(sq)it.push(itm(sq,sets,reps,rest));
  if(k=='x55a'){if(bn)it.push(itm(bn,sets,reps,rest));if(rw)it.push(itm(rw,sets,reps,rest))}
  else{if(op)it.push(itm(op,sets,reps,rest));if(dl){it.push(dl[0]=='deadlift'?itm(dl,1,'5',rest):itm(dl,3,'8',100))}}
  if(g=='muscle'){var am=k=='x55a'?['triceps','biceps']:['biceps','abs'];am.forEach(function(m,i){var e=pickEx(m,1,gi+i,p)[0];if(e)it.push(itm(e,3,m=='abs'?'15-20':'10-12',70))})}
  if(g=='fat'){var c=pickEx('cardio',1,gi,p)[0];if(c)it.push(cardioItem(c,'10-15 دقيقة'))}}
 else if(k=='x55c'){['biceps','triceps','abs','calves'].forEach(function(m,i){var e=pickEx(m,1,gi+i,p)[0];if(e)it.push(itm(e,3,m=='abs'||m=='calves'?'15-20':'10-12',60))});var c=pickEx('cardio',1,gi,p)[0];if(c)it.push(cardioItem(c,(lv==1?15:20)+' دقيقة خفيف'))}
 else if(k=='cc'){['quads','chest','back','shoulders','abs'].forEach(function(m,i){var e=pickEx(m,1,gi+i,p)[0];if(e)it.push(itm(e,lv==3?4:3,m=='abs'?'20':'12-15',45))});var c=pickEx('cardio',1,gi,p)[0];if(c)it.push(cardioItem(c,'10 دقايق في الآخر'))}
 else if(k=='cs'){var cm=cardioMin(p),cs=pickEx('cardio',2,gi,p);cs.forEach(function(e,i){it.push(cardioItem(e,(i==0?cm:Math.round(cm/2))+' دقيقة'))});var a=pickEx('abs',1,gi,p)[0];if(a)it.push(itm(a,3,'15-20',45))}
 else if(k=='ci'){var rounds=lv==1?8:(lv==2?10:12),fast=30,slow=lv==1?60:(lv==2?45:30);var cs2=pickEx('cardio',2,gi+1,p);cs2.forEach(function(e,i){it.push(cardioItem(e,rounds/ (cs2.length)+' جولات: '+fast+' ثانية سريع + '+slow+' ثانية بطيء'))});var mt=EX.filter(function(x){return x[0]=='mountain'})[0];if(mt)it.push(itm(mt,3,'30 ثانية',30))}
 return it}
function genPlan(){var p=S.p,D=p.days.slice().sort(function(a,b){return WDORDER.indexOf(a)-WDORDER.indexOf(b)});var nG=gymDayCount(p),nS=D.length-nG;
 var sg=suggestions(Math.max(nG,1),p.lv,p.goal);if(sg.indexOf(p.sys)<0)p.sys=sg[0];
 var sportDays={};if(nS>0){for(var i=0;i<nS;i++){sportDays[D.length-1-i*2<0?i:D.length-1-i*2]=true}var cnt=0;for(var k in sportDays)cnt++;var q=0;while(cnt<nS){if(!sportDays[q]){sportDays[q]=true;cnt++}q++}}
 var days=[],gi=0,si=0,tp=(p.sys=='x55'?x55Tpl(p):(p.sys=='cardio'?cardioTpl(p):TPL[p.sys])),target=p.lv==1?5:(p.lv==2?6:7);
 D.forEach(function(wd,idx){
  var isSport=nS>0&&(sportDays[idx]||(!p.gym));
  if(isSport){var key=p.sports[si%p.sports.length];si++;var sp=SPORTS[key];var cnt2=p.lv==1?3:(p.lv==2?4:5);var items=sp.d.slice(0,Math.min(sp.d.length,cnt2)).map(function(d){return {id:'',ar:d[0],en:d[1],sets:1,reps:d[2],rest:0,m:'sport',sp:1}});days.push({wd:wd,type:'sport',name:sp.e+' '+sp.n,items:items})}
  else{var t=tp[gi%tp.length];var v=Math.floor(gi/tp.length)+gi;gi++;if(t.k){days.push({wd:wd,type:'gym',name:t.n,items:buildSpecial(t,p,gi)});return}var per=Math.max(1,Math.min(3,Math.round(target/t.m.length)));var items=[];
   t.m.forEach(function(m){var k=per;if(m=='abs'||m=='calves')k=Math.min(k,2);if(m=='abs'&&t.m.length>=5)k=1;pickEx(m,k,v,p).forEach(function(e){items.push(mkItem(e,p))})});
   if(p.goal=='fat'){var c=pickEx('cardio',1,gi,p)[0];if(c)items.push(mkItem(c,p))}
   days.push({wd:wd,type:'gym',name:t.n,items:items})}});
 S.plan={sys:p.sys,days:days,at:today()};save();pushRem()}
/* diet */
function calc(){var p=S.p,w=+p.w||60,h=+p.h||165,a=+p.age||16;var bmr=10*w+6.25*h-5*a+(p.sex=='f'?-161:5);var n=p.days.length;var af=n==0?1.2:(n<=2?1.375:(n<=4?1.55:1.725));var tdee=bmr*af;var adj={muscle:300,fat:-500,strength:150,fit:0}[p.goal];var kcal=Math.round((tdee+adj)/10)*10;var pk={muscle:1.8,fat:2.0,strength:1.8,fit:1.6}[p.goal];var pr=Math.round(w*pk);var fat=Math.round(kcal*0.25/9);var carb=Math.max(0,Math.round((kcal-pr*4-fat*9)/4));var bmi=w/Math.pow(h/100,2);return {bmr:Math.round(bmr),tdee:Math.round(tdee),kcal:kcal,p:pr,c:carb,f:fat,water:Math.round(w*0.035*10)/10,bmi:Math.round(bmi*10)/10}}
function pickFood(pool){var fav=S.p.fav;var ok=pool.filter(function(f){return fav[f]!=-1});if(!ok.length)ok=pool;for(var i=0;i<ok.length;i++)if(fav[ok[i]]==1)return ok[i];return ok[0]}
function isCount(f){var u=FOODS[f][1];return ['بيضة','حبة','شريحة','رغيف صغير','علبة','علبة مصفاة'].indexOf(u)>=0}
function snapQ(f,q){if(isCount(f))return Math.min(8,Math.max(1,Math.round(q)));return Math.min(6,Math.max(0.5,Math.round(q*2)/2))}
function genDiet(){var c=calc(),used={};
 var meals=SLOTS.map(function(sl,si){var items=sl.parts.map(function(pool){var id=pickFood(pool);return {f:id,q:(id=='egg'?2:1)}});return {n:sl.n,e:sl.e,items:items}});
 var all=[];meals.forEach(function(m){m.items.forEach(function(i){var f=FOODS[i.f];i.role=(f[3]*4/f[2]>=0.3)?'P':'C';all.push(i)})});
 var Kp=0,Pp=0,Kc=0,Pc=0;all.forEach(function(i){var f=FOODS[i.f];if(i.role=='P'){Kp+=f[2]*i.q;Pp+=f[3]*i.q}else{Kc+=f[2]*i.q;Pc+=f[3]*i.q}});
 // solve fp*Kp+fc*Kc=kcal ; fp*Pp+fc*Pc=protein
 var det=Kp*Pc-Kc*Pp,fp=1,fc=1;if(Math.abs(det)>1e-6){fp=(c.kcal*Pc-Kc*c.p)/det;fc=(Kp*c.p-c.kcal*Pp)/det}
 if(!(fp>0.3&&fc>0.3)){fp=Math.max(0.4,Math.min(3,fp||1));fc=Math.max(0.4,Math.min(3,fc||1));var k0=fp*Kp+fc*Kc,sc=c.kcal/k0;fp*=sc;fc*=sc}
 all.forEach(function(i){i.q=snapQ(i.f,i.q*(i.role=='P'?fp:fc))});
 meals.forEach(function(m,si){if(si==0||si==2||si==4){m.items.forEach(function(i){if(i.role=='P'&&i.q<(i.f=='egg'?2:1))i.q=(i.f=='egg'?2:1)})}});
 function tk(){var k=0,p=0;all.forEach(function(i){k+=FOODS[i.f][2]*i.q;p+=FOODS[i.f][3]*i.q});return {k:k,p:p}}
 for(var n=0;n<40;n++){var t=tk(),d=c.kcal-t.k;if(Math.abs(d)<=c.kcal*0.04)break;var cand=all.filter(function(i){return i.role=='C'});if(!cand.length)cand=all;var step=function(i){return isCount(i.f)?1:0.5};
  if(d>0){cand.sort(function(a,b){return a.q*FOODS[a.f][2]-b.q*FOODS[b.f][2]});var x=cand[0];if(x.q+step(x)>(isCount(x.f)?8:6))break;x.q+=step(x)}
  else{cand.sort(function(a,b){return b.q*FOODS[b.f][2]-a.q*FOODS[a.f][2]});var y=cand[0];if(y.q-step(y)<(isCount(y.f)?1:0.5))break;y.q-=step(y)}}
 meals.forEach(function(m){m.items.forEach(function(i){delete i.role})});
 S.diet={meals:meals,t:c};save()}
function fq(q){return (q%1?q.toFixed(1):q)}
function mealTotals(){var t={k:0,p:0,c:0,f:0};if(!S.diet)return t;S.diet.meals.forEach(function(m){m.items.forEach(function(i){var f=FOODS[i.f];t.k+=f[2]*i.q;t.p+=f[3]*i.q;t.c+=f[4]*i.q;t.f+=f[5]*i.q})});return t}
/* tabs */
var TAB='me';
function go(t){TAB=t;['me','plan','food','prog','lib'].forEach(function(x){$('n_'+x).className=x==t?'on':''});render();window.scrollTo(0,0)}
function render(){var f={me:rMe,plan:rPlan,food:rFood,prog:rProg,lib:rLib}[TAB];$('view').innerHTML=f()}
function chip(on,fn,txt){return '<span class="chip'+(on?' on':'')+'" onclick="'+fn+'">'+txt+'</span>'}
/* ME */
function rMe(){var p=S.p,h='<h2>بياناتي</h2><div class="card">';
 h+='<label>الاسم</label><input id="f_name" value="'+esc(p.name)+'">';
 h+='<label>النوع</label><div>'+chip(p.sex=='m',"setP('sex','m')",'ذكر')+chip(p.sex=='f',"setP('sex','f')",'أنثى')+'</div>';
 h+='<div class="row3"><div><label>السن</label><input id="f_age" type="number" value="'+(p.age||'')+'"></div><div><label>الطول (سم)</label><input id="f_h" type="number" value="'+(p.h||'')+'"></div><div><label>الوزن (كجم)</label><input id="f_w" type="number" step="0.1" value="'+(p.w||'')+'"></div></div></div>';
 h+='<div class="card"><label>قياسات الجسم (سم) - اختياري</label><div class="row3">';[['chest','الصدر'],['waist','الوسط'],['hips','الحوض'],['arm','الذراع'],['thigh','الفخذ'],['neck','الرقبة']].forEach(function(x){h+='<div><label>'+x[1]+'</label><input id="m_'+x[0]+'" type="number" step="0.1" value="'+(p.m[x[0]]||'')+'"></div>'});h+='</div></div>';
 h+='<div class="card"><label>هدفك</label><div>';for(var g in GOALS)h+=chip(p.goal==g,"setP('goal','"+g+"')",GOALS[g]);h+='</div><label>مستواك</label><div>';for(var l=1;l<=3;l++)h+=chip(p.lv==l,"setP('lv',"+l+")",LVN[l]);h+='</div><label>بتتمرن فين؟</label><div>'+chip(p.eq=='gym',"setP('eq','gym')",'في الجيم')+chip(p.eq=='home',"setP('eq','home')",'في البيت')+'</div></div>';
 h+='<div class="card"><label>أيام التمرين في الأسبوع ('+p.days.length+' أيام)</label><div>';WDORDER.forEach(function(d){h+=chip(p.days.indexOf(d)>=0,'togDay('+d+')',WDN[d])});h+='</div>';
 h+='<label>بتمارس إيه؟ (تقدر تختار أكتر من واحد)</label><div>'+chip(p.gym,'togGym()','🏋️ حديد / جيم');for(var k in SPORTS)h+=chip(p.sports.indexOf(k)>=0,"togSport('"+k+"')",SPORTS[k].e+' '+SPORTS[k].n);h+='</div></div>';
 var nG=gymDayCount(p),sg=suggestions(Math.max(nG,1),p.lv,p.goal);if(sg.indexOf(p.sys)<0)p.sys=sg[0];
 if(nG>0){h+='<div class="card"><label>اختار نظام التمرين (مرتبين من الأنسب ليك على حسب '+nG+' أيام حديد ومستوى '+LVN[p.lv]+' وهدفك)</label><div>';sg.forEach(function(s,i){h+=chip(p.sys==s,"setP('sys','"+s+"')",SYS[s]+(i==0?' ⭐ الأنسب':''))});h+='</div><div class="hint">'+SYSD[p.sys][0]+'</div>'+(nG<SYSD[p.sys][1]||nG>SYSD[p.sys][2]?'<div class="hint">⚠️ النظام ده أنسب لـ '+SYSD[p.sys][1]+' لـ '+SYSD[p.sys][2]+' أيام حديد، وإنت اخترت '+nG+'. هيشتغل بردو والجدول هيتظبط على أيامك.</div>':'')+'</div>'}
 h+='<div class="card"><label>نظام تمرينك الحالي (اكتبه لو عايز)</label><textarea id="f_routine" rows="2" placeholder="مثلا: 3 أيام صدر وضهر ورجل...">'+esc(p.routine)+'</textarea></div>';
 h+='<div class="card"><label>أكلاتك: دوس مرة = مفضلة ⭐ ، مرتين = مش بحبها 🚫</label><div>';for(var f in FOODS){var s=p.fav[f]||0;h+='<span class="chip'+(s==1?' on':'')+(s==-1?' bad':'')+'" onclick="togFav(\''+f+'\')">'+(s==1?'⭐ ':(s==-1?'🚫 ':''))+FOODS[f][0]+'</span>'}h+='</div></div>';
 h+='<button class="big" onclick="saveMe(true)">✅ احفظ واعمل الجدول والنظام الغذائي</button><button class="sec" onclick="saveMe(false)">احفظ بياناتي بس</button>';
 h+='<h2>الإعدادات</h2><div class="card"><div>'+chip(S.set.theme=='dark',"setTheme('dark')",'🌙 ليلي')+chip(S.set.theme=='light',"setTheme('light')",'☀️ نهاري')+'</div>';
 var r=S.set.rem;h+='<label>تذكير بميعاد التمرين (في أيام تمرينك)</label><div class="row2"><input id="r_t" type="time" value="'+('0'+r.h).slice(-2)+':'+('0'+r.m).slice(-2)+'"><button class="sec" onclick="setRem()">'+(r.on?'تحديث التذكير':'فعّل التذكير')+'</button></div>'+(r.on?'<button class="sec" onclick="offRem()">🔕 ألغي التذكير</button><div class="hint">التذكير شغال الساعة '+('0'+r.h).slice(-2)+':'+('0'+r.m).slice(-2)+' في: '+remDays()+'</div>':'')+remExtra()+'</div>';
 h+=fbCard();h+=verCard();h+=backupCard();h+='<button class="sec" onclick="resetAll()">🗑 مسح كل البيانات</button><div class="hint">كل بياناتك محفوظة على موبايلك بس، والتطبيق شغال بدون نت (النت بس لفتح فيديوهات الشرح).</div>';return h}
var FBIMG=null,FBN='';
function fbDraft(){try{return localStorage.getItem('fbd')||''}catch(e){return ''}}
function fbTyp(v){try{localStorage.setItem('fbd',v)}catch(e){}}
function fbCard(){return '<div class="card"><label>عندك اقتراح أو مشكلة في التطبيق؟ اكتبها هنا</label>'
+'<textarea id="fb_txt" rows="3" placeholder="اكتب اقتراحك أو المشكلة بالتفصيل..." oninput="fbTyp(this.value)">'+esc(fbDraft())+'</textarea>'
+'<div style="display:flex;gap:8px;align-items:center;margin-top:8px">'
+'<label for="fb_img" style="margin:0;padding:10px 14px;border:1px solid var(--br);border-radius:12px;font-size:14px;cursor:pointer;flex:0 0 auto">📷 صورة</label>'
+'<span id="fb_n" class="hint" style="margin:0;flex:1">'+(FBN?'مرفقة: '+esc(FBN):'مفيش صورة')+'</span>'
+'<span id="fb_x" onclick="fbClearImg()" style="display:'+(FBN?'inline-block':'none')+';flex:0 0 auto;cursor:pointer;padding:6px 10px;border:1px solid var(--br);border-radius:10px;font-size:13px;color:var(--sub)">✖</span></div>'
+'<input type="file" id="fb_img" accept="image/*" style="display:none" onchange="fbPick(this)">'
+'<div style="display:flex;gap:8px;margin-top:8px">'
+'<button class="big" style="margin:0;flex:1" onclick="fbSend(\'s\')">💡 اكتب اقتراح</button>'
+'<button class="big" style="margin:0;flex:1;background:linear-gradient(135deg,#d97706,#92400e)" onclick="fbSend(\'c\')">⚠️ بلّغ عن مشكلة</button></div>'
+'<div class="hint">اللي بتكتبه فوق هو اللي بيتبعت على واتساب. لو فيه صورة: اختار واتساب من القائمة اللي هتفتح، وهتتبعت مع الكلام.</div></div>'}
function fbPick(el){var f=el&&el.files&&el.files[0];if(!f)return;if(!/^image\//.test(f.type||'')){toast('اختار صورة بس');el.value='';return}FBIMG=f;FBN=f.name||'صورة';var n=$('fb_n'),x=$('fb_x');if(n)n.textContent='مرفقة: '+FBN;if(x)x.style.display='inline-block';toast('الصورة اتحددت ✅')}
function fbClearImg(){FBIMG=null;FBN='';var n=$('fb_n'),x=$('fb_x'),i=$('fb_img');if(n)n.textContent='مفيش صورة';if(x)x.style.display='none';if(i)i.value=''}
function fbMsg(k,t){return (k=='s'?'اقتراح لتطبيق Weider gym: ':'مشكلة أو شكوى عن تطبيق Weider gym: ')+(t||'')}
function fbSend(k){var e=$('fb_txt'),t=e?String(e.value||'').trim():'';if(!t){toast('اكتب الاقتراح أو المشكلة الأول ✍️');try{e.focus()}catch(x){}return}
 var msg=fbMsg(k,t);
 if(FBIMG){if(window.Android&&Android.shareImage){var r=new FileReader();r.onload=function(){Android.shareImage(msg,String(r.result).split(',')[1])};r.onerror=function(){toast('مش قادر أقرا الصورة')};r.readAsDataURL(FBIMG);toast('بيفتح واتساب مع الصورة...');return}
  if(navigator.canShare){try{if(navigator.canShare({files:[FBIMG]})){navigator.share({files:[FBIMG],text:msg}).catch(function(){});return}}catch(x){}}}
 var u='https://wa.me/201010283884?text='+encodeURIComponent(msg);
 if(window.Android&&Android.openUrl)Android.openUrl(u);else window.open(u,'_blank');
 toast(FBIMG?'الصورة مش بتتبعت من المتصفح، ارفقها في واتساب':'بيفتح واتساب...')}
function readMe(){var p=S.p;var g=function(i){var e=$(i);return e?e.value:null};if($('f_name')){p.name=g('f_name');p.age=+g('f_age')||'';p.h=+g('f_h')||'';p.w=+g('f_w')||'';p.routine=g('f_routine');['chest','waist','hips','arm','thigh','neck'].forEach(function(k){var v=+g('m_'+k);if(v)p.m[k]=v;else delete p.m[k]})}}
function setP(k,v){readMe();S.p[k]=v;save();render()}
function togDay(d){readMe();var a=S.p.days,i=a.indexOf(d);if(i>=0)a.splice(i,1);else a.push(d);save();render()}
function togGym(){readMe();S.p.gym=!S.p.gym;save();render()}
function togSport(k){readMe();var a=S.p.sports,i=a.indexOf(k);if(i>=0)a.splice(i,1);else a.push(k);save();render()}
function togFav(f){readMe();var s=S.p.fav[f]||0;s=s==0?1:(s==1?-1:0);if(s)S.p.fav[f]=s;else delete S.p.fav[f];save();render()}
function saveMe(gen){readMe();var p=S.p;if(!p.days.length){toast('اختار يوم تمرين واحد على الأقل');return}if(!p.gym&&!p.sports.length)p.gym=true;
 if(p.w){var lastW=S.weights.length?S.weights[S.weights.length-1]:null;if(!lastW||lastW.d!=today()||lastW.w!=p.w){if(!lastW||lastW.w!=p.w||lastW.d!=today())addW(p.w,true)}}
 save();if(gen){genPlan();genDiet();toast('تم عمل الجدول والنظام الغذائي ✅');go('plan')}else{toast('اتحفظت ✅')}}
function addW(w,silent){S.weights=S.weights.filter(function(x){return x.d!=today()});S.weights.push({d:today(),w:+w});S.weights.sort(function(a,b){return a.d<b.d?-1:1});save()}
function setTheme(t){readMe();S.set.theme=t;save();applyTheme();render()}
function applyTheme(){document.body.className=S.set.theme=='light'?'light':''}
function resetAll(){modal('<h3>متأكد؟</h3><p>هيتمسح كل حاجة (بياناتك والجدول والتسجيلات).</p><button class="big" onclick="doReset()">أيوه امسح</button><button class="sec" onclick="closeModal()">لا</button>')}
function doReset(){localStorage.removeItem('gymapp1');S=load();applyTheme();if(window.Android&&Android.cancelReminder)Android.cancelReminder();closeModal();go('me')}
function setRem(){readMe();var t=($('r_t').value||'17:00').split(':');S.set.rem={on:true,h:+t[0],m:+t[1]};S.set.remOff=0;save();pushRem();pubSub();toast(window.Android?'اتفعّل التذكير ✅ (اضغط جرب التذكير دلوقتي تتأكد)':(pushOn()?'اتحفظ الميعاد ✅ وهتلاقي إشعار على الآيفون في الميعاد':'اتحفظ الميعاد ✅ ضيفه في تقويم الآيفون عشان يرن'));render()}
function offRem(){readMe();S.set.rem.on=false;S.set.remOff=window.Android?0:1;save();if(window.Android&&Android.cancelReminder)Android.cancelReminder();try{pubSub()}catch(e){}var b=$('remb');if(b)b.remove();toast(window.Android?'اتلغى التذكير ✅':'اتلغى التذكير جوه التطبيق ✅ امسح الحدث من التقويم كمان');render()}
function pushRem(){var r=S.set.rem;if(!r.on||!window.Android||!Android.setReminder)return;var days=S.plan?S.plan.days.map(function(d){return d.wd+1}).join(','):S.p.days.map(function(d){return d+1}).join(',');Android.setReminder(r.h,r.m,days,'وقت التمرين 💪 '+(S.p.name||'يلا'))}
/* PLAN */
function rPlan(){if(!S.plan)return '<h2>الجدول</h2><div class="card">لسه معملتش جدول. روح لـ "بياناتي" واضغط "احفظ واعمل الجدول".</div><button class="big" onclick="go(\'me\')">روح لبياناتي</button>';
 var h='<h2>جدولك الأسبوعي</h2><div class="hint">نظام: '+SYS[S.plan.sys]+' • الهدف: '+GOALS[S.p.goal]+' • '+LVN[S.p.lv]+'</div><div class="hint">'+SYSD[S.plan.sys][0]+'</div>';var td=new Date().getDay();
 S.plan.days.forEach(function(d,di){var isT=d.wd==td,done=S.logs.some(function(l){return l.d==today()&&l.di==di});
  h+='<div class="card day'+(isT?' today':'')+'"><div class="dh"><b>'+WDN[d.wd]+(isT?' (النهارده)':'')+'</b><span>'+esc(d.name)+'</span></div>';
  h+='<button class="sec" style="margin:0 0 8px" onclick="warmUp('+di+')">🔥 إحماء قبل التمرين</button>';
  d.items.forEach(function(it,ii){h+='<div class="ex"><div class="en"><b>'+esc(it.ar)+'</b><div class="sub">'+(it.m=='sport'||it.m=='cardio'?esc(it.reps):it.sets+' × '+esc(it.reps))+'</div></div><div class="ab">'+
   '<button onclick="playVid('+di+','+ii+')" title="فيديو">▶️</button>'+(it.id&&it.m!='cardio'&&it.reps.indexOf('ثانية')<0?'<button onclick="logSet('+di+','+ii+')" title="سجل">📝</button>':'')+(it.rest?'<button onclick="timer('+it.rest+')" title="راحة">⏱</button>':'')+(it.m!='sport'?'<button onclick="swap('+di+','+ii+')" title="غيّر">🔁</button>':'')+'<button onclick="editEx('+di+','+ii+')" title="عدّل">✏️</button><button onclick="delEx('+di+','+ii+')" title="احذف">🗑</button></div></div>'});
  h+='<div class="dact"><button class="sec" onclick="addEx('+di+')">➕ تمرين</button><button class="'+(done?'sec':'big')+'" onclick="logDay('+di+')">'+(done?'✅ اتسجل النهارده':'✔️ خلصت تمرين النهارده')+'</button></div></div>'});
 h+='<button class="sec" onclick="saveMeGen()">🔄 اعمل الجدول من جديد</button>';return h}
function saveMeGen(){genPlan();toast('اتعمل جدول جديد');render()}
function playVid(di,ii){var it=S.plan.days[di].items[ii];if(it.id)vidEx(it.id);else vid(it.en)}
function delEx(di,ii){S.plan.days[di].items.splice(ii,1);save();render()}
function swap(di,ii){var it=S.plan.days[di].items[ii];var l=EX.filter(function(e){return e[3]==it.m&&e[0]!=it.id&&(S.p.eq=='gym'||e[4]=='home')});var h='<h3>غيّر '+esc(it.ar)+'</h3>';l.forEach(function(e){h+='<div class="opt" onclick="doSwap('+di+','+ii+',\''+e[0]+'\')">'+e[1]+'</div>'});h+='<button class="sec" onclick="closeModal()">إلغاء</button>';modal(h)}
function doSwap(di,ii,id){var it=S.plan.days[di].items[ii],n=mkItem(EX.filter(function(e){return e[0]==id})[0],S.p);S.plan.days[di].items[ii]=n;save();closeModal();render()}
function addEx(di){var h='<h3>إضافة تمرين - اختار العضلة</h3><div>';for(var m in MUSCLES)h+='<span class="chip" onclick="addEx2('+di+',\''+m+'\')">'+MUSCLES[m]+'</span>';h+='</div><button class="sec" onclick="closeModal()">إلغاء</button>';modal(h)}
function addEx2(di,m){var h='<h3>'+MUSCLES[m]+'</h3>';EX.filter(function(e){return e[3]==m}).forEach(function(e){h+='<div class="opt" onclick="doAdd('+di+',\''+e[0]+'\')">'+e[1]+'</div>'});h+='<button class="sec" onclick="closeModal()">إلغاء</button>';modal(h)}
function doAdd(di,id){S.plan.days[di].items.push(mkItem(EX.filter(function(e){return e[0]==id})[0],S.p));save();closeModal();render()}
function editEx(di,ii){var it=S.plan.days[di].items[ii];modal('<h3>'+esc(it.ar)+'</h3><label>المجموعات</label><input id="e_s" type="number" value="'+it.sets+'"><label>التكرار / المدة</label><input id="e_r" value="'+esc(it.reps)+'"><label>الراحة (ثانية)</label><input id="e_t" type="number" value="'+it.rest+'"><button class="big" onclick="doEdit('+di+','+ii+')">حفظ</button><button class="sec" onclick="closeModal()">إلغاء</button>')}
function doEdit(di,ii){var it=S.plan.days[di].items[ii];it.sets=+$('e_s').value||1;it.reps=$('e_r').value;it.rest=+$('e_t').value||0;save();closeModal();render()}
function logDay(di){var i=-1;S.logs.forEach(function(l,k){if(l.d==today()&&l.di==di)i=k});if(i>=0){S.logs.splice(i,1);toast('اتلغى التسجيل')}else{S.logs.push({d:today(),di:di,n:S.plan.days[di].name});toast('برافو 💪 اتسجل تمرين النهارده')}save();render()}
/* set logging */
function logSet(di,ii){var it=S.plan.days[di].items[ii];var arr=S.sets[it.id]||[];var last=null;for(var i=arr.length-1;i>=0;i--)if(arr[i].d!=today()){last=arr[i].d;break}
 var prev=last?arr.filter(function(x){return x.d==last}):[];var t=arr.filter(function(x){return x.d==today()});
 var h='<h3>📝 '+esc(it.ar)+'</h3>'+prLine(it.id);if(prev.length)h+='<div class="hint">آخر مرة ('+last+'): '+prev.map(function(x){return x.w+'كجم×'+x.r}).join(' ، ')+'</div>';
 h+='<div id="todaysets">'+t.map(function(x,i){return '<span class="chip on">'+x.w+'كجم × '+x.r+'</span>'}).join('')+'</div><div class="row2"><div><label>الوزن (كجم)</label><input id="s_w" type="number" step="0.5" value="'+(t.length?t[t.length-1].w:(prev.length?prev[prev.length-1].w:''))+'"></div><div><label>التكرار</label><input id="s_r" type="number" value="'+(t.length?t[t.length-1].r:'')+'"></div></div><button class="big" onclick="addSet(\''+it.id+'\','+di+','+ii+','+it.rest+')">➕ سجّل المجموعة وابدأ الراحة</button><button class="sec" onclick="closeModal();render()">تمام</button>';modal(h)}
function addSet(id,di,ii,rest){var w=+$('s_w').value,r=+$('s_r').value;if(!r){toast('اكتب التكرار');return}var pr=prCheck(id,w,r);(S.sets[id]=S.sets[id]||[]).push({d:today(),w:w,r:r});save();if(pr)prFx(id,w,r,pr);else toast('اتسجلت ✅');closeModal();if(rest)timer(rest);logSet(di,ii)}
/* timer */
var TI=null,TL=0;
function timer(s){TL=s;$('timer').style.display='flex';tick();clearInterval(TI);TI=setInterval(function(){TL--;if(TL<=0){clearInterval(TI);TL=0;tick();beep();$('tt').textContent='خلصت الراحة! 💪'}else tick()},1000)}
function tick(){$('tt').textContent='⏱ '+Math.floor(TL/60)+':'+('0'+TL%60).slice(-2)}
function addT(n){if(TL>0){TL+=n;tick()}else timer(n)}
function stopT(){clearInterval(TI);$('timer').style.display='none'}
function beep(){try{if(window.Android&&Android.vibrate)Android.vibrate();var c=new (window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator();o.connect(c.destination);o.frequency.value=880;o.start();setTimeout(function(){o.stop()},500)}catch(e){}}
/* FOOD */
function rFood(){if(!S.diet)return '<h2>الأكل</h2><div class="card">اعمل بياناتك الأول من "بياناتي".</div><button class="big" onclick="go(\'me\')">روح لبياناتي</button>';
 var c=calc(),t=mealTotals();S.diet.t=c;
 var h='<h2>حاسبة السعرات والبروتين</h2><div class="card"><div>';for(var g in GOALS)h+=chip(S.p.goal==g,"setGoalFood('"+g+"')",GOALS[g]);h+='</div><div class="stats"><div><b>'+c.kcal+'</b><span>سعرة / يوم</span></div><div><b>'+c.p+'جم</b><span>بروتين</span></div><div><b>'+c.c+'جم</b><span>كارب</span></div><div><b>'+c.f+'جم</b><span>دهون</span></div></div><div class="hint">حرق الراحة '+c.bmr+' • حرقك اليومي '+c.tdee+' سعرة • BMI '+c.bmi+' • مية: '+c.water+' لتر</div></div>';
 h+='<h2>نظامك الغذائي</h2><div class="hint">إرشادي عام ومش بديل لدكتور تغذية.</div>';
 S.diet.meals.forEach(function(m,mi){var mk=0;h+='<div class="card"><div class="dh"><b>'+m.e+' '+m.n+'</b><span id="mk'+mi+'"></span></div>';m.items.forEach(function(i,ii){var f=FOODS[i.f];mk+=f[2]*i.q;h+='<div class="ex"><div class="en"><b>'+f[0]+'</b><div class="sub">'+fq(i.q)+' × '+f[1]+' • '+Math.round(f[2]*i.q)+' سعرة • '+Math.round(f[3]*i.q)+'جم بروتين</div></div><div class="ab"><button onclick="qtyF('+mi+','+ii+')">✏️</button><button onclick="swapF('+mi+','+ii+')">🔁</button><button onclick="delF('+mi+','+ii+')">🗑</button></div></div>'});
  h+='<div class="dact"><span class="hint">'+Math.round(mk)+' سعرة</span><button class="sec" onclick="addF('+mi+')">➕ أكلة</button></div></div>'});
 h+='<div class="card tot"><b>إجمالي اليوم: '+Math.round(t.k)+' سعرة • '+Math.round(t.p)+'جم بروتين • '+Math.round(t.c)+'جم كارب • '+Math.round(t.f)+'جم دهون</b><div class="hint">الهدف: '+c.kcal+' سعرة و '+c.p+'جم بروتين</div></div><button class="sec" onclick="regenDiet()">🔄 اعمل نظام جديد</button>';return h}
function setGoalFood(g){S.p.goal=g;save();genDiet();render()}
function regenDiet(){genDiet();toast('اتعمل نظام جديد');render()}
function delF(mi,ii){S.diet.meals[mi].items.splice(ii,1);save();render()}
function qtyF(mi,ii){var i=S.diet.meals[mi].items[ii];modal('<h3>'+FOODS[i.f][0]+'</h3><label>الكمية ('+FOODS[i.f][1]+')</label><input id="q_v" type="number" step="0.5" value="'+i.q+'"><button class="big" onclick="doQty('+mi+','+ii+')">حفظ</button><button class="sec" onclick="closeModal()">إلغاء</button>')}
function doQty(mi,ii){var v=+$('q_v').value;if(v>0)S.diet.meals[mi].items[ii].q=v;save();closeModal();render()}
function foodList(fn){var h='';for(var f in FOODS)h+='<div class="opt" onclick="'+fn.replace('#',"'"+f+"'")+'">'+FOODS[f][0]+' <small>('+FOODS[f][1]+' = '+FOODS[f][2]+' سعرة)</small></div>';return h}
function swapF(mi,ii){modal('<h3>غيّر الأكلة</h3>'+foodList('doSwapF('+mi+','+ii+',#)')+'<button class="sec" onclick="closeModal()">إلغاء</button>')}
function doSwapF(mi,ii,f){var i=S.diet.meals[mi].items[ii];var old=FOODS[i.f][2]*i.q;i.f=f;i.q=Math.max(0.5,Math.round(old/FOODS[f][2]*2)/2);save();closeModal();render()}
function addF(mi){modal('<h3>إضافة أكلة</h3>'+foodList('doAddF('+mi+',#)')+'<button class="sec" onclick="closeModal()">إلغاء</button>')}
function doAddF(mi,f){S.diet.meals[mi].items.push({f:f,q:1});save();closeModal();render()}
/* PROGRESS */
function weekStart(d){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());var diff=(x.getDay()+1)%7;x.setDate(x.getDate()-diff);return x}
function ds(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function weekCount(ws){var n=0,e=new Date(ws);e.setDate(e.getDate()+7);var a=ds(ws),b=ds(e);var seen={};S.logs.forEach(function(l){if(l.d>=a&&l.d<b)seen[l.d]=1});for(var k in seen)n++;return n}
function chart(pts,unit){if(pts.length<2)return '<div class="hint">سجّل مرتين على الأقل عشان يظهر الرسم البياني</div>';var W=300,H=130,P=22;var ys=pts.map(function(p){return p[1]}),mn=Math.min.apply(0,ys),mx=Math.max.apply(0,ys);if(mx==mn){mx+=1;mn-=1}var path='',dots='';pts.forEach(function(p,i){var x=P+(W-2*P)*i/(pts.length-1),y=H-P-(H-2*P)*(p[1]-mn)/(mx-mn);path+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);dots+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="3.5" fill="#ff5a5f"/><text x="'+x.toFixed(1)+'" y="'+(y-7).toFixed(1)+'" font-size="9" text-anchor="middle" fill="currentColor">'+p[1]+'</text>'});return '<svg viewBox="0 0 '+W+' '+H+'" class="chart" style="direction:ltr"><path d="'+path+'" stroke="#d7262e" stroke-width="2.5" fill="none"/>'+dots+'<text x="4" y="'+(H-4)+'" font-size="8" fill="currentColor">'+pts[0][0].slice(5)+'</text><text x="'+(W-4)+'" y="'+(H-4)+'" font-size="8" text-anchor="end" fill="currentColor">'+pts[pts.length-1][0].slice(5)+'</text></svg>'}
var CHEX='';
function rProg(){var tot=0,seen={};S.logs.forEach(function(l){seen[l.d]=1});for(var k in seen)tot++;var target=S.p.days.length,now=new Date(),ws=weekStart(now),cur=weekCount(ws);
 var streak=0,w=new Date(ws);if(cur>=target&&target>0)streak=1;for(var i=0;i<52;i++){w.setDate(w.getDate()-7);if(target>0&&weekCount(w)>=target)streak++;else break}
 var h='<h2>تقدمي</h2><div class="card"><div class="stats"><div><b>'+tot+'</b><span>تمرين اتسجل</span></div><div><b>'+cur+'/'+target+'</b><span>الأسبوع ده</span></div><div><b>'+streak+'</b><span>أسابيع التزام 🔥</span></div></div>';
 h+='<label>آخر 5 أسابيع</label><div class="cal">';var ww=new Date(ws);ww.setDate(ww.getDate()-28);for(var wk=0;wk<5;wk++){h+='<div class="cw">';for(var d=0;d<7;d++){var x=new Date(ww);x.setDate(x.getDate()+wk*7+d);var k2=ds(x);h+='<i class="'+(seen[k2]?'d1':'')+(k2==today()?' t':'')+'"></i>'}h+='</div>'}h+='</div></div>';
 h+='<h2>الوزن</h2><div class="card">'+chart(S.weights.map(function(x){return [x.d,x.w]}))+'<div class="row2"><input id="w_v" type="number" step="0.1" placeholder="وزنك النهارده (كجم)"><button class="big" onclick="saveW()">سجّل</button></div>';
 if(S.weights.length>1){var a=S.weights[0],b=S.weights[S.weights.length-1];var df=Math.round((b.w-a.w)*10)/10;h+='<div class="hint">من '+a.w+' لـ '+b.w+' كجم ('+(df>0?'+':'')+df+')</div>'}h+='</div>';
 h+='<h2>قياسات الجسم</h2><div class="card"><div class="row3">';[['chest','الصدر'],['waist','الوسط'],['hips','الحوض'],['arm','الذراع'],['thigh','الفخذ'],['neck','الرقبة']].forEach(function(x){h+='<div><label>'+x[1]+'</label><input id="mm_'+x[0]+'" type="number" step="0.1" value="'+(S.p.m[x[0]]||'')+'"></div>'});h+='</div><button class="big" onclick="saveMeas()">سجّل القياسات</button>';
 if(S.meas.length){var f=S.meas[0],l=S.meas[S.meas.length-1];h+='<table><tr><th></th><th>أول مرة</th><th>آخر مرة</th><th>الفرق</th></tr>';[['chest','الصدر'],['waist','الوسط'],['hips','الحوض'],['arm','الذراع'],['thigh','الفخذ'],['neck','الرقبة']].forEach(function(x){if(f[x[0]]||l[x[0]]){var dd=(l[x[0]]||0)-(f[x[0]]||0);h+='<tr><td>'+x[1]+'</td><td>'+(f[x[0]]||'-')+'</td><td>'+(l[x[0]]||'-')+'</td><td>'+(Math.round(dd*10)/10)+'</td></tr>'}});h+='</table><div class="hint">'+f.d+' ← '+l.d+'</div>'}h+='</div>';
 h+='<h2>تقدمك في التمارين</h2><div class="card">';var ids=Object.keys(S.sets).filter(function(k){return S.sets[k].length});if(!ids.length)h+='<div class="hint">سجّل أوزانك وتكراراتك من زرار 📝 جنب كل تمرين في الجدول، وهنا هيظهر الرسم البياني.</div>';else{if(!CHEX||ids.indexOf(CHEX)<0)CHEX=ids[0];h+='<div>';ids.forEach(function(i){h+=chip(CHEX==i,"setCh('"+i+"')",EXI[i]?EXI[i].ar:i)});h+='</div>';var by={};S.sets[CHEX].forEach(function(s){by[s.d]=Math.max(by[s.d]||0,s.w)});var pts=Object.keys(by).sort().map(function(d){return [d,by[d]]});h+='<label>أعلى وزن في كل يوم (كجم)</label>'+chart(pts);var best=Math.max.apply(0,S.sets[CHEX].map(function(s){return s.w}));h+='<div class="hint">أفضل وزن: '+best+' كجم • عدد المجموعات: '+S.sets[CHEX].length+'</div>'}h+='</div>';return h}
function setCh(i){CHEX=i;render()}
function saveW(){var v=+$('w_v').value;if(!v){toast('اكتب وزنك');return}addW(v);S.p.w=v;save();toast('اتسجل ✅');render()}
function saveMeas(){var o={d:today()},any=false;['chest','waist','hips','arm','thigh','neck'].forEach(function(k){var v=+$('mm_'+k).value;if(v){o[k]=v;S.p.m[k]=v;any=true}});if(!any){toast('اكتب قياس واحد على الأقل');return}S.meas=S.meas.filter(function(x){return x.d!=o.d});S.meas.push(o);save();toast('اتسجلت ✅');render()}
/* LIB */
var LIBM='chest';
function rLib(){var h='<h2>مكتبة التمارين</h2><div>';for(var m in MUSCLES)h+=chip(LIBM==m,"setLib('"+m+"')",MUSCLES[m]);for(var s in SPORTS)h+=chip(LIBM==s,"setLib('"+s+"')",SPORTS[s].e+' '+SPORTS[s].n);h+='</div>';
 if(MUSCLES[LIBM]){EX.filter(function(e){return e[3]==LIBM}).forEach(function(e){h+='<div class="card ex"><div class="en"><b>'+e[1]+'</b><div class="sub">'+e[2]+' • '+(e[4]=='home'?'بيت':'جيم')+' • '+LVN[e[5]]+'</div></div><div class="ab"><button onclick="vidEx(\''+e[0]+'\')">▶️</button></div></div>'})}
 else{SPORTS[LIBM].d.forEach(function(d){h+='<div class="card ex"><div class="en"><b>'+d[0]+'</b><div class="sub">'+d[2]+'</div></div><div class="ab"><button onclick="vidQ(\''+d[1].replace(/'/g,'')+'\')">▶️</button></div></div>'})}
 h+='<div class="hint">زرار ▶️ بيفتح بحث يوتيوب عن شرح التمرين (محتاج نت).</div>';return h}
function setLib(m){LIBM=m;render()}

function remDays(){var ds=S.plan?S.plan.days.map(function(d){return d.wd}):S.p.days;return ds.map(function(d){return WDN[d]}).join('، ')}
function pad2(n){return ('0'+n).slice(-2)}
function b64ToU8(s){var p='='.repeat((4-s.length%4)%4),b=(s+p).replace(/-/g,'+').replace(/_/g,'/'),r=atob(b),u=new Uint8Array(r.length);for(var i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u}
function isIOS(){try{return /iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}catch(e){return false}}
function isStandalone(){try{return (window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}catch(e){return false}}
function pushOk(){try{return ('serviceWorker' in navigator)&&('PushManager' in window)&&('Notification' in window)}catch(e){return false}}
function pushOn(){return !!(S.set&&S.set.push&&S.set.push.sub)}
function remDaysArr(){return (S.plan?S.plan.days.map(function(d){return d.wd}):S.p.days).slice()}
function pubSub(){try{var p=S.set.push;if(!p||!p.sub||!PUSHURL)return;var r=S.set.rem;fetch(PUSHURL+'/sub',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({endpoint:p.sub.endpoint,keys:p.sub.keys,h:r.h,m:r.m,days:remDaysArr(),on:!!r.on,off:new Date().getTimezoneOffset(),name:S.p.name||''})}).catch(function(){})}catch(e){}}
function enablePush(){if(!isIOS()){toast('الزرار ده مخصص لإشعارات الآيفون. على الأندرويد استخدم تطبيق الـAPK للتذكير.');return}if(!pushOk()){toast('المتصفح ده مش بيدعم الإشعارات');return}
 if(!isStandalone()){toast('ضيف التطبيق للشاشة الرئيسية الأول، وافتحه من الأيقونة، وبعدها فعّل الإشعارات');return}
 Notification.requestPermission().then(function(p){if(p!=='granted'){toast('لازم توافق على الإشعارات عشان التذكير يشتغل');return null}
  return navigator.serviceWorker.ready.then(function(reg){return reg.pushManager.getSubscription().then(function(ex){return ex||reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64ToU8(VAPIDPUB)})})}).then(function(sub){S.set.push={sub:sub.toJSON(),at:Date.now()};if(!S.set.rem||!S.set.rem.on){var t=(($('r_t')&&$('r_t').value)||'17:00').split(':');S.set.rem={on:true,h:+t[0],m:+t[1]}}save();pubSub();toast('اتفعّل التذكير على الآيفون ✅');render()})}).catch(function(e){toast('مش عارف أفعّل الإشعارات: '+((e&&e.message)||''))})}
function disablePush(){try{var p=S.set.push;if(PUSHURL&&p&&p.sub)fetch(PUSHURL+'/unsub',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({endpoint:p.sub.endpoint})}).catch(function(){})}catch(e){}
 try{navigator.serviceWorker.ready.then(function(reg){return reg.pushManager.getSubscription()}).then(function(x){if(x&&x.unsubscribe)x.unsubscribe()}).catch(function(){})}catch(e){}
 S.set.push=null;save();toast('اتلغت إشعارات الآيفون');render()}
function testPush(){if(!('serviceWorker' in navigator)){toast('مش مدعوم هنا');return}var p=S.set.push;if(!PUSHURL||!p||!p.sub){navigator.serviceWorker.ready.then(function(reg){return reg.showNotification('وقت التمرين 💪',{body:'دي تجربة — كده هيوصلك الإشعار في الميعاد',icon:'logo.jpg',tag:'weider-test'})}).then(function(){toast('بعتنا إشعار تجريبي ✅')}).catch(function(){toast('مش عارف أبعت إشعار')});return}toast('ببعت التجربة…');fetch(PUSHURL+'/test',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({endpoint:p.sub.endpoint})}).then(function(r){return r.json()}).then(function(j){toast(j&&j.ok?'الإشعار اتبعت من السيرفر ✅':'السيرفر مردش: '+(j&&j.status?('كود '+j.status):(j&&j.error||'')))}).catch(function(e){toast('مش عارف أوصل للسيرفر: '+((e&&e.message)||''))})}
function remExtra(){var r=S.set.rem,h='';
 if(window.Android){h+='<button class="sec" onclick="testRem()">🔔 جرب التذكير دلوقتي</button><div class="hint">لو الإشعار مجاش: افتح إعدادات الموبايل > التطبيقات > Weider gym > الإشعارات وشغلها، وخلي البطارية "غير مقيّدة".</div>'}
 else{
  if(pushOk()){var po=pushOn();
   h+='<div class="card" style="margin:10px 0 4px;padding:10px"><b style="font-size:14px">🔔 إشعار على الآيفون</b><div class="hint">'+(po?'الإشعارات مفعّلة على الجهاز ده ✅ هتوصلك رسالة في ميعاد التمرين حتى لو التطبيق مقفول.':'فعّل الإشعارات وهتوصلك رسالة في ميعاد التمرين حتى لو التطبيق مقفول.')+'</div>'+(po?'<button class="sec" onclick="testPush()">جرب الإشعار دلوقتي</button><button class="sec" onclick="disablePush()">🔕 ألغي إشعارات الآيفون</button>':'<button class="big" onclick="enablePush()">🔔 فعّل الإشعارات على الآيفون</button>')+(isIOS()?'<div class="hint">عشان الإشعارات تشتغل على الآيفون لازم: iOS 16.4 أو أحدث، والتطبيق مضاف للشاشة الرئيسية، وتفتحه من الأيقونة (مش من سفاري)، وتوافق على الإشعارات لما يسألك.</div>':'')+'</div>'}
  h+='<button class="sec" onclick="exportIcs()">📅 ضيف التذكير لتقويم الآيفون (بيرن في الميعاد)</button><div class="hint">الآيفون مبيسمحش للتطبيقات إنها ترن من غير نت وسيرفر. الحل الأضمن: اضغط الزرار، وسفاري هيفتحلك "إضافة للتقويم". اختار إضافة، والتقويم هيرنلك كل أسبوع في أيام تمرينك. وكمان لما تفتح التطبيق في ميعاد التمرين هيظهرلك تنبيه.</div>';
  if(isIOS())h+='<div class="hint"><b>إيه الفرق بين الزرارين؟</b><br>🔔 "فعّل الإشعارات": لـ iOS 16.4 وأحدث، وبيشتغل معاه تمام.<br>📅 "ضيف التذكير للتقويم": للآيفون اللي iOS بتاعه أقدم من 16.4 ومبيدعمش الإشعارات.</div>'}
 if(!window.Android&&(r.on||S.set.remOff))h+='<div class="hint">'+(r.on?'':'ℹ️ انت ضغطت "ألغي التذكير" قبل كده، فالتذكير جوه التطبيق متوقف. اضغط "فعّل التذكير" عشان يشتغل تاني. ')+'<b>عشان تمسح التنبيه من تقويم الآيفون:</b> افتح تطبيق "التقويم"، اضغط على حدث "وقت التمرين"، اضغط "حذف الحدث"، واختار "حذف كل الأحداث القادمة".</div>';
 return h}
function testRem(){if(window.Android&&Android.testReminder)Android.testReminder();else toast('التجربة على الأندرويد بس')}
var ICSD=['SU','MO','TU','WE','TH','FR','SA'];
function exportIcs(){var r=S.set.rem;if(!r||!r.on){readMe();var t=($('r_t')&&$('r_t').value||'17:00').split(':');S.set.rem={on:true,h:+t[0],m:+t[1]};save();r=S.set.rem}
 var ds=S.plan?S.plan.days.map(function(d){return d.wd}):S.p.days;ds=ds.filter(function(d,i){return ds.indexOf(d)===i});if(!ds.length){toast('اختار أيام التمرين الأول');return}var by=ds.map(function(d){return ICSD[d]}).join(',');
 var n=new Date(),f=new Date(n.getFullYear(),n.getMonth(),n.getDate());for(var k=0;k<7&&ds.indexOf(f.getDay())<0;k++)f.setDate(f.getDate()+1);
 var st=f.getFullYear()+pad2(f.getMonth()+1)+pad2(f.getDate())+'T'+pad2(r.h)+pad2(r.m)+'00';
 var u0=new Date(),ds0=u0.getUTCFullYear()+pad2(u0.getUTCMonth()+1)+pad2(u0.getUTCDate())+'T'+pad2(u0.getUTCHours())+pad2(u0.getUTCMinutes())+pad2(u0.getUTCSeconds())+'Z';
 var nm=(S.p.name||'يلا').replace(/[\\;,\r\n]/g,' ');
 var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Weider gym//AR','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:weider-gym-reminder@weider','DTSTAMP:'+ds0,'DTSTART:'+st,'DURATION:PT1H','RRULE:FREQ=WEEKLY;BYDAY='+by,'SUMMARY:وقت التمرين 💪 '+nm,'DESCRIPTION:افتح تطبيق Weider gym','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:وقت التمرين 💪','TRIGGER:PT0S','END:VALARM','END:VEVENT','END:VCALENDAR'];
 var blob=new Blob([L.join('\r\n')],{type:'text/calendar;charset=utf-8'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='weider-gym-reminder.ics';document.body.appendChild(a);a.click();setTimeout(function(){document.body.removeChild(a)},500)}
function remBanner(){try{var r=S.set&&S.set.rem;if(!r||!r.on||window.Android)return;var ds=S.plan?S.plan.days.map(function(d){return d.wd}):S.p.days,n=new Date();if(ds.indexOf(n.getDay())<0)return;if(n.getHours()*60+n.getMinutes()<r.h*60+r.m)return;var k='remb'+today();if(localStorage.getItem(k))return;var b=document.createElement('div');b.id='remb';b.style.cssText='position:fixed;top:0;left:0;right:0;z-index:99;background:#d4202a;color:#fff;padding:14px;text-align:center;font-weight:bold;padding-top:calc(14px + env(safe-area-inset-top))';b.textContent='💪 النهارده يوم تمرينك والميعاد '+pad2(r.h)+':'+pad2(r.m)+'. اضغط هنا لما تبدأ';var cb=document.createElement('button');cb.textContent='🔕 ألغي التذكير';cb.style.cssText='display:block;margin:10px auto 0;padding:8px 16px;border:2px solid #fff;border-radius:10px;background:transparent;color:#fff;font:bold 15px sans-serif';cb.onclick=function(ev){ev.stopPropagation();offRem()};b.appendChild(cb);b.onclick=function(){localStorage.setItem(k,'1');b.remove()};document.body.appendChild(b)}catch(e){}}

/* ===== PR notice ===== */
function e1(w,r){return w*(1+r/30)}
function prCheck(id,w,r){var arr=S.sets[id]||[];if(!(w>0)||!arr.length)return 0;var bw=0,be=0;arr.forEach(function(x){if(x.w>bw)bw=x.w;var e=e1(x.w,x.r);if(e>be)be=e});if(w>bw)return 'w';if(e1(w,r)>be+0.01)return 'e';return 0}
function prBest(id){var arr=S.sets[id]||[],b=null;arr.forEach(function(x){if(!b||x.w>b.w||(x.w==b.w&&x.r>b.r))b=x});return b}
function prLine(id){var b=prBest(id);return b&&b.w>0?'<div class="hint">🏆 أفضل رقم ليك: '+b.w+' كجم × '+b.r+'</div>':''}
function prFx(id,w,r,kind){var old=document.getElementById('prfx');if(old)old.remove();var nm=(typeof EXI!='undefined'&&EXI[id])?EXI[id].ar:'';var d=document.createElement('div');d.id='prfx';d.style.cssText='position:fixed;left:12px;right:12px;top:70px;z-index:60;background:linear-gradient(135deg,#ffd400,#ff9d00);color:#000;border-radius:16px;padding:16px;text-align:center;font-weight:bold;font-size:18px;box-shadow:0 6px 24px #000a;direction:rtl';d.innerHTML='🏆 رقم قياسي جديد!<div style="font-size:15px;margin-top:6px">'+esc(nm)+': '+w+' كجم × '+r+'</div><div style="font-size:13px;margin-top:4px;font-weight:normal">'+(kind=='w'?'ده أتقل وزن رفعته للتمرين ده':'أحسن أداء ليك للتمرين ده')+'</div>';d.onclick=function(){d.remove()};document.body.appendChild(d);try{beep()}catch(e){}setTimeout(function(){if(d.parentNode)d.remove()},4500)}
/* ===== Warm-up ===== */
var WUM={
chest:['دوران الكتفين للأمام والخلف ١٥ مرة','فتح الصدر بالإيدين (Chest Openers) ١٠ مرات','ضغط حيطة خفيف ١٠ مرات','دوران المعصم ١٠ مرات'],
back:['قطة وجمل (Cat-Cow) ١٠ مرات','دوران الكتفين ١٥ مرة','تعليق على البار ٢٠ ثانية','سحب بالمطاط أو لات بول خفيف ١٢ مرة'],
shoulders:['دوران الكتفين للأمام والخلف ١٥ مرة','لف الجذع يمين وشمال ١٠ مرات','دوران الذراع بالكامل ١٠ مرات لكل ناحية','رفع الإيدين فاضي (Arm Circles) ١٥ ثانية'],
biceps:['دوران الكوع بوزن خفيف ١٢ مرة','فتح وإغلاق الكف ١٥ مرة','مرجحة الذراع الأمامية ١٠ مرات'],
triceps:['دوران الكوع ١٢ مرة','ضغط حيطة ضيق ٨ مرات','فتح الصدر والإيدين ورا ١٠ مرات'],
quads:['سكوات بوزن الجسم ١٥ مرة','لانجز خفيف ١٠ مرات لكل رجل','دوران الركبة والكاحل ١٠ مرات'],
hams:['جسر الحوض ١٢ مرة','مرجحة الرجل للأمام والخلف ١٠ مرات لكل رجل','انحناء خفيف بالظهر مستقيم ١٠ مرات'],
glutes:['جسر الحوض ١٥ مرة','سكوات بوزن الجسم ١٢ مرة','مشي بالمطاط (Monster Walk) ١٠ خطوات'],
calves:['رفع على الأصابع ١٥ مرة','دوران الكاحل ١٠ مرات لكل ناحية','نط خفيف على الأصابع ٢٠ مرة'],
abs:['لف الجذع ١٠ مرات','تمرين بطن خفيف ١٠ مرات','بلانك خفيف ٢٠ ثانية'],
cardio:['مشي سريع أو دراجة ٥ دقايق','جري خفيف في المكان دقيقة']
};
var SPWU={
football:['جري خفيف ٣ دقايق','تحريك الحوض والركبة والكاحل','عدو خفيف ٣ مرات × ٢٠ متر','تحكم في الكورة ولمس سريع دقيقة','إطالة السمانة والفخذ'],
running:['مشي سريع ٢ دقيقة','جري خفيف ٣ دقايق','دوران الكاحل والركبة','جري متدرج السرعة ٣ مرات × ٣٠ ثانية'],
swim:['مشي خفيف ٣ دقايق لحد ما جسمك يسخن','دوران الكتف الكامل ١٥ مرة لكل ذراع','دوران الجذع ١٠ مرات','إطالة الصدر والضهر ٣٠ ثانية','سباحة خفيفة ١٠٠ متر'],
box:['نط الحبل دقيقة','تحريك الكتفين والخصر','ظل ملاكمة خفيف دقيقة','دوران المعصم ولف الكتف'],
bike:['٥ دقايق على الدراجة بجهد خفيف','دوران الورك والركبة','إطالة الفخذ الأمامي والخلفي'],
basket:['جري خفيف ٣ دقايق','نط عمودي ١٠ مرات','تحريك الكاحل والركبة','تمرير الكورة دقيقة'],
volley:['جري خفيف دقيقتين','دوران الكتفين والذراعين','نط خفيف ١٠ مرات','تحريك المعصم والأصابع'],
tt:['تحريك المعصم والكتف','جري خفيف دقيقة','تحريك الجذع يمين وشمال'],
tennis:['جري خفيف ٣ دقايق','دوران الكتف الكامل ١٥ مرة','دوران الجذع والخصر','تحريك المعصم والكوع'],
martial:['نط الحبل دقيقة','تحريك الرقبة والكتفين','سكوات خفيف ١٠ مرات','رفع الركبة ١٥ مرة'],
yoga:['تنفس عميق دقيقة','تحريك الرقبة والكتفين','قطة وجمل ٨ مرات','إطالة الورك ٣٠ ثانية'],
calis:['جري خفيف دقيقتين','دوران الكتفين والكوع','سكوات بوزن الجسم ١٠ مرات','ضغط خفيف ٨ مرات']
};
function rnd25(x){return Math.max(0,Math.round(x/2.5)*2.5)}
function dayMuscles(d){var seen={},out=[];d.items.forEach(function(it){if(it.m=='sport'||it.m=='cardio'||!WUM[it.m])return;if(!seen[it.m]){seen[it.m]=1;out.push(it.m)}});return out}
function sportKey(d){for(var k in SPORTS)if(d.name.indexOf(SPORTS[k].n)>=0)return k;return ''}
function warmUp(di){var d=S.plan.days[di],sp=[],lbl='';
 var gen=['٥ دقايق مشي سريع أو دراجة خفيفة لحد ما جسمك يسخن'];
 if(d.type=='sport'){var k=sportKey(d);gen=[];sp=(SPWU[k]||['تحريك كل المفاصل ٣ دقايق','جري خفيف في المكان دقيقة']).slice()}
 else{var ms=dayMuscles(d);var hasCardio=d.items.some(function(it){return it.m=='cardio'});
  if(ms.length){ms.forEach(function(m){sp=sp.concat(WUM[m].slice(0,2))});lbl='العضلات النهارده: '+ms.map(function(m){return MUSCLES[m]}).join(' • ')}
  else if(hasCardio){sp=['جري خفيف في المكان دقيقة','تحريك المفاصل كلها ٣ دقايق']}
  else{sp=['حركات مرونة للمفاصل كلها ٣ دقايق','١٠ سكوات بوزن الجسم','١٠ ضغط خفيف']}}
 var _u={};sp=sp.filter(function(t){if(_u[t])return false;_u[t]=1;return true}).slice(0,8);
 var h='<h3>🔥 إحماء: '+esc(d.name)+'</h3>'+(lbl?'<div class="hint">'+esc(lbl)+'</div>':'')+'<div class="hint">علّم على كل خطوة لما تخلصها</div>';
 gen.concat(sp).forEach(function(t,i){h+='<label class="wu" style="display:flex;gap:10px;align-items:center;padding:8px 0;font-size:15px"><input type="checkbox" style="width:22px;height:22px"><span>'+t+'</span></label>'});
 var first=null;d.items.forEach(function(it){if(!first&&it.id&&it.m!='cardio'&&it.m!='sport'&&String(it.reps).indexOf('ثانية')<0)first=it});
 if(first){var b=prBest(first.id),arr=S.sets[first.id]||[],lw=arr.length?arr[arr.length-1].w:0,w0=lw||(b?b.w:0);
  h+='<div class="card" style="margin-top:8px"><b>مجموعات تسخين لأول تمرين: '+esc(first.ar)+'</b>';
  if(w0>0)h+='<div class="hint">على حسب آخر وزن ليك ('+w0+' كجم)</div><label class="wu" style="display:flex;gap:10px;align-items:center;padding:6px 0"><input type="checkbox" style="width:22px;height:22px"><span>'+rnd25(w0*.4)+' كجم × ١٠ مرات (خفيفة)</span></label><label class="wu" style="display:flex;gap:10px;align-items:center;padding:6px 0"><input type="checkbox" style="width:22px;height:22px"><span>'+rnd25(w0*.6)+' كجم × ٦ مرات</span></label><label class="wu" style="display:flex;gap:10px;align-items:center;padding:6px 0"><input type="checkbox" style="width:22px;height:22px"><span>'+rnd25(w0*.8)+' كجم × ٣ مرات</span></label><div class="hint">راحة ٣٠ ثانية بين المجموعات، وبعدها ابدأ مجموعاتك الحقيقية.</div>';
  else h+='<div class="hint">لما تسجل وزن التمرين ده أول مرة هحسبلك مجموعات التسخين (٤٠٪ ثم ٦٠٪ ثم ٨٠٪ من وزنك). لحد وقتها: ابدأ بمجموعة خفيفة جداً ١٠-١٢ تكرار.</div>';
  h+='</div>'}
 h+='<button class="big" style="margin-top:10px" onclick="closeModal()">خلصت الإحماء، يلا نبدأ 💪</button>';modal(h)}
/* ===== Backup ===== */
function backupCard(){return '<h2>نسخة احتياطية</h2><div class="card"><div class="hint">احفظ كل بياناتك (الجدول، الأوزان، السجل، القياسات) في ملف، وارجعها لو غيرت الموبايل أو مسحت التطبيق.</div><button class="big" onclick="expBackup()">💾 احفظ نسخة احتياطية</button><button class="sec" onclick="shareBackup()">📤 ابعت النسخة (واتساب / درايف)</button><button class="sec" onclick="impBackup()">📥 استرجع من ملف</button><button class="sec" onclick="pasteBackup()">📋 استرجع من نص منسوخ</button><input id="bk_f" type="file" accept=".json,application/json,text/plain,*/*" style="display:none" onchange="impFile(this)"></div>'}
function bkData(){readMe();save();return JSON.stringify({app:'weider-gym',v:1,at:new Date().toISOString(),data:S})}
function bkName(){return 'weider-gym-backup-'+today()+'.json'}
function expBackup(){var j=bkData();
 if(window.Android&&Android.saveBackup){var r=Android.saveBackup(bkName(),j);toast(r=='ok'?'اتحفظت في مجلد التحميلات (Downloads) ✅':'اتحفظت: '+r);return}
 try{var f=new File([j],bkName(),{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'نسخة Weider gym'}).catch(function(){});return}}catch(e){}
 var blob=new Blob([j],{type:'application/json'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=bkName();document.body.appendChild(a);a.click();setTimeout(function(){document.body.removeChild(a)},500);toast('اتحفظت ✅')}
function shareBackup(){var j=bkData();
 if(window.Android&&Android.shareText){Android.shareText(j);return}
 if(navigator.share){navigator.share({title:'نسخة Weider gym',text:j}).catch(function(){});return}
 if(navigator.clipboard){navigator.clipboard.writeText(j).then(function(){toast('اتنسخت. الصقها في رسالة لنفسك')});return}
 toast('المتصفح مش بيدعم المشاركة')}
function impBackup(){var e=$('bk_f');if(e)e.click()}
function impFile(inp){var f=inp.files&&inp.files[0];if(!f)return;var rd=new FileReader();rd.onload=function(){askImport(String(rd.result))};rd.onerror=function(){toast('معرفتش أقرا الملف')};rd.readAsText(f);inp.value=''}
function pasteBackup(){modal('<h3>📋 الصق النسخة</h3><textarea id="bk_t" rows="6" placeholder="الصق النص هنا"></textarea><button class="big" style="margin-top:8px" onclick="askImport($(\'bk_t\').value)">كمّل</button><button class="sec" onclick="closeModal()">إلغاء</button>')}
var BKP=null;
function askImport(t){var o;try{o=JSON.parse(t)}catch(e){toast('الملف ده مش نسخة احتياطية صح');return}var d=o&&o.data?o.data:o;if(!d||!d.p||!d.set){toast('الملف ده مش نسخة احتياطية من التطبيق');return}BKP=d;var ns=0;for(var k in (d.sets||{}))ns+=d.sets[k].length;
 modal('<h3>📥 استرجاع النسخة</h3><div class="hint">النسخة فيها: '+(d.logs?d.logs.length:0)+' تمرين متسجل، '+ns+' مجموعة، '+(d.weights?d.weights.length:0)+' وزن. بياناتك الحالية هتتستبدل بيها.</div><button class="big" onclick="doImport()">أيوه استرجع</button><button class="sec" onclick="closeModal()">إلغاء</button>')}
function doImport(){if(!BKP)return;try{var cur=localStorage.getItem('gymapp1');if(cur)localStorage.setItem('gymapp1_prev',cur);localStorage.setItem('gymapp1',JSON.stringify(BKP));S=load();applyTheme();closeModal();pushRem();go('me');toast('اتسترجعت البيانات ✅')}catch(e){toast('حصل خطأ في الاسترجاع')}BKP=null}

/* ===== update notice ===== */
var APPV=23,VURL='https://mahmoud990mh-alt.github.io/weider-gym/version.json',APPN='1.7.6',UPDM=0;
var VAPIDPUB='BKqbnEf1_HEf_wApJLP5YO9iFCcHcGJANqBpKvzrSkJzK4T7JvOZfWpcfgr0L6UPxPebf4OUgT_CjY5wANe_4qE',PUSHURL='https://weider-push.mahmoud990mh.workers.dev';
function chkUpd(m){if(m)UPDM=1;
 if(window.Android&&Android.checkUpdate){try{Android.checkUpdate();return}catch(e){}}
 try{if(navigator.onLine===false){if(m){toast('محتاج نت عشان أتحقق من التحديث')}UPDM=0;return}
  var c=window.AbortController?new AbortController():null,t=setTimeout(function(){try{c&&c.abort()}catch(e){}},8000);
  fetch(VURL+'?t='+Date.now(),{cache:'no-store',signal:c?c.signal:undefined}).then(function(r){return r.ok?r.json():null}).then(function(j){clearTimeout(t);onUpdResult(j?JSON.stringify(j):'')}).catch(function(){clearTimeout(t);onUpdResult('')})}catch(e){onUpdResult('')}}
function onUpdResult(raw){var j=null;try{j=JSON.parse(String(raw||''))}catch(e){}
 if(!j||!j.v){updSave(0,'');if(UPDM)toast('مش عارف أوصل للسيرفر، جرب تاني بعد شوية');UPDM=0;return}
 updSave(1,j.v);
 if(Number(j.v)>APPV){showUpd(j,UPDM)}else if(UPDM){toast('أنت على آخر إصدار ('+APPN+') ✅')}
 UPDM=0}
function updSave(ok,v){try{localStorage.setItem('updlast',JSON.stringify({t:Date.now(),ok:ok,v:String(v||'')}))}catch(e){}}
function updLast(){try{var l=JSON.parse(localStorage.getItem('updlast')||'null');return (l&&l.t)?l:null}catch(e){return null}}
window.onUpdResult=onUpdResult;
function updManual(){toast('بتحقق من التحديث...');chkUpd(1)}
function verCard(){var l=updLast(),ln='لسه محصلش فحص';if(l){var d=new Date(l.t),hh=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);ln=l.ok?('آخر فحص '+hh+' — أحدث نسخة '+l.v+' ✅'):('آخر فحص '+hh+' — مفيش اتصال بالسيرفر ⚠️')}return '<div class="card"><div style="display:flex;align-items:center;gap:10px"><div style="flex:1"><b style="font-size:14px">الإصدار '+APPN+'</b><div class="hint" style="margin:2px 0 0">'+esc(ln)+'</div></div><button class="sec" style="width:auto;margin:0;padding:10px 14px" onclick="updManual()">🔄 تحقق</button></div></div>'}
function showUpd(j,force){try{if(document.getElementById('updb'))return;if(!force&&localStorage.getItem('updx')==String(j.v))return;var d=document.createElement('div');d.id='updb';d.style.cssText='position:fixed;left:10px;right:10px;bottom:84px;z-index:70;background:#1b5fd1;color:#fff;border-radius:14px;padding:12px;direction:rtl;box-shadow:0 4px 18px #000a;font-size:15px';var android=!!window.Android;d.innerHTML='<b>🔔 في تحديث جديد'+(j.name?' ('+esc(String(j.name))+')':'')+'</b><div style="font-size:13px;margin:4px 0 8px">'+(android?'نزّله وثبّته فوق النسخة اللي عندك وبياناتك هتفضل زي ما هي.':'اضغط تحديث عشان تاخد آخر نسخة.'+(isIOS()?'<br>لو الشكل متغيرش: اقفل التطبيق خالص (اسحبه من شاشة التطبيقات المفتوحة) وافتحه تاني. ولو لسه، خد نسخة احتياطية من بياناتي الأول، وبعدها احذفه من الشاشة الرئيسية وضيفه تاني.':''))+'</div><div style="display:flex;gap:8px"><button id="updgo" style="flex:2;padding:10px;border:0;border-radius:10px;background:#fff;color:#1b5fd1;font-weight:bold">'+(android?'⬇️ حمّل التحديث':'🔄 حدّث')+'</button><button id="updno" style="flex:1;padding:10px;border:1px solid #fff;border-radius:10px;background:transparent;color:#fff">بعدين</button></div>';document.body.appendChild(d);document.getElementById('updno').onclick=function(){try{localStorage.setItem('updx',String(j.v))}catch(e){}d.remove()};document.getElementById('updgo').onclick=function(){if(android){if(Android.openUrl&&j.apk)Android.openUrl(j.apk)}else{var done=function(){location.reload()};try{(window.caches?caches.keys().then(function(k){return Promise.all(k.map(function(x){return caches.delete(x)}))}):Promise.resolve()).then(done,done)}catch(e){done()}}}}catch(e){}}
window.onload=function(){S=load();applyTheme();pushRem();try{pubSub()}catch(e){}go(S.plan?'plan':'me');remBanner();setTimeout(chkUpd,1500)};document.addEventListener('visibilitychange',function(){if(!document.hidden){remBanner();if(!document.getElementById('updb'))setTimeout(function(){chkUpd()},900)}});
