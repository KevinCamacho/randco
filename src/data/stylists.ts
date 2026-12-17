export interface IStylist {
    image: string;
    name: string;
    instagram?: string;
    facebook?: string;
    flavorText: string;
    imagePosition?: string; // CSS object-position, keeps the face in frame when the photo is cropped
}

export const stylists: IStylist[] = [
    {
        "image": "raquel.jpg",
        "imagePosition": "50% 24%",
        "name": "Raquel Araujo",
        "instagram": "https://www.instagram.com/raquelaraujohair/",
        "flavorText": "Raquel is a color specialist focusing on lived in color. She loves giving clients easy, modern, and low maintenance looks. With over 15 years of experience, Raquel believes in constant education to further her craft. If she’s not at the salon she could be found playing life with her husband and 2 kids…. Or at target! She is immensely proud that she has created a team that encourages & supports one another and a space where we bring out beauty."
    },
    {
        "image": "katie.jpg",
        "imagePosition": "50% 53%",
        "name": "Katie Romaine",
        "instagram": "https://www.instagram.com/katieromainehair/",
        "flavorText": "Katie is a color enthusiast who loves making people feel and look their best! With over 15 years experience, she specializes in wedding hair and balayage. When she isn’t hard at work she is with her two little boys hiking, skiing or just having fun! She loves her family, friends, the beach and eating out! When you sit in her chair you will feel completely at ease and in good hands."
    },
    {
        "image": "aimee.jpg",
        "imagePosition": "50% 40%",
        "name": "Aimee Byrnes",
        "instagram": "https://www.instagram.com/hairbyaimeelyn/",
        "flavorText": "Aimee specializes in lived-in color and blonding. From a young age, she has always had an interest in the beauty industry. She believes that you never stop learning or growing. As well as, enjoying learning the ins & outs about social media and how it can build a wide clientele and a big following. You’ll never doubt that she isn’t keeping up on the current trends or learning about something new & beneficial to her clientele. Aimee is all about self care, so when she isn’t in the salon, she is spending time relaxing and doing something positive towards her mental health."
    },
    {
        "image": "kendra.jpg",
        "imagePosition": "50% 20%",
        "name": "Kendra Nop",
        "instagram": "https://www.instagram.com/dkhconop/",
        "flavorText": "Growing up Kendra Nop had always wanted to be a hairdresser. She has followed in the foot steps of her Aunt. Attending Sussex Technical School for cosmetology has given her the education and drive to be the hairdresser she is today. Having a dual license in NY & NJ for 22 years has given her the opportunity to meet and make clients be comfortable and feel great about themselves. She is a wife of 20 years and a mother of 5 children. Life is busy but she still enjoys attending education classes and workshops. She believes working with a great team of hairdressers at R & Co a daily workshop!"
    },
    {
        "image": "jamie.jpg",
        "imagePosition": "50% 36%",
        "name": "Jamie Friedman",
        "instagram": "https://www.instagram.com/beautymarkbyjamie/",
        "flavorText": "I've always had a passion for the beauty industry since I was a child. I always wanted to do my doll's hair in any styles I could! I love helping women feel confident by enhancing their natural beauty. I'm loving lived in color and learning new balayage techniques. I'm passionate about creating looks that leave you feeling radiant and confident. When I'm not behind the chair, I'm a wife and mom who loves making memories with my family. Whether we’re traveling or enjoying a cozy weekend at home cooking and baking. In my free time you'll often find me reading or learning a new craft."
    }
];