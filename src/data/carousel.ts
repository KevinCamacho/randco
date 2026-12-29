export interface ICarousel {
    desktopImage: string;
    mobileImage: string;
    text: string;
    altText: string;
    navigate?: string;
    redirect?: string;
    mobileBackdropColor?: string; // on mobile, show the whole (wide) image centered on this color instead of cropping it to the tall carousel
}

export const carouselData: ICarousel[] = [
    {
        "desktopImage": "GAB_7959.jpg",
        "mobileImage": "GAB_7959.jpg",
        "text": "Meet the team behind it all",
        "altText": "The Raquel & Company stylist team",
        "navigate": "/meet-the-stylists",
        "mobileBackdropColor": "#d0d6cb"
    },
    {
        "desktopImage": "RCO-101.jpg",
        "mobileImage": "RCO-101.jpg",
        "text": "Check out our products",
        "altText": "R+Co hair products",
        "navigate": "/products"
    }
];