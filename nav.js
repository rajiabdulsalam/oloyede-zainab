function toggleNav() {
  document.getElementById('burger').classList.toggle('open');
  document.getElementById('mobileNav').classList.toggle('open');
}
 
document.addEventListener('click', function(e) {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('mobileNav');
  if (!burger.contains(e.target) && !nav.contains(e.target)) {
    burger.classList.remove('open');
    nav.classList.remove('open');
  }
});
 