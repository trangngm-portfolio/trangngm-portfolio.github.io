// Mobile menu
document.querySelectorAll('.hamburger').forEach(function(h){h.addEventListener('click',function(){
  [h,document.querySelector('.MainMenu'),document.querySelector('.pbMenu.second')].forEach(function(e){e&&e.classList.toggle('open')})})});
// Contact form: sends straight from the page through FormSubmit (formsubmit.co), which emails the message
document.querySelectorAll('form.Form').forEach(function(f){
  var TO='trangnguyenminh00@gmail.com';
  var name=f.querySelector('.InputText'),mail=f.querySelector('.InputEmail'),msg=f.querySelector('.InputTextArea'),btn=f.querySelector('.Button a');
  var note=document.createElement('p'),busy=false,label=btn.textContent;
  note.setAttribute('role','status');note.style.cssText='width:100%;margin-top:1em;font-size:.85em;line-height:1.5;text-align:left';f.appendChild(note);
  function say(t,bad){note.textContent=t;note.style.color=bad?'rgb(148,11,11)':'inherit'}
  function send(e){e.preventDefault();if(busy)return;
    if(!name.value.trim()){say('Please enter your name.',true);name.focus();return}
    if(!mail.value.trim()||!mail.checkValidity()){say('Please enter a valid email.',true);mail.focus();return}
    if(!msg.value.trim()){say('Please write a message.',true);msg.focus();return}
    busy=true;btn.textContent='Sending...';say('');
    fetch('https://formsubmit.co/ajax/'+TO,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({name:name.value.trim(),email:mail.value.trim(),message:msg.value.trim(),_subject:'Portfolio: '+name.value.trim(),_template:'table'})})
    .then(function(r){return r.json()}).then(function(d){
      if(String(d.success)!=='true')throw new Error(d.message||'failed');
      f.reset();say('Thank you! Your message has been sent.')})
    .catch(function(x){say(/activat/i.test(x.message)?'This form is waiting for activation. Your message was not delivered yet.':'Could not send your message. Please email '+TO+' instead.',true)})
    .then(function(){busy=false;btn.textContent=label})}
  f.noValidate=true;f.addEventListener('submit',send);
  btn.setAttribute('role','button');btn.tabIndex=0;btn.style.cursor='pointer';
  btn.addEventListener('click',send);
  btn.addEventListener('keydown',function(e){if(e.key==='Enter')send(e)});
});
