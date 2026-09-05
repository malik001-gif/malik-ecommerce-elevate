import type { UgcVideo } from '@/components/UgcSection';
import video1 from '@/assets/ugc/ugc-video-1.mp4.asset.json';
import video2 from '@/assets/ugc/ugc-video-2.mp4.asset.json';
import video3 from '@/assets/ugc/ugc-video-3.mp4.asset.json';
import video4 from '@/assets/ugc/ugc-video-4.mp4.asset.json';
import video5 from '@/assets/ugc/ugc-video-5.mp4.asset.json';
import poster1 from '@/assets/ugc/ugc-poster-1.jpg.asset.json';
import poster2 from '@/assets/ugc/ugc-poster-2.jpg.asset.json';
import poster3 from '@/assets/ugc/ugc-poster-3.jpg.asset.json';
import poster4 from '@/assets/ugc/ugc-poster-4.jpg.asset.json';
import poster5 from '@/assets/ugc/ugc-poster-5.jpg.asset.json';

export const ugcVideos: UgcVideo[] = [
  {
    id: 1,
    src: video1.url,
    poster: poster1.url,
    clientName: 'Sarah Thompson',
    clientRole: 'Boutique Store Owner',
    country: 'United States',
    review:
      'Malik built my entire Shopify store from scratch and it started converting from day one. Communication was perfect and delivery was faster than promised.',
    rating: 5,
  },
  {
    id: 2,
    src: video2.url,
    poster: poster2.url,
    clientName: 'James Okafor',
    clientRole: 'Dropshipping Brand Owner',
    country: 'United Kingdom',
    review:
      'My store speed went from painfully slow to lightning fast. Sales improved almost immediately after his optimization work. Highly recommended.',
    rating: 5,
  },
  {
    id: 3,
    src: video3.url,
    poster: poster3.url,
    clientName: 'Amina Khalid',
    clientRole: 'Fashion Brand Founder',
    country: 'United Arab Emirates',
    review:
      'He redesigned my store and it looks so premium now. Customers keep complimenting the design. Worth every penny.',
    rating: 5,
  },
  {
    id: 4,
    src: video4.url,
    poster: poster4.url,
    clientName: 'Lisa Martinez',
    clientRole: 'Beauty Store Owner',
    country: 'Canada',
    review:
      'Professional, patient and very skilled. Malik handled my product uploads, payment setup and app integrations without any stress on my side.',
    rating: 5,
  },
  {
    id: 5,
    src: video5.url,
    poster: poster5.url,
    clientName: 'Fatima Rahman',
    clientRole: 'Home Decor Store Owner',
    country: 'Australia',
    review:
      'From discovery to launch, everything was smooth. He even supported me after delivery. My best Fiverr experience so far.',
    rating: 5,
  },
];
