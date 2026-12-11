export {};
const toc = document.querySelector<HTMLDetailsElement>('.post-toc');
const mobile = window.matchMedia('(max-width: 1199px)');
const setTocLayout = () => { if (toc) toc.open = !mobile.matches; };
setTocLayout();
mobile.addEventListener('change', setTocLayout);
const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-toc-link]')];
const sections = links.map(link => document.getElementById(decodeURIComponent(link.hash.slice(1)))).filter((node): node is HTMLElement => !!node);
let scheduled = false;
function updateCurrentSection() {
  let current = sections[0];
  for (const section of sections) { if (section.getBoundingClientRect().top <= 180) current = section; }
  links.forEach(link => { if (current && link.hash === `#${current.id}`) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
  document.querySelector('.post-back-top')?.classList.toggle('is-visible', window.scrollY > 800);
  scheduled = false;
}
window.addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(updateCurrentSection); } }, { passive: true });
updateCurrentSection();
links.forEach(link => link.addEventListener('click', () => { if (mobile.matches && toc) toc.open = false; }));
const copyButton = document.querySelector<HTMLButtonElement>('[data-copy-post]');
const copyStatus = document.querySelector<HTMLElement>('.post-copy-status');
if (copyButton && navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      // Use the current origin so local review links remain usable before launch.
      await navigator.clipboard.writeText(window.location.origin + window.location.pathname);
      if (copyStatus) copyStatus.textContent = 'Link copied';
    } catch { if (copyStatus) copyStatus.textContent = 'Please copy the address from your browser.'; }
  });
}
