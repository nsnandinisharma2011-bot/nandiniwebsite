document.querySelectorAll('.topbar .menu a').forEach(a=>a.addEventListener('click',()=>{a.closest('details').open=false;}));
document.querySelector('[data-back-to-top]').addEventListener('click', event => {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelector('.wordmark').focus({preventScroll:true});
  window.scrollTo({top:0, behavior:reduceMotion ? 'instant' : 'smooth'});
});
