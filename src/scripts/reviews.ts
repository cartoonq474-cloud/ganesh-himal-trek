document.querySelectorAll<HTMLElement>('[data-reviews]').forEach(root => {
  const refreshers: (() => void)[] = [];
  root.querySelectorAll<HTMLElement>('[data-review-tabs]').forEach(tablist => {
    const tabs = Array.from(tablist.querySelectorAll<HTMLAnchorElement>('a'));
    const panels = tabs.map(tab => root.querySelector<HTMLElement>(tab.hash)!);
    tablist.setAttribute('role', 'tablist');
    const select = (index: number, focus = false) => {
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        panels[i].hidden = i !== index;
      });
      if (focus) tabs[index].focus({ preventScroll: true });
      requestAnimationFrame(() => refreshers.forEach(refresh => refresh()));
    };
    tabs.forEach((tab, index) => {
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panels[index].id);
      panels[index].setAttribute('role', 'tabpanel');
      panels[index].setAttribute('aria-labelledby', tab.id);
      panels[index].tabIndex = 0;
      tab.addEventListener('click', event => { event.preventDefault(); select(index); });
      tab.addEventListener('keydown', event => {
        let next = index;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault(); select(next, true);
      });
    });
    select(0);
  });
  root.classList.add('reviews-enhanced');

  root.querySelectorAll<HTMLElement>('[data-review-rail]').forEach(rail => {
    const controls = root.querySelector<HTMLElement>(`[data-rail-controls="${rail.id}"]`)!;
    const previous = controls.querySelector<HTMLButtonElement>('[data-direction="-1"]')!;
    const next = controls.querySelector<HTMLButtonElement>('[data-direction="1"]')!;
    const status = controls.querySelector<HTMLElement>('[data-rail-status]')!;
    const cards = Array.from(rail.children) as HTMLElement[];
    const update = () => {
      if (!rail.clientWidth) return;
      const max = rail.scrollWidth - rail.clientWidth;
      controls.hidden = max < 2;
      previous.disabled = rail.scrollLeft < 2;
      next.disabled = rail.scrollLeft >= max - 2;
      const railBox = rail.getBoundingClientRect();
      const visible = cards.map((card, i) => ({ box: card.getBoundingClientRect(), i })).filter(({ box }) => box.left >= railBox.left - 2 && box.right <= railBox.right + 2);
      const first = visible[0]?.i ?? 0;
      const last = visible.at(-1)?.i ?? first;
      status.textContent = `${first + 1}${last > first ? '–' + (last + 1) : ''} / ${cards.length}`;
    };
    controls.querySelectorAll<HTMLButtonElement>('button').forEach(button => {
      button.setAttribute('aria-controls', rail.id);
      button.addEventListener('click', () => rail.scrollBy({ left: Number(button.dataset.direction) * (cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap)), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }));
    });
    rail.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(rail);
    refreshers.push(update);
    update();
  });

  const dialog = root.querySelector<HTMLDialogElement>('dialog')!;
  const body = dialog.querySelector<HTMLElement>('[data-review-dialog-body]')!;
  let opener: HTMLButtonElement | null = null;
  let previousOverflow = '';
  root.querySelectorAll<HTMLButtonElement>('[data-review-video]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => {
      const template = root.querySelector<HTMLTemplateElement>(`template[data-review-video-template="${button.dataset.reviewVideo}"]`)!;
      opener = button;
      body.replaceChildren(template.content.cloneNode(true));
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      dialog.showModal();
    });
  });
  dialog.querySelector('[data-review-close]')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('button, a[href], video[controls], summary, [tabindex="0"]')).filter(element => element.getClientRects().length > 0);
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  });
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => {
    body.querySelector('video')?.pause();
    body.replaceChildren();
    document.body.style.overflow = previousOverflow;
    opener?.focus({ preventScroll: true });
  });
});
