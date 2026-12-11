import type { TrekDay } from './base-camp-trek';

// Draft route adapted from the owner's supplied reference, December 2026.
// No competitor ratings, prices, membership claims or booking terms are adopted.
// Times/altitudes are approximate; confirm services and stays in the proposal.
export const rubyValleyTrek = { name: 'Ruby Valley Trek', days: 7, route: 'ruby-valley' };
export const rubyValleyDays: TrekDay[] = [
  {
    day: 1, title: 'Drive from Kathmandu to Syabrubesi', location: 'Syabrubesi', altitude: 'approximately 1,503 m',
    timeLabel: 'Drive', time: 'Approximately 7–9 hours', accommodation: 'Local lodge or homestay', activity: 'Road journey & trek preparation', meals: 'Breakfast, lunch & dinner (planned)', overnight: 'Syabrubesi',
    paragraphs: ['Leave Kathmandu for the road journey toward Syabrubesi, travelling through river valleys and hillside settlements. This is a full travel day: winding roads and local conditions determine the arrival time.', 'Settle into your local accommodation and prepare for the walking days ahead. Transport type, pickup arrangements and your first overnight stay will be confirmed before departure.'],
    photos: ['river', 'village', 'trail', 'panorama'],
  },
  {
    day: 2, title: 'Trek from Syabrubesi to Gatlang via Chawatar', location: 'Gatlang', altitude: 'approximately 2,337 m',
    timeLabel: 'Walking', time: 'Approximately 5–6 hours', accommodation: 'Local lodge or homestay', activity: 'Village trails & hillside walking', meals: 'Breakfast, lunch & dinner (planned)', overnight: 'Gatlang',
    paragraphs: ['Begin the walking journey on the hillside trail toward Gatlang, with Chawatar as the proposed lunch stop. The day brings a change of pace from the road: footpaths, cultivated slopes and village surroundings.', 'Gatlang is a Tamang settlement and a natural place to begin learning about life along the route. Allow time to settle in, meet your hosts respectfully and enjoy a simple evening meal before the next day’s longer walk.'],
    photos: ['village', 'trail', 'river', 'arch'],
  },
  {
    day: 3, title: 'Trek via Parvati Kund & Yuri Kharka to Somdang', location: 'Somdang', altitude: 'approximately 3,271 m',
    timeLabel: 'Walking', time: 'Approximately 6–7 hours', accommodation: 'Local lodge or homestay, subject to confirmation', activity: 'Lake approach & forest trails', meals: 'Breakfast, lunch & dinner (planned)', overnight: 'Somdang',
    paragraphs: ['Continue from Gatlang toward Parvati Kund, a lake with local religious significance. Beyond the lake, the proposed route passes through forest toward Yuri Kharka before continuing to Somdang.', 'This is one of the longer walking days, with a higher overnight stop than Gatlang. Keep the schedule flexible enough for breaks and agree the overnight facilities with your team before setting out.'],
    photos: ['trail', 'river', 'walking', 'panorama'],
  },
  {
    day: 4, title: 'Cross Pangsang Pass & descend to Tipling', location: 'Pangsang Pass / Tipling', altitude: 'pass approximately 3,842 m; overnight approximately 2,078 m',
    timeLabel: 'Walking', time: 'Approximately 6–7 hours; allow flexibility for the crossing', accommodation: 'Local lodge or homestay', activity: 'Mountain-pass crossing & forest descent', meals: 'Breakfast, lunch & dinner (planned)', overnight: 'Tipling',
    paragraphs: ['Climb out of Somdang toward the open ground at Pangsang Pass, the highest point in this proposed itinerary. The crossing is the mountain highlight of the journey, with views dependent on the weather and visibility.', 'After the pass, follow the descending route toward Tipling. It is a substantial day combining ascent and descent, so the guide will review the timing and conditions rather than treat the published hours as a fixed promise.'],
    photos: ['panorama', 'walking', 'sunrise', 'trail'],
  },
  {
    day: 5, title: 'Walk from Tipling to Chalish Gaon', location: 'Chalish Gaon', altitude: 'approximately 1,800 m',
    timeLabel: 'Walking', time: 'Approximately 2 hours on the main route', accommodation: 'Local lodge or homestay', activity: 'Village walk & a quieter afternoon', meals: 'Breakfast, lunch & dinner (planned)', overnight: 'Chalish Gaon',
    paragraphs: ['A shorter walking day leads from Tipling toward Chalish Gaon. The gentler schedule creates time to notice the fields, homes and everyday activity that give this valley journey its character.', 'Spend the afternoon at your own pace. A walk around the village or a possible visit toward nearby Shertung can be discussed with your guide; extra walks are optional and are not included in the two-hour estimate.'],
    photos: ['village', 'river', 'arch', 'trail'],
  },
  {
    day: 6, title: 'Trek to Borang & drive to Dhading Besi', location: 'Borang / Dhading Besi', altitude: 'approximately 1,700 m / 580 m',
    timeLabel: 'Walking & drive', time: 'Approximately 2–3 hours walking, then 4–5 hours by road', accommodation: 'Local lodge', activity: 'Final village walk & road transfer', meals: 'Breakfast, lunch & dinner (planned)', overnight: 'Dhading Besi',
    paragraphs: ['Walk from Chalish toward Borang for the final trekking stage. From the agreed pickup point, continue by local vehicle toward Dhading Besi, leaving the walking route behind for the road journey through the hills.', 'The vehicle connection and road conditions are important parts of this day’s planning. Staying in Dhading Besi separates the trail exit from the final drive to Kathmandu.'],
    photos: ['walking', 'village', 'river', 'trail'],
  },
  {
    day: 7, title: 'Return from Dhading Besi to Kathmandu', location: 'Kathmandu', altitude: 'approximately 1,350 m',
    timeLabel: 'Drive', time: 'Approximately 4–5 hours, depending on traffic and road conditions', accommodation: 'Kathmandu hotel arranged separately', activity: 'Return journey & end of trek', meals: 'Breakfast & lunch (planned)', overnight: 'Kathmandu stay outside the six-night trek plan',
    paragraphs: ['Complete the seven-day journey with the drive from Dhading Besi to Kathmandu. The trip ends in the city; the exact drop-off and onward arrangements should be agreed with your team.', 'Plan your Kathmandu accommodation and international departure separately from the trek. Leave room around fixed flights for changes to road travel, and ask us if you would like extra time in Nepal.'],
    photos: ['village', 'trail', 'arch', 'sunrise'],
  },
];

export const rubyQuestions = [
  ['What do the seven days cover?', 'The proposed itinerary starts with the drive from Kathmandu to Syabrubesi and ends with the return from Dhading Besi. It includes five days with walking, two of which are shorter village stages, and six nights outside Kathmandu. International arrival and departure days are separate.'],
  ['Is Ruby Valley the same as the base-camp trek?', 'No. This seven-day route crosses Pangsang Pass and continues through Tipling and Chalish before returning via Borang and Dhading Besi. The 18-day Ganesh Himal Base Camp Trek is a different itinerary with additional mountain camps and a base-camp objective.'],
  ['How demanding is the walking?', 'Expect uneven paths, sustained climbs and descents, and some proposed walking days of six to seven hours. The shorter village days do not make the pass crossing an easy walk. Tell us about your recent trekking experience so we can discuss the pace and route with you.'],
  ['Are homestays and lodges guaranteed at each stop?', 'The draft plan uses local lodges or homestays. Availability and facilities must be checked for your dates, especially at higher stops. Your final proposal should name each overnight arrangement and explain any alternative or camping support.'],
  ['When should I arrive in Kathmandu?', 'Arrive before the first trekking departure day, with time to review equipment and final arrangements. The seven-day plan does not include international arrival, a Kathmandu hotel before departure or an international flight home. We will agree the briefing and pickup with you.'],
  ['Can I choose private transport or change the itinerary?', 'Ask about private road transfers, extra village time or a revised daily pace. Feasibility and the quotation depend on your dates, group and the route conditions; changes are confirmed in the proposal.'],
  ['What does the Ruby Valley Trek cost?', 'Request a quotation for your group and travel dates. We will set out the currency, transport, stays, meals, guide and support arrangements, applicable document charges and exclusions before you decide.'],
  ['Can I book directly through the website?', 'The planner prepares a WhatsApp message for you to review and send. It does not take payment or confirm a departure. Our team will reply to discuss your itinerary, availability and written proposal.'],
];
