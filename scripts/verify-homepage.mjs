// Build-output and client-script unit checks. No browser or external messages.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

const root = path.resolve(import.meta.dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const routes = JSON.parse(read('src/data/url-map.json')).pages;
const htmlFor = route => read('dist/' + route.slice(1) + 'index.html');
const titles = new Set();
const allAssets = new Set();
for (const route of routes) {
  const html = htmlFor(route);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert(title && !titles.has(title), `Unique title: ${route}`);
  titles.add(title);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `One H1: ${route}`);
  assert.match(html, /name="description" content="[^"]+"/, `Description: ${route}`);
  assert.match(html, /name="robots" content="noindex, nofollow"/, `Preview indexing guard: ${route}`);
  assert(html.includes(`href="https://ganeshhimaltrek.com${route}"`), `Canonical: ${route}`);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size, `No duplicate IDs: ${route}`);
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const href = match[1];
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    const url = new URL(href, 'https://ganeshhimaltrek.com' + route);
    const file = path.join(root, 'dist', url.pathname, url.pathname.endsWith('/') ? 'index.html' : '');
    assert(fs.existsSync(file), `Local target exists: ${route} -> ${href}`);
    if (url.hash) assert(fs.readFileSync(file, 'utf8').includes(`id="${url.hash.slice(1)}"`), `Anchor exists: ${href}`);
    if (url.pathname.startsWith('/_astro/')) allAssets.add(url.pathname);
  }
  for (const img of html.matchAll(/<img\b[^>]*>/g)) {
    assert.match(img[0], /\balt(?:="[^"]*")?(?=\s|>)/, 'Image has alt attribute (empty decorative alt may be minimized)');
    assert.match(img[0], /\bwidth="\d+"/, 'Image width prevents layout shift');
    assert.match(img[0], /\bheight="\d+"/, 'Image height prevents layout shift');
    for (const item of (img[0].match(/srcset="([^"]+)"/)?.[1] || '').split(',')) {
      const imagePath = item.trim().split(' ')[0];
      if (!imagePath) continue;
      assert(fs.existsSync(path.join(root, 'dist', imagePath)), `Responsive image exists: ${imagePath}`);
      allAssets.add(imagePath);
    }
  }
}
const home = htmlFor('/');
assert.match(home, /class="home-page"/);
assert.match(home, /fetchpriority="high"/);
assert.match(home, /Everest-region/);
const dayCards = [...home.matchAll(/<details class="trip-day" id="day-(\d+)"[\s\S]*?<\/details>/g)];
assert.equal(dayCards.length, 18);
assert.deepEqual(dayCards.map(match => Number(match[1])), Array.from({length:18},(_,i)=>i+1));
for (const [,day] of dayCards) assert(home.includes(`Day ${day}:`), `Day ${day} has a heading`);
for (const [card] of dayCards) {
  assert.equal([...card.matchAll(/data-lightbox-photo/g)].length, 4, 'Four preview photos per day');
  assert.match(card, /class="trip-day-facts"/);
  assert.match(card, /class="trip-day-stay"/);
  assert.match(card, /Temporary Everest-region photos/);
}
assert.match(home, /\$1,455/);
assert.match(home, /From · USD/);
assert.match(home, /18-day trip/);
assert(!home.includes('home-stage'), 'Old five-stage outline removed');
assert(!home.includes('Visit Himalaya'), 'Original descriptions use our own brand');
assert.equal([...home.matchAll(/class="home-route-card"/g)].length, 3);
assert.equal([...home.matchAll(/<form\b/g)].length, 1);
assert(!/<form[^>]+action=/.test(home), 'No delivery endpoint added');
for (const route of routes.slice(1).filter(route=>route!=='/ruby-valley-trek/')) assert(!htmlFor(route).includes('class="home-page"'), 'Unchanged inner-page layouts preserved');
const ruby = htmlFor('/ruby-valley-trek/');
const rubyReasons = ruby.match(/<section id="why-us"[\s\S]*?<\/section>/)?.[0];
assert(rubyReasons, 'Ruby Valley includes the why-us section');
assert.match(rubyReasons, /Why plan your trek with us\?/);
assert.equal([...rubyReasons.matchAll(/<article\b/g)].length, 6, 'Ruby Valley includes six planning reasons');
assert.match(ruby,/class="home-page"/);
assert.deepEqual([...ruby.matchAll(/<details class="trip-day" id="day-(\d+)"/g)].map(match=>Number(match[1])),[1,2,3,4,5,6,7]);
assert.equal([...ruby.matchAll(/<a\b[^>]*data-lightbox-photo/g)].length,28);
assert.match(ruby,/Request a quote/);
assert.match(ruby,/7-day trip/);
assert(!ruby.includes('$1,455'),'Base-camp price must not leak into Ruby Valley');
assert(!/Discovery World|TripAdvisor|2407|865\+|99%|Paul Gurung/.test(ruby),'No competitor identity, testimonials or unverified review claims');
assert.match(ruby,/<option value="ruby-valley" selected/,'Ruby Valley planner defaults to the right trek');
assert(!/<a href="\/" aria-current="page"/.test(ruby),'Home is not marked current on Ruby Valley');
const oldRuby = htmlFor('/routes/ruby-valley/');
assert.match(oldRuby,/http-equiv="refresh" content="0;url=\/ruby-valley-trek\/"/);
assert.match(oldRuby,/rel="canonical" href="https:\/\/ganeshhimaltrek.com\/ruby-valley-trek\/"/);
for(const route of routes) assert(!htmlFor(route).includes('href="/routes/ruby-valley/'),'All active links use the flat URL');

class Element {
  hidden = false;
  events = {};
  attributes = {};
  classes = new Set();
  constructor(values = {}) { Object.assign(this, values); }
  addEventListener(type, callback) { (this.events[type] ||= []).push(callback); }
  fire(type, extra = {}) { for (const callback of this.events[type] || []) callback({ preventDefault() {}, ...extra }); }
  setAttribute(key, value) { this.attributes[key] = value; }
  getAttribute(key) { return this.attributes[key]; }
  focus() { this.focused = true; }
  setCustomValidity(message) { this.validityMessage = message; }
  classList = { add: name => this.classes.add(name), toggle: (name, enabled) => enabled ? this.classes.add(name) : this.classes.delete(name), remove: name => this.classes.delete(name) };
}
function runScript(file, globals) {
  const source = read(file).match(/<script>([\s\S]*?)<\/script>/)?.[1];
  assert(source, `Client script exists: ${file}`);
  const compiled = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } }).outputText;
  vm.runInNewContext(compiled, globals, { timeout: 2000 });
}
const menu = new Element();
menu.setAttribute('aria-expanded', 'false');
const navLinks = [new Element(), new Element()];
const nav = new Element({ querySelectorAll: () => navLinks });
const summaries = [new Element(), new Element()];
const dropdowns = summaries.map(summary => new Element({ open: false, querySelector: () => summary }));
const keyboard = new Element();
runScript('src/components/Header.astro', {
  document: { querySelector: selector => selector === '.trek-menu-toggle' ? menu : nav, querySelectorAll: () => dropdowns, addEventListener: keyboard.addEventListener.bind(keyboard) },
  window: { matchMedia: () => new Element() },
});
menu.fire('click'); assert.equal(menu.getAttribute('aria-expanded'), 'true'); assert(nav.classes.has('is-open'));
keyboard.fire('keydown', { key: 'Escape' }); assert.equal(menu.getAttribute('aria-expanded'), 'false'); assert(menu.focused);
menu.fire('click'); navLinks[0].fire('click'); assert.equal(menu.getAttribute('aria-expanded'), 'false');
dropdowns[0].open = true; dropdowns[0].fire('toggle');
dropdowns[1].open = true; dropdowns[1].fire('toggle');
assert.equal(dropdowns[0].open, false, 'Opening another dropdown closes the first');
keyboard.fire('keydown', { key: 'Escape' });
assert.equal(dropdowns[1].open, false); assert(summaries[1].focused, 'Escape restores focus to dropdown summary');
menu.fire('click'); dropdowns[0].open = true; navLinks[0].fire('click');
assert.equal(dropdowns[0].open, false, 'Navigation closes dropdowns');
for (const route of routes) {
  const html = htmlFor(route);
  assert.equal([...html.matchAll(/id="trek-navigation"/g)].length, 1, 'One shared navigation on ' + route);
  const header = html.slice(html.indexOf('class="trek-topbar"'), html.indexOf('</header>'));
  for (const label of ['Fixed departures', 'Group booking', 'Find us']) {
    assert(new RegExp('<a href="/contact-us/"[^>]*>[\\s\\S]*?' + label + '</a>').test(header), label + ' uses contact page');
  }
}
const expand = new Element({ hidden: true });
const stages = Array.from({length:18},()=>new Element({open:false}));
const dialog = new Element({open:false});
dialog.showModal = () => { dialog.open = true; };
dialog.close = () => { dialog.open = false; dialog.fire('close'); };
const photoImage = new Element(), photoTitle = new Element(), counter = new Element();
const close = new Element(), previous = new Element(), next = new Element(), docRoot = new Element();
const photos = Array.from({length:8},(_,i)=>new Element({href:`/photo-${i}.webp`,dataset:{day:i<4?'1':'2',photoAlt:`Photo ${i}`,photoWidth:'1440',photoHeight:'1080'}}));
const itineraryElements = {'#expand-itinerary':expand,'#itinerary-lightbox':dialog,'#lightbox-image':photoImage,'#lightbox-title':photoTitle,'#lightbox-counter':counter,'#lightbox-close':close,'#lightbox-previous':previous,'#lightbox-next':next};
runScript('src/components/TrekItinerary.astro', {document:{documentElement:docRoot,querySelector:selector=>itineraryElements[selector],querySelectorAll:selector=>selector==='.trip-day'?stages:photos}});
assert.equal(expand.hidden,false); expand.fire('click'); assert(stages.every(stage=>stage.open)); assert.equal(expand.textContent,'Collapse all days');
stages[0].open=false; stages[0].fire('toggle'); assert.equal(expand.textContent,'Expand all days');
expand.fire('click'); expand.fire('click'); assert(stages.every(stage=>!stage.open)); assert.equal(expand.textContent,'Expand all days');
let intercepted = false;
photos[1].fire('click',{preventDefault(){intercepted=true;}});
assert(intercepted); assert(dialog.open); assert(close.focused); assert(docRoot.classes.has('trip-lightbox-open'));
assert.equal(counter.textContent,'2 of 4'); assert.equal(photoImage.src,'/photo-1.webp'); assert.equal(photoImage.alt,'Photo 1'); assert.equal(photoImage.width,1440); assert.equal(photoImage.height,1080);
next.fire('click'); assert.equal(counter.textContent,'3 of 4');
previous.fire('click'); assert.equal(counter.textContent,'2 of 4');
dialog.fire('keydown',{key:'ArrowLeft'}); dialog.fire('keydown',{key:'ArrowLeft'}); assert.equal(counter.textContent,'4 of 4');
dialog.fire('keydown',{key:'ArrowRight'}); assert.equal(counter.textContent,'1 of 4');
close.fire('click'); assert(!dialog.open); assert(!docRoot.classes.has('trip-lightbox-open')); assert(photos[1].focused);
photos[6].fire('click'); assert.equal(photoTitle.textContent,'Day 2 · Preview photography'); assert.equal(counter.textContent,'3 of 4');
dialog.fire('click',{target:dialog}); assert(!dialog.open); assert(photos[6].focused);
intercepted=false; photos[0].fire('click',{ctrlKey:true,preventDefault(){intercepted=true;}}); assert(!dialog.open); assert(!intercepted);
runScript('src/components/TrekItinerary.astro',{document:{querySelector:()=>null,querySelectorAll:()=>[]}});
const name = new Element({ value: ' Test Traveller ' });
const routeSelect = new Element({ options: [{value:'choose'},{value:'ruby-valley'}], selectedOptions: [{textContent:'Ruby Valley Trek'}] });
const values = new Map([['name',name.value],['group','2 people'],['month','2027-04'],['message','Village trails & mountain views 🏔️']]);
const form = new Element({ dataset: {whatsapp:'https://wa.me/9779866735560'}, querySelector: selector => selector.includes('select') ? routeSelect : name, reportValidity: () => !name.validityMessage });
const fields = new Element({disabled:true}), status = new Element(), link = new Element({hidden:true});
const elements = {'#trip-planner':form,'#planner-fields':fields,'#form-status':status,'#whatsapp-send':link};
runScript('src/components/InquiryForm.astro', { document:{querySelector:selector=>elements[selector]}, window:{location:{search:'?route=ruby-valley'}}, URLSearchParams, FormData:class{get(key){return values.get(key);}}, encodeURIComponent });
assert.equal(fields.disabled,false); assert.equal(routeSelect.value,'ruby-valley'); form.fire('submit');
assert.equal(link.hidden,false); assert(link.focused); assert.match(status.textContent,/Nothing has been sent/);
const draft = new URL(link.href); assert.equal(draft.origin + draft.pathname,'https://wa.me/9779866735560');
assert.match(draft.searchParams.get('text'),/Village trails & mountain views 🏔️/);
form.fire('input'); assert.equal(link.hidden,true); assert.equal(status.textContent,'');
name.value='  '; form.fire('submit'); assert.equal(link.hidden,true); assert.match(name.validityMessage,/Please enter your name/);
const teamMembers = JSON.parse(read('src/data/team.json'));
const teamHtml = htmlFor('/our-team/');
assert.equal(teamMembers.length, 14);
assert.equal([...teamHtml.matchAll(/class="team-card" id=/g)].length, 14);
for (const member of teamMembers) {
  assert(teamHtml.includes('id="' + member.id + '"'), 'Team profile: ' + member.name);
  assert(teamHtml.includes('/images/team/' + member.id + '.avif'), 'Portrait: ' + member.name);
  assert(teamHtml.includes('/contact-us/?guide=' + member.id + '#trip-planner'), 'Guide enquiry: ' + member.name);
}
for (const [query, initial, expected] of [
  ['?guide=lal-gurung', '', 'Lal Gurung'],
  ['?guide=not-a-member', '', ''],
  ['?guide=constructor', '', ''],
  ['?guide=lal-gurung', 'Keep my existing notes', 'Keep my existing notes'],
]) {
  const notes = new Element({ value: initial });
  const guideForm = new Element({ dataset: { guides: JSON.stringify(Object.fromEntries(teamMembers.map(member => [member.id, member.name]))) }, querySelector: selector => selector.includes('textarea') ? notes : null });
  runScript('src/components/InquiryForm.astro', { document: { querySelector: selector => selector === '#trip-planner' ? guideForm : null }, window: { location: { search: query } }, URLSearchParams });
  if (!expected) assert.equal(notes.value, ''); else assert(notes.value.includes(expected));
}
const reviewPage = htmlFor('/reviews/');
assert.equal([...reviewPage.matchAll(/<article\b[^>]*data-review-entry/g)].length, 6, 'Six sourced review summaries');
assert(!reviewPage.includes('Nepal Hiking Team'), 'Reference business reviews are not reused');
assert(!reviewPage.includes('Nepal Intrepid Treks'), 'Business name remains absent from visible copy');
assert(home.includes('href="/reviews/"'), 'Homepage links to review directory');
assert(ruby.includes('href="/reviews/"'), 'Ruby Valley links to review directory');
const filterForm = new Element({ hidden: true });
const filterSearch = new Element({ value: '' }), filterSource = new Element({ value: '' }), filterTrip = new Element({ value: '' });
const filterSort = new Element({ value: 'featured' }), filterCount = new Element(), filterEmpty = new Element({ hidden: true }), filterClear = new Element();
const filterCards = [
  new Element({ dataset: { source: 'Google', trip: 'Mardi Himal Trek', search: 'ynaz mountain views mardi himal trek', date: '' } }),
  new Element({ dataset: { source: 'Tripadvisor', trip: 'Mardi Himal Trek', search: 'dietrich solo mardi himal trek', date: '2020-01-12' } }),
  new Element({ dataset: { source: 'Tripadvisor', trip: 'Nepal trip', search: 'bahadirez welcome nepal trip', date: '2020-01-24' } }),
];
const filterOrder = [];
const filterList = { append(card) { const i = filterOrder.indexOf(card); if (i >= 0) filterOrder.splice(i, 1); filterOrder.push(card); } };
const filterElements = { '[data-review-filters]': filterForm, '#review-search': filterSearch, '#review-source': filterSource, '#review-trip': filterTrip, '[data-review-sort]': filterSort, '[data-review-count]': filterCount, '[data-review-empty]': filterEmpty, '[data-review-list]': filterList, '[data-review-sort-label]': new Element({ hidden: true }), '[data-review-clear]': filterClear };
runScript('src/components/ReviewDirectory.astro', { document: { querySelector: () => ({ querySelector: selector => filterElements[selector], querySelectorAll: () => filterCards }) } });
assert.equal(filterForm.hidden, false); assert.equal(filterCount.textContent, 'Showing all 3 reviews');
filterSearch.value = '  MARDI  '; filterForm.fire('input');
assert.deepEqual(filterCards.map(card => card.hidden), [false, false, true]);
filterSource.value = 'Google'; filterForm.fire('change');
assert.deepEqual(filterCards.map(card => card.hidden), [false, true, true]);
filterTrip.value = 'Nepal trip'; filterForm.fire('change');
assert.equal(filterEmpty.hidden, false); assert.equal(filterCount.textContent, 'Showing 0 of 3 reviews');
filterClear.fire('click'); assert.equal(filterEmpty.hidden, true); assert(filterSearch.focused);
filterSort.value = 'newest'; filterSort.fire('change');
assert.deepEqual(filterOrder, [filterCards[2], filterCards[1], filterCards[0]], 'Dated reviews first; undated reviews last');
filterForm.fire('reset'); assert.deepEqual(filterOrder, filterCards); assert.equal(filterSort.value, 'featured');
runScript('src/components/ReviewDirectory.astro', { document: { querySelector: () => null } });
const blogHtml = htmlFor('/blog/');
assert.equal([...blogHtml.matchAll(/<article class="blog-entry"/g)].length, 7);
assert.match(blogHtml, /href="\/best-time-for-ganesh-himal-trek\/"/, 'Approved article is listed in the blog');
assert.match(blogHtml, /href="\/blog\/" aria-current="page">Blog<\/a>/);
const blogSearch = new Element({ value: '' }), blogForm = new Element({ hidden: true }), blogCount = new Element(), blogEmpty = new Element({ hidden: true }), blogReset = new Element();
const blogFilters = ['all', 'route-guides', 'trip-planning', 'people-stories'].map(category => new Element({ dataset: { blogFilter: category } }));
const blogCards = [
  new Element({ dataset: { category: 'route-guides', search: 'ruby valley village itinerary guide' } }),
  new Element({ dataset: { category: 'trip-planning', search: 'permits and guides trip planning' } }),
  new Element({ dataset: { category: 'people-stories', search: 'meet guides and people' } }),
];
const blogElements = { '.blog-search': blogForm, '#blog-search': blogSearch, '[data-blog-count]': blogCount, '[data-blog-empty]': blogEmpty, '[data-blog-reset]': blogReset, '.blog-filters': new Element({ hidden: true }) };
runScript('src/components/BlogLibrary.astro', { URLSearchParams, window: { location: { search: '' } }, document: { querySelector: () => ({ querySelector: selector => blogElements[selector], querySelectorAll: selector => selector === '[data-blog-filter]' ? blogFilters : blogCards }) } });
assert.equal(blogForm.hidden, false); assert.equal(blogCount.textContent, 'Showing all 3 guides');
blogFilters[1].fire('click'); assert.deepEqual(blogCards.map(card => card.hidden), [false, true, true]);
assert.equal(blogFilters[1].getAttribute('aria-pressed'), 'true'); assert.equal(blogFilters[0].getAttribute('aria-pressed'), 'false');
blogSearch.value = '  RUBY valley '; blogSearch.fire('input'); assert.equal(blogCount.textContent, 'Showing 1 of 3 guides');
blogSearch.value = 'permits'; blogSearch.fire('input'); assert.equal(blogEmpty.hidden, false);
blogFilters[2].fire('click'); assert.deepEqual(blogCards.map(card => card.hidden), [true, false, true]);
blogReset.fire('click'); assert.equal(blogSearch.value, ''); assert(blogSearch.focused); assert.equal(blogEmpty.hidden, true); assert.equal(blogFilters[0].getAttribute('aria-pressed'), 'true');
runScript('src/components/BlogLibrary.astro', { document: { querySelector: () => null } });
console.log(JSON.stringify({pages:routes.length,itineraryDays:dayCards.length,dayGalleryPhotos:72,verifiedLocalAssets:allAssets.size,homeImages:[...home.matchAll(/<img\b/g)].length,checks:['metadata','internal links and anchors','image assets and dimensions','inner-page isolation','mobile-menu script','itinerary expand/collapse script','lightbox grouping, keyboard, wraparound and focus restoration','WhatsApp draft encoding and validation'],browserVisualVerification:'not performed by this script'},null,2));
