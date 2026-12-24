// Mobile menu
document.querySelectorAll('.hamburger').forEach(function(h){h.addEventListener('click',function(){
  [h,document.querySelector('.MainMenu'),document.querySelector('.pbMenu.second')].forEach(function(e){e&&e.classList.toggle('open')})})});
// Contact form: Send opens Gmail (computer) or the mail app (phone) with the message filled in
document.querySelectorAll('form.Form').forEach(function(f){
  var name=f.querySelector('.InputText'),mail=f.querySelector('.InputEmail'),msg=f.querySelector('.InputTextArea'),btn=f.querySelector('.Button a');
  function send(e){e.preventDefault();
    if(!msg.value.trim()){msg.focus();return}
    var to='trangnguyenminh00@gmail.com',su=encodeURIComponent('Portfolio: '+(name.value.trim()||'New message')),
      body=encodeURIComponent(msg.value.trim()+'\n\n'+name.value.trim()+'\n'+mail.value.trim());
    // phones and tablets: mail app; computers: Gmail in a new tab (many have no mail app set up)
    var url='https://mail.google.com/mail/?view=cm&fs=1&to='+to+'&su='+su+'&body='+body;
    if(matchMedia('(pointer: coarse)').matches||!window.open(url,'_blank'))location.href='mailto:'+to+'?subject='+su+'&body='+body}
  f.addEventListener('submit',send);
  btn.setAttribute('role','button');btn.tabIndex=0;btn.style.cursor='pointer';
  btn.addEventListener('click',send);
  btn.addEventListener('keydown',function(e){if(e.key==='Enter')send(e)});
});
