(() => {
  const cards = document.querySelectorAll('.lanes article,.submit-card');
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:420,easing:'cubic-bezier(.2,.7,.2,1)',fill:'both'});
        observer.unobserve(entry.target);
      }
    }
  }, {threshold:.12}) : null;
  if (observer && !matchMedia('(prefers-reduced-motion: reduce)').matches) cards.forEach(card => observer.observe(card));
})();