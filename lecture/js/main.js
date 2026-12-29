/* 화면 동작: 회사정보 채우기, 가격표 출력, 위로 가기 버튼 */
fillSite();
document.getElementById("plist").innerHTML = PRICING.items.map(function(it,i){
  return '<div class="prow"><span class="no en">0'+(i+1)+'</span><h3>'+it.title+'</h3><p>'+it.desc+'<span>'+it.points.join(' · ')+'</span></p><div class="amt en">'+formatPrice(it.price)+'<small>/ '+it.unit+'</small></div><a class="go" href="#contact">→</a></div>';
}).join('');
document.getElementById("pnote").textContent = "※ " + PRICING.note;
document.getElementById("pupd").textContent = PRICING.updated;
(function(){var b=document.querySelector('.to-top');
function t(){b.classList.toggle('show',window.scrollY>600)}
window.addEventListener('scroll',t,{passive:true});t();
b.addEventListener('click',function(e){e.preventDefault();var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;window.scrollTo({top:0,behavior:r?'auto':'smooth'});});})();
/* 상담 폼: 입력 확인 후 Web3Forms로 전송합니다. (https://docs.web3forms.com) */
(function(){
  var form=document.getElementById('contact-form'); if(!form) return;
  var btn=form.querySelector('button[type=submit]'), msg=document.getElementById('form-msg');
  var btnText=btn.textContent;
  form.elements.access_key.value=window.SITE.web3formsKey;
  var sel=document.getElementById('f-ppt'), date=document.getElementById('f-date');
  function selColor(){sel.classList.toggle('empty',!sel.value); date.classList.toggle('empty',!date.value);}
  sel.addEventListener('change',selColor); date.addEventListener('input',selColor); selColor();
  function setErr(id,text){
    var box=document.getElementById('err-'+id), field=document.getElementById('f-'+id);
    box.textContent=text; box.hidden=!text;
    if(field) field.setAttribute('aria-invalid', text?'true':'false');
    return !text;
  }
  function v(id){return document.getElementById('f-'+id).value.trim()}
  function validate(){
    var ok=[], first=null;
    function check(id,text){var good=setErr(id,text); if(!good&&!first) first=id; ok.push(good);}
    check('name', v('name')?'':'신청자명을 입력해 주세요.');
    check('phone', /^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(v('phone').replace(/\s/g,''))?'':'연락처를 010-0000-0000 형식으로 입력해 주세요.');
    check('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))?'':'이메일 주소를 확인해 주세요. 예: name@example.com');
    check('agree', document.getElementById('f-agree').checked?'':'개인정보 수집·이용에 동의해 주셔야 신청할 수 있습니다.');
    if(first) document.getElementById('f-'+first).focus();
    return !first;
  }
  function show(text,fail){msg.textContent=text; msg.hidden=false; msg.classList.toggle('fail',!!fail);}
  /* 접수 완료 레이어: 5분 동안 폼 위를 덮습니다. 새로고침해도 같은 브라우저에서는 남은 시간만큼 유지됩니다. */
  var LOCK_MS=5*60*1000, LOCK_KEY='rostraFormLockUntil', lockBox=document.getElementById('form-lock'), lockTimer;
  function setControls(off){Array.prototype.forEach.call(form.elements,function(el){if(el.type!=='hidden') el.disabled=off;});}
  function unlock(){lockBox.hidden=true; setControls(false); try{localStorage.removeItem(LOCK_KEY)}catch(_){} }
  function lock(until, fresh){
    var left=until-Date.now(); if(left<=0){unlock(); return;}
    try{localStorage.setItem(LOCK_KEY,String(until))}catch(_){}
    lockBox.hidden=false; setControls(true);
    if(fresh){var bx=lockBox.querySelector('.lock-box'); bx.focus({preventScroll:true}); bx.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
    clearTimeout(lockTimer); lockTimer=setTimeout(unlock,left);
  }
  try{var saved=+localStorage.getItem(LOCK_KEY); if(saved) lock(saved,false);}catch(_){}
  form.addEventListener('submit',function(e){
    e.preventDefault(); msg.hidden=true;
    if(!validate()) return;
    var data={}; new FormData(form).forEach(function(val,key){data[key]=typeof val==='string'?val.trim():val;});
    data.subject='[상담 신청] '+data.name+(data.organization?' / '+data.organization:'');
    btn.disabled=true; btn.textContent='보내는 중…';
    fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
      .then(function(r){return r.json().then(function(j){if(!r.ok||!j.success) throw new Error(j.message||r.status); return j;});})
      .then(function(){form.reset(); selColor(); lock(Date.now()+LOCK_MS, true);})
      .catch(function(err){console.error(err); show('전송에 실패했습니다. 잠시 후 다시 시도하시거나 전화·이메일로 문의해 주세요.',true);})
      .then(function(){btn.textContent=btnText; if(lockBox.hidden) btn.disabled=false;});
  });
})();
