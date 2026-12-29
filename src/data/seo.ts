export const SITE_URL = 'https://www.raquelandcompany.com';

export interface ISeoPage {
    path: string;
    title: string;
    description: string;
    heading: string;
}

// One entry per route. Used for the page <title>, meta description, canonical URL,
// each page's <h1>, the prerendered HTML and sitemap.xml (see scripts/prerender.js).
export const seoPages: ISeoPage[] = [
    {
        path: '/',
        title: 'Raquel & Company | Hair Salon in Montgomery, NY',
        description: 'Raquel & Company is a boutique hair salon at 9 Bridge St in the village of Montgomery, NY, offering custom haircuts, color, balayage and styling.',
        heading: 'Raquel & Company Hair Salon in Montgomery, NY',
    },
    {
        path: '/about-us',
        title: 'About Us | Raquel & Company Hair Salon, Montgomery NY',
        description: 'Meet Raquel Araujo, founder of Raquel & Company, an intimate boutique hair salon in Montgomery, NY built on great hair and small-town community.',
        heading: 'About Us',
    },
    {
        path: '/services',
        title: 'Services & Prices | Raquel & Company Hair Salon, Montgomery NY',
        description: 'Prices for women\'s and men\'s haircuts, color, gloss, gray blending and styling at Raquel & Company in Montgomery, NY.',
        heading: 'Hair Salon Services and Prices',
    },
    {
        path: '/meet-the-stylists',
        title: 'Meet Our Stylists | Raquel & Company, Montgomery NY',
        description: 'Meet the hair stylists at Raquel & Company in Montgomery, NY, and find the right stylist for your cut, color or style.',
        heading: 'Meet our Team',
    },
    {
        path: '/testimonials',
        title: 'Client Reviews | Raquel & Company Hair Salon, Montgomery NY',
        description: 'Read what clients say about their haircuts, color and experience at Raquel & Company hair salon in Montgomery, NY.',
        heading: 'Client Thoughts',
    },
    {
        path: '/things-to-do',
        title: 'Things to Do in Montgomery, NY | Raquel & Company',
        description: 'Places to eat, shop and explore near Raquel & Company hair salon in Montgomery, NY.',
        heading: 'Things to Do, See and Eat in Montgomery, NY',
    },
    {
        path: '/products',
        title: 'Hair Products | Raquel & Company, Montgomery NY',
        description: 'R+Co hair care products, used and offered at Raquel & Company hair salon in Montgomery, NY.',
        heading: 'Hair Products',
    },
    {
        path: '/book-online',
        title: 'Book an Appointment | Raquel & Company, Montgomery NY',
        description: 'Book your haircut, color or styling appointment online at Raquel & Company hair salon in Montgomery, NY.',
        heading: 'Book Online',
    },
    {
        path: '/salon-policies',
        title: 'Salon Policies | Raquel & Company, Montgomery NY',
        description: 'Cancellation, late arrival and other policies for appointments at Raquel & Company hair salon in Montgomery, NY.',
        heading: 'Salon Policies',
    },
    {
        path: '/contact-us',
        title: 'Contact Us | Raquel & Company Hair Salon, Montgomery NY',
        description: 'Call 845-457-3660, email or visit Raquel & Company at 9 Bridge St, Montgomery, NY 12549.',
        heading: 'Get in touch with Raquel & Company',
    },
];

// Shown for any URL that isn't in the list above. Not part of the sitemap.
export const notFoundPage: ISeoPage = {
    path: '/404',
    title: 'Page Not Found | Raquel & Company',
    description: 'This page could not be found.',
    heading: 'Page Not Found',
};

// "/services/" and "/services" are the same page
export const getSeoPage = (path: string): ISeoPage | undefined => seoPages.find(page => page.path === (path.replace(/\/+$/, '') || '/'));
