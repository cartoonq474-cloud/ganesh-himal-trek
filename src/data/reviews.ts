import type { ImageMetadata } from 'astro';

export interface TravellerReview {
  id: string; name: string; title: string; excerpt: string; trip: string;
  date?: string; source: string; sourceUrl: string;
}
export interface VideoReview {
  id: string; name: string; title: string; trip: string; country?: string;
  poster: ImageMetadata; posterAlt: string;
  videoUrl?: string; captionsUrl?: string; transcript?: string;
}
export interface ReviewPlatform {
  id: string; name: string; logo: string; businessName: string; profileUrl: string;
  rating?: number; count?: number; checkedAt?: string;
  reviews: TravellerReview[];
}

// Owner confirmed the Nepal Intrepid Treks business/operating relationship.
// Sources read on 11 December 2026. Editorial summaries, not verbatim quotes.
// Preserve the original trip and reviewer names; do not infer review dates.
const googleProfile = 'https://share.google/2B4czUO9n1gT0daWn';
const tripadvisorProfile = 'https://www.tripadvisor.com/Attraction_Review-g293890-d11885776-Reviews-Nepal_Intrepid_Treks-Kathmandu_Kathmandu_Valley_Bagmati_Zone_Central_Region.html#REVIEWS';
const tripadvisorReview = (id: string) => `https://www.tripadvisor.com/ShowUserReviews-g293890-d11885776-r${id}-Nepal_Intrepid_Treks-Kathmandu_Kathmandu_Valley_Bagmati_Zone_Central_Region.html`;
const googleReviews: TravellerReview[] = [
  { id: 'google-ynaz', name: 'Ynaz T', title: 'Mountain views, thoughtful support', trip: 'Mardi Himal Trek', source: 'Google', sourceUrl: googleProfile,
    excerpt: 'Ynaz remembers the Himalayan views and the care shown throughout the trek. Lal, guide Hem and the porters made the journey memorable through their organisation, kindness and support.' },
  { id: 'google-marc', name: 'Marc Francois', title: 'Well prepared, flexible on the trail', trip: 'Annapurna Circuit & Tilicho Lake', source: 'Google', sourceUrl: googleProfile,
    excerpt: 'Marc appreciated responsive planning before arrival and help organising the details in Kathmandu. Guide Yam adapted to changing conditions and looked after the group, with strong support from the porter.' },
  { id: 'google-ibe', name: 'Ibe', title: 'Care from the first inquiry', trip: 'Annapurna Circuit', source: 'Google', sourceUrl: googleProfile,
    excerpt: 'Ibe highlights clear booking communication and attentive support from Hem and the team. The trek felt well organised, with attention to safety and comfort, and offered excellent value.' },
];
const tripadvisorReviews: TravellerReview[] = [
  { id: 'tripadvisor-bahadirez', name: 'bahadirez', title: 'A warm welcome in Nepal', trip: 'Nepal trip', date: '2020-01-24', source: 'Tripadvisor', sourceUrl: tripadvisorReview('741028979'),
    excerpt: 'This traveller praises a friendly team, careful organisation and clean places to eat and rest. The review thanks Lal, Ram, Tulla and Santos for their dedication throughout the visit.' },
  { id: 'tripadvisor-dietrich', name: 'dietrich325', title: 'A solo journey made personal', trip: 'Mardi Himal Trek', date: '2020-01-12', source: 'Tripadvisor', sourceUrl: tripadvisorReview('738718984'),
    excerpt: 'A last-minute solo trek came together around a business trip. Lal arranged the details, while guide Nisan and porter Prabin matched the traveller’s pace for a rewarding mountain experience.' },
  { id: 'tripadvisor-steph', name: 'Steph22Kathmandu', title: 'Support throughout the circuit', trip: 'Annapurna Circuit', date: '2019-11-02', source: 'Tripadvisor', sourceUrl: tripadvisorReview('723357533'),
    excerpt: 'Steph describes attentive care from airport arrival to departure. The guide and porter were friendly and supportive, with the team’s professionalism and focus on safety standing out.' },
];
export const publishedReviews: { videos: VideoReview[]; customers: TravellerReview[]; platforms: ReviewPlatform[] } = {
  videos: [],
  customers: [googleReviews[0], tripadvisorReviews[0], googleReviews[1], tripadvisorReviews[1], googleReviews[2], tripadvisorReviews[2]],
  platforms: [
    { id: 'google', name: 'Google', logo: '/images/review-platforms/google-g.png', businessName: 'Nepal Intrepid Treks', profileUrl: googleProfile, rating: 4.8, count: 33, checkedAt: '2026-12-11', reviews: googleReviews },
    { id: 'tripadvisor', name: 'Tripadvisor', logo: '/images/review-platforms/tripadvisor-owl.svg', businessName: 'Nepal Intrepid Treks', profileUrl: tripadvisorProfile, reviews: tripadvisorReviews },
  ],
};
export const reviewContent = {
  videos: publishedReviews.videos.filter(review => review.videoUrl && (review.captionsUrl || review.transcript)),
  customers: publishedReviews.customers,
  platforms: publishedReviews.platforms.filter(platform => platform.profileUrl),
};
export const hasReviews = Boolean(reviewContent.videos.length || reviewContent.customers.length || reviewContent.platforms.length);
