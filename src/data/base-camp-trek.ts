// Itinerary and price supplied by the site owner, 11 December 2026.
// Currency and per-person basis explicitly confirmed in chat.
// Copy rewritten for this brand. Figures remain planning estimates, not live trail reports.
export const baseCampTrek = {
  name: 'Ganesh Himal Base Camp Trek',
  days: 18,
  startingPrice: 1455,
  priceLabel: '$1,455',
  currency: 'USD',
  priceBasis: 'per person',
};

export interface TrekDay {
  day: number;
  title: string;
  location: string;
  altitude: string;
  timeLabel: string;
  time: string;
  accommodation: string;
  activity: string;
  meals: string;
  overnight: string;
  paragraphs: string[];
  photos: ('trail' | 'village' | 'panorama' | 'walking' | 'river' | 'yaks' | 'arch' | 'sunrise')[];
}

export const trekDays: TrekDay[] = [
  {
    day: 1, title: 'Arrival in Kathmandu & transfer to your hotel', location: 'Kathmandu', altitude: 'approximately 1,350 m',
    timeLabel: 'Transfer', time: 'Airport pickup arranged around your arrival', accommodation: 'Hotel', activity: 'Arrival & trek briefing', meals: 'Breakfast', overnight: 'Kathmandu',
    paragraphs: ['Welcome to Nepal. Our representative will meet you at the airport and help with the transfer to your Kathmandu hotel. Settle in after your journey and take some time to rest.', 'Meet your trek leader for an introduction to the route, camping arrangements and the days ahead. This is a good opportunity to check your equipment and ask any questions before the trek begins.'],
    photos: ['village', 'trail', 'arch', 'sunrise'],
  },
  {
    day: 2, title: 'Sightseeing in Kathmandu & trek preparation', location: 'Kathmandu', altitude: 'approximately 1,350 m',
    timeLabel: 'Schedule', time: 'Full-day sightseeing and preparation', accommodation: 'Hotel', activity: 'Guided cultural sightseeing', meals: 'Breakfast', overnight: 'Kathmandu',
    paragraphs: ['Spend the day exploring Kathmandu’s cultural and spiritual heritage on a guided sightseeing tour. The programme includes historic attractions, with the final visits arranged around the day’s schedule.', 'Return to your hotel and complete your trek preparations. Your leader will go through the practical arrangements, equipment and departure plan for the journey to Gatlang.'],
    photos: ['arch', 'village', 'river', 'trail'],
  },
  {
    day: 3, title: 'Drive from Kathmandu to Gatlang via Syabrubesi', location: 'Gatlang', altitude: 'approximately 2,238 m',
    timeLabel: 'Drive', time: 'Approximately 7–9 hours, depending on road conditions', accommodation: 'Camp', activity: 'Scenic road journey', meals: 'Breakfast, lunch & dinner', overnight: 'Gatlang',
    paragraphs: ['Leave Kathmandu after breakfast and travel toward the Trishuli valley. The journey passes cultivated hillsides, settlements and river scenery before continuing through the Dhunche and Syabrubesi area toward Gatlang.', 'This is a substantial road-travel day, with winding sections on the approach to the trek. Arrive at Gatlang, settle into camp and prepare for the first walking day.'],
    photos: ['river', 'village', 'trail', 'panorama'],
  },
  {
    day: 4, title: 'Trek from Gatlang to Somdang', location: 'Somdang', altitude: 'approximately 3,258 m',
    timeLabel: 'Walking', time: 'Approximately 6–7 hours', accommodation: 'Camp', activity: 'Forest trails & mountain walking', meals: 'Breakfast, lunch & dinner', overnight: 'Somdang',
    paragraphs: ['Begin the trek with a gradual ascent through pine and rhododendron forest, heading toward Yuri Kharka and Khurpu Bhanjyang. The route then descends toward the Somdang River and the valley beyond.', 'The day combines forest walking, village surroundings and mountain scenery. Continue to Somdang for your overnight camp, with time to settle in after the walk.'],
    photos: ['trail', 'river', 'walking', 'village'],
  },
  {
    day: 5, title: 'Trek from Somdang to Pangsang Pass', location: 'Pangsang Pass', altitude: 'approximately 3,842 m',
    timeLabel: 'Walking', time: 'Approximately 3–4 hours', accommodation: 'Camp', activity: 'Uphill trek & mountain viewpoints', meals: 'Breakfast, lunch & dinner', overnight: 'Pangsang Pass',
    paragraphs: ['Follow the uphill route out of Somdang toward Pangsang Pass. The shorter walking schedule allows time to take in the changing landscape as the trail leads toward the open meadow and camping area.', 'In clear conditions, the viewpoint opens toward the surrounding Himalayan ranges. Spend the night at camp near the pass, with the day’s pace and timing guided by the conditions.'],
    photos: ['panorama', 'walking', 'sunrise', 'trail'],
  },
  {
    day: 6, title: 'Trek from Pangsang Pass to Shertung via Tipling', location: 'Shertung area', altitude: 'approximately 1,875–2,000 m; camp location to be confirmed',
    timeLabel: 'Walking', time: 'Approximately 5–6 hours', accommodation: 'Camp', activity: 'Descent, forest trails & village walking', meals: 'Breakfast, lunch & dinner', overnight: 'Shertung',
    paragraphs: ['Descend from Pangsang toward Tipling, passing through forest and village landscapes. Tipling’s monasteries and settlement mark a change from the open mountain surroundings of the previous night.', 'Continue through the valley, crossing streams and following the route toward Shertung. The day includes descents and uphill stretches before reaching the village area and your camp.'],
    photos: ['village', 'river', 'trail', 'arch'],
  },
  {
    day: 7, title: 'Trek from Shertung to Hindung', location: 'Hindung', altitude: 'approximately 2,220 m',
    timeLabel: 'Walking', time: 'Approximately 5–6 hours', accommodation: 'Camp', activity: 'Village paths & forest walking', meals: 'Breakfast, lunch & dinner', overnight: 'Hindung',
    paragraphs: ['Leave Shertung on a route that descends to stream crossings before climbing again through the hills. The walk continues past village paths, wooded slopes and the ridges leading toward Hindung.', 'Hindung is the last village stop in this itinerary before the approach to base camp. Settle into camp and prepare for the more remote stages ahead.'],
    photos: ['village', 'trail', 'river', 'walking'],
  },
  {
    day: 8, title: 'Trek from Hindung to Rajgang Kharka', location: 'Rajgang Kharka', altitude: 'approximately 2,570 m',
    timeLabel: 'Walking', time: 'Approximately 5–6 hours', accommodation: 'Camp', activity: 'Forest trails & grazing meadows', meals: 'Breakfast, lunch & dinner', overnight: 'Rajgang Kharka',
    paragraphs: ['Continue beyond Hindung toward Rajgang Kharka. The route passes through rhododendron forest and other local vegetation, leaving cultivated village terrain behind.', 'Rajgang Kharka is an area of grassland and forest used for seasonal grazing. Arrive at the camping area and rest before the following day’s ascent toward base camp.'],
    photos: ['trail', 'yaks', 'river', 'walking'],
  },
  {
    day: 9, title: 'Trek to Ganesh Himal Base Camp & Kalo Seto Kunda', location: 'Ganesh Himal Base Camp', altitude: 'approximately 3,774 m',
    timeLabel: 'Walking', time: 'Approximately 6–7 hours', accommodation: 'Camp', activity: 'Base-camp approach', meals: 'Breakfast, lunch & dinner', overnight: 'Ganesh Himal Base Camp',
    paragraphs: ['Leave Rajgang Kharka and follow the rising trail toward the Kalo Seto Kunda area. Forest gradually gives way to more open alpine ground, with narrow sections along the approach.', 'Reach the base-camp area and settle in for the first of two nights. The exact camping spot and any walks around the lakes will depend on the conditions and the leader’s plan.'],
    photos: ['panorama', 'walking', 'sunrise', 'arch'],
  },
  {
    day: 10, title: 'Rest & exploration at Ganesh Himal Base Camp', location: 'Ganesh Himal Base Camp', altitude: 'approximately 3,774 m',
    timeLabel: 'Schedule', time: 'Rest day with optional local exploration', accommodation: 'Camp', activity: 'Rest & Kalo Seto Kunda exploration', meals: 'Breakfast, lunch & dinner', overnight: 'Ganesh Himal Base Camp',
    paragraphs: ['Spend a second day at base camp, with time to rest or explore the surrounding Kalo Seto Kunda area. The itinerary allows space to enjoy the mountain setting without moving camp.', 'Discuss the day’s options with your trek leader. Local walks depend on weather, ground conditions and how the group is feeling; staying at camp is also an option.'],
    photos: ['sunrise', 'panorama', 'arch', 'walking'],
  },
  {
    day: 11, title: 'Trek from base camp to Rajgang Kharka', location: 'Rajgang Kharka', altitude: 'approximately 2,570 m',
    timeLabel: 'Walking', time: 'Approximately 6–7 hours', accommodation: 'Camp', activity: 'Return trek from base camp', meals: 'Breakfast, lunch & dinner', overnight: 'Rajgang Kharka',
    paragraphs: ['Begin the return journey after breakfast, retracing the approach toward Rajgang Kharka. Descend from the alpine terrain along the narrow trail used on the way to base camp.', 'Take the day at a measured pace, with breaks along the route. Return to the grassland and forest surroundings of Rajgang Kharka for another night at camp.'],
    photos: ['walking', 'panorama', 'trail', 'yaks'],
  },
  {
    day: 12, title: 'Trek from Rajgang Kharka to Shertung', location: 'Shertung area', altitude: 'approximately 1,875–2,000 m; camp location to be confirmed',
    timeLabel: 'Walking', time: 'Approximately 6–7 hours', accommodation: 'Camp', activity: 'Forest descent & return to the villages', meals: 'Breakfast, lunch & dinner', overnight: 'Shertung',
    paragraphs: ['Continue the descent from Rajgang Kharka through forest toward Hindung. Beyond the wooded slopes, village paths and cultivated land return to the landscape.', 'Follow the onward route to Shertung and settle into camp. This stage brings the journey back into the village surroundings after the base-camp section.'],
    photos: ['village', 'trail', 'river', 'arch'],
  },
  {
    day: 13, title: 'Trek from Shertung to Jharlang', location: 'Jharlang', altitude: 'approximately 1,500 m',
    timeLabel: 'Walking', time: 'Approximately 7–8 hours', accommodation: 'Camp', activity: 'Ridges, terraces & village trails', meals: 'Breakfast, lunch & dinner', overnight: 'Jharlang',
    paragraphs: ['The route begins with a gradual climb toward a ridge before continuing through terraced farmland and village paths. Mountain views are possible where the landscape opens and the weather allows.', 'Continue via the Borang area, with a mixture of descending and ascending stretches on the way to Jharlang. This is a longer walking day, ending with an overnight camp near the village.'],
    photos: ['walking', 'village', 'river', 'trail'],
  },
  {
    day: 14, title: 'Trek from Jharlang to Darkha', location: 'Darkha', altitude: 'approximately 1,000 m',
    timeLabel: 'Walking', time: 'Approximately 7–8 hours', accommodation: 'Camp', activity: 'Village trails & cultivated hillsides', meals: 'Breakfast, lunch & dinner', overnight: 'Darkha',
    paragraphs: ['Leave Jharlang and continue through a landscape of forest, cultivated terraces and settlements. The trail links the hillside villages as the journey moves toward lower elevations.', 'Walk on to Darkha, with views into the surrounding valleys along the way. Settle into camp for the final camping night of this itinerary.'],
    photos: ['village', 'river', 'trail', 'yaks'],
  },
  {
    day: 15, title: 'Trek from Darkha to Khahare Bazaar', location: 'Khahare Bazaar', altitude: 'approximately 900 m',
    timeLabel: 'Walking', time: 'Approximately 7–8 hours', accommodation: 'Tea house / lodge', activity: 'Final walking day', meals: 'Breakfast, lunch & dinner', overnight: 'Khahare Bazaar',
    paragraphs: ['Begin the last walking day with the descent toward Darkha Phedi. Continue along the river-side route toward Khahare Bazaar, passing lower-valley farmland and settlements.', 'Arrive in the market town and check into a lodge for the night. There is time to rest after the walk and prepare for the drive back to Kathmandu.'],
    photos: ['river', 'village', 'trail', 'walking'],
  },
  {
    day: 16, title: 'Drive from Khahare Bazaar to Kathmandu', location: 'Kathmandu', altitude: 'approximately 1,350 m',
    timeLabel: 'Drive', time: 'Approximately 7–8 hours', accommodation: 'Hotel', activity: 'Return road transfer', meals: 'Breakfast & lunch', overnight: 'Kathmandu',
    paragraphs: ['Leave Khahare Bazaar after breakfast and make the road journey back to Kathmandu. The route connects local roads with the main highway, passing rivers, hillsides and settlements along the way.', 'Your transport arrangements will be specified in the trip proposal. Arrive in Kathmandu and return to the comfort of your hotel after the camping and trekking journey.'],
    photos: ['river', 'trail', 'village', 'panorama'],
  },
  {
    day: 17, title: 'Free day in Kathmandu', location: 'Kathmandu', altitude: 'approximately 1,350 m',
    timeLabel: 'Schedule', time: 'At leisure', accommodation: 'Hotel', activity: 'Free time & optional activities', meals: 'Breakfast', overnight: 'Kathmandu',
    paragraphs: ['Enjoy a free day in Kathmandu after the trek. Rest at your hotel, explore at your own pace or use the time for last-minute shopping and departure preparations.', 'If you would like to arrange an additional tour or activity, discuss the options and any extra costs with our team. Optional activities are not automatically included in the starting price.'],
    photos: ['arch', 'village', 'sunrise', 'river'],
  },
  {
    day: 18, title: 'Final departure from Kathmandu', location: 'Departure from Kathmandu', altitude: 'approximately 1,350 m',
    timeLabel: 'Transfer', time: 'Airport drop-off arranged around your flight', accommodation: 'Departure day — no overnight stay', activity: 'International departure', meals: 'Breakfast, according to flight schedule', overnight: 'End of trip',
    paragraphs: ['Your 18-day Ganesh Himal Base Camp journey concludes in Kathmandu. Our team will coordinate the airport transfer around your confirmed flight and the required check-in time.', 'From the village paths of Gatlang and Shertung to the camping days around Kalo Seto Kunda, the itinerary brings together the region’s settlements and mountain landscapes. Leave with time to reflect on the journey before your onward flight.'],
    photos: ['trail', 'panorama', 'village', 'sunrise'],
  },
];
