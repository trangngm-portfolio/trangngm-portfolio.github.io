// Mobile menu
document.querySelectorAll('.hamburger').forEach(function(h){h.addEventListener('click',function(){
  [h,document.querySelector('.MainMenu'),document.querySelector('.pbMenu.second')].forEach(function(e){e&&e.classList.toggle('open')})})});
// Contact form: not connected yet (needs a form service)
document.querySelectorAll('form.Form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault()})});
