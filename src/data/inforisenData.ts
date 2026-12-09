export interface StatItem {
  label: string;
  value: string;
  numericValue: number;
  icon: "activeUsers" | "services" | "users" | "orders" | "completed" | "tickets";
}

export const STATS: StatItem[] = [
  { label: "Total active users", value: "13,485", numericValue: 13485, icon: "activeUsers" },
  { label: "Total Services", value: "4,298", numericValue: 4298, icon: "services" },
  { label: "Total Users", value: "13,590", numericValue: 13590, icon: "users" },
  { label: "Total Orders", value: "13,90,199", numericValue: 1390199, icon: "orders" },
  { label: "Total completed orders", value: "11,09,869", numericValue: 1109869, icon: "completed" },
  { label: "Total Ticket", value: "10,561", numericValue: 10561, icon: "tickets" },
];

export interface PlatformService {
  id: string;
  name: string;
  icon: string;
  title: string;
  description: string;
  cta: string;
  accentColor: string;
}

export const PLATFORMS: PlatformService[] = [
  {
    id: "facebook",
    name: "Facebook",
    icon: "/figma/08791c396bb1255b50c84a0db31acf5a2378faef.png",
    title: "Best SMM Panel for Facebook",
    description:
      "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
    cta: "Our Facebook Service",
    accentColor: "#1877f2",
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: "/figma/b81553169093a0106e17014a1876bc88e9126eea.png",
    title: "Best SMM Panel for Instagram",
    description:
      "Boost your Instagram authority with high-retention followers, reel views, story views, and organic-looking likes. Built for creators, influencers, and brands looking to trigger the Instagram Explore algorithm safely.",
    cta: "Our Instagram Service",
    accentColor: "#e1306c",
  },
  {
    id: "youtube",
    name: "YouTube",
    icon: "/figma/3f9579151170c3f5569b87f9b86976c34b09f5b3.png",
    title: "Best SMM Panel for YouTube",
    description:
      "Accelerate YouTube channel monetization with 4,000+ watch hours, real subscribers, high-retention video views, and live stream viewers. Every package is tuned for safe channel growth.",
    cta: "Our YouTube Service",
    accentColor: "#ff0000",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    icon: "/figma/f5230a12e7faedd81e3dc1c781a3dde7cdb2bef8.png",
    title: "Best SMM Panel for LinkedIn",
    description:
      "Build B2B credibility and executive presence with targeted LinkedIn connections, company page followers, post reactions, and shares that help your brand stand out.",
    cta: "Our LinkedIn Service",
    accentColor: "#0a66c2",
  },
  {
    id: "twitter",
    name: "X (Twitter)",
    icon: "/figma/06117788ca1a5c7e20686ac93645f6fec7015838.png",
    title: "Best SMM Panel for X (Twitter)",
    description:
      "Amplify your reach on X with fast-starting followers, reposts, impressions, and poll votes. Ideal for Web3 projects, SaaS founders, and media outlets.",
    cta: "Our X (Twitter) Service",
    accentColor: "#f7f2f2",
  },
  {
    id: "tiktok",
    name: "TikTok",
    icon: "/figma/26df8d70839a069a7c635a6731d4291465a8ca44.png",
    title: "Best SMM Panel for TikTok",
    description:
      "Go viral on the For You Page with instant TikTok views, followers, likes, saves, and live stream engagement starting at wholesale rates.",
    cta: "Our TikTok Service",
    accentColor: "#00f2ea",
  },
  {
    id: "telegram",
    name: "Telegram",
    icon: "/figma/2a9cb832610861116a0611b50f9dad15a319ff37.png",
    title: "Best SMM Panel for Telegram",
    description:
      "Grow active Telegram channels and groups with zero-drop members, post views, reactions, and bot starts delivered within minutes.",
    cta: "Our Telegram Service",
    accentColor: "#26a5e4",
  },
  {
    id: "spotify",
    name: "Spotify",
    icon: "/figma/b3708da3e401427e554eefb6fd65a3f8a22c3820.png",
    title: "Best SMM Panel for Spotify",
    description:
      "Promote your tracks, albums, and podcasts with country-targeted Spotify streams, monthly listeners, and playlist followers.",
    cta: "Our Spotify Service",
    accentColor: "#1db954",
  },
  {
    id: "soundcloud",
    name: "Sound Cloud",
    icon: "/figma/c6853580d50c77bbe04da0a9dc13e7c8f6cc1e42.png",
    title: "Best SMM Panel for SoundCloud",
    description:
      "Get your music heard with real-looking SoundCloud plays, reposts, likes, and followers to help independent artists break through.",
    cta: "Our SoundCloud Service",
    accentColor: "#ff5500",
  },
  {
    id: "threads",
    name: "Threads",
    icon: "/figma/1dcd5d6884ae20ce03b071f00ae26e38bd461afd.png",
    title: "Best SMM Panel for Threads",
    description:
      "Build momentum on Meta's fastest-growing conversation app with Threads followers, likes, and reposts at unbeatable prices.",
    cta: "Our Threads Service",
    accentColor: "#f7f2f2",
  },
  {
    id: "discord",
    name: "Discord",
    icon: "/figma/559f1401f22cab638fb67c5c438e1f575ff209ff.png",
    title: "Best SMM Panel for Discord",
    description:
      "Populate your community server with online/offline Discord members, server boosts, and active reactions tailored for gaming and Web3.",
    cta: "Our Discord Service",
    accentColor: "#5865f2",
  },
  {
    id: "traffic",
    name: "Traffic",
    icon: "/figma/06cb5c671c89f9a84190faa7d1fed9de3981d61e.png",
    title: "Best SMM Panel for Website Traffic",
    description:
      "Drive geo-targeted organic, social, and referral website traffic from 20+ countries to boost analytics and campaign performance.",
    cta: "Our Traffic Service",
    accentColor: "#ff8a3d",
  },
  {
    id: "shopee",
    name: "Shopee",
    icon: "/figma/22f6ccde70e5593df04a9f142941146ad49a41fe.png",
    title: "Best SMM Panel for Shopee",
    description:
      "Increase store credibility and product visibility across Southeast Asia with Shopee shop followers, product likes, and live views.",
    cta: "Our Shopee Service",
    accentColor: "#ee4d2d",
  },
];

export const HOW_TO_STEPS = [
  {
    step: 1,
    title: "Sign Up",
    description: "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
    cta: "Sign Up Now",
    primary: true,
  },
  {
    step: 2,
    title: "Add Funds",
    description: "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
    cta: "Check Payment Methods",
    primary: false,
  },
  {
    step: 3,
    title: "Browse Our Services",
    description: "4,562+ services across 12 platforms — find the right service for your campaign.",
    cta: "Check Our Service",
    primary: false,
  },
  {
    step: 4,
    title: "Place Your Order",
    description: "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.",
    cta: "Sign Up Now",
    primary: false,
  },
  {
    step: 5,
    title: "Get Result",
    description: "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
    cta: "Sign Up Now",
    primary: false,
  },
];

export const KEY_FEATURES = [
  {
    title: "API Integration",
    icon: "/figma/b208500410559cf2e06fedd4a08a50a540b8ad46.png",
    description:
      "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
  },
  {
    title: "Mass Order",
    icon: "/figma/f1a95dd2feb99d88ed6ce2a18ba99cecbc73a4cc.png",
    description:
      "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.",
  },
  {
    title: "Drip Feed System",
    icon: "/figma/5974df13b8163e9a349da9571ea69bddc6296072.png",
    description:
      "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
  },
];

export const KEY_POWER_CARDS = [
  {
    title: "High-Quality Engagements",
    description:
      "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.",
    icon: "/figma/08791c396bb1255b50c84a0db31acf5a2378faef.png",
    variant: "dark-to-orange" as const,
  },
  {
    title: "Wide Range of Services",
    description:
      "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.",
    icon: "/figma/b81553169093a0106e17014a1876bc88e9126eea.png",
    variant: "orange-to-dark" as const,
  },
  {
    title: "User-Friendly Dashboard",
    description:
      "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance",
    icon: "/figma/26df8d70839a069a7c635a6731d4291465a8ca44.png",
    variant: "dark-to-orange" as const,
  },
  {
    title: "Cost-Effective SMM Services (From $0.01)",
    description:
      "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.",
    icon: "/figma/d000e36e1d395d3eb0687e22d679495f2bac82b8.png",
    variant: "dark-to-orange" as const,
  },
  {
    title: "10+ methods Payment Systems",
    description:
      "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.",
    icon: "/figma/5a8f297e1d59dfa091a279ddb47616c24cf3638b.png",
    variant: "orange-to-dark" as const,
  },
  {
    title: "Orders start in 1 minute",
    description:
      "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.",
    icon: "/figma/75a55d7110725f23fc20cd21eedcfc5ec14a95d6.png",
    variant: "dark-to-orange" as const,
  },
  {
    title: "Avg response under 5 minutes (24/7 Support)",
    description:
      "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.",
    icon: "/figma/882a627ec3448be122e14568093d0b8d02e711f8.png",
    variant: "dark-to-orange" as const,
  },
  {
    title: "Refund Opportunity",
    description:
      "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.",
    icon: "/figma/17f5a73c9d1238adaee52519857995f5c692619a.png",
    variant: "orange-to-dark" as const,
  },
  {
    title: "Country-Specific Services",
    description:
      "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.",
    icon: "/figma/304e55e288ede6719986d73750dad0d8aa82105f.png",
    variant: "dark-to-orange" as const,
  },
];

export const WHO_CAN_BENEFIT = [
  {
    title: "Digital Marketing Agencies",
    description:
      "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.",
  },
  {
    title: "E-commerce & Local Businesses",
    description:
      "Social proof drives conversions. Local shops and online stores use Inforisen to build credible page likes, product engagement, and video views so new customers trust their brand at first glance.",
  },
  {
    title: "Influencers & Content Creators",
    description:
      "Break through early algorithm plateaus on Instagram, TikTok, and YouTube. Kickstart new uploads with fast-starting views and engagement while keeping growth natural with automatic drip feed.",
  },
  {
    title: "Musicians & Artists",
    description:
      "Promote new releases across Spotify, SoundCloud, YouTube, and TikTok simultaneously. Boost streams, playlist saves, and track visibility to reach new listeners worldwide.",
  },
  {
    title: "Startups & New Brands",
    description:
      "Launch with authority from day one. Establish an active, credible presence across LinkedIn, X (Twitter), Facebook, and Instagram without burning your seed marketing budget.",
  },
  {
    title: "Non-Profits & Event Organisers",
    description:
      "Spread awareness for community drives, webinars, and live events quickly with targeted reach, event responses, and live stream viewers.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Emily",
    role: "Social Media Influencer",
    avatar: "/figma/15d861844e791ea75213f393f4923de5e190366d.png",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    name: "Zin Min Khant",
    role: "Business Owner",
    avatar: "/figma/53f521963d52ef9f1b71e8fb4ab82a6f12b43c86.png",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    name: "Aisha Rahman",
    role: "Agency Founder",
    avatar: "/figma/4cf00580165433af14b41bbf0570afaebb451f59.png",
    quote:
      "Our agency processes hundreds of client orders weekly via the REST API. Instant balance updates, under 5-minute Telegram support, and wholesale pricing have doubled our margins.",
  },
  {
    name: "Marcus Chen",
    role: "Digital Marketer",
    avatar: "/figma/15d861844e791ea75213f393f4923de5e190366d.png",
    quote:
      "Drip feed delivery and country-specific targeting make Inforisen stand out from every other panel we've tested. Orders start in under a minute and drop rates stay minimal.",
  },
  {
    name: "Sophia Martinez",
    role: "E-Commerce Brand Owner",
    avatar: "/figma/53f521963d52ef9f1b71e8fb4ab82a6f12b43c86.png",
    quote:
      "We launched our new skincare store and used Inforisen for Instagram Reels and Facebook page growth. Fast delivery, zero password needed, and instant Visa deposits made everything effortless.",
  },
  {
    name: "Tariqul Islam",
    role: "SMM Reseller & Child Panel Owner",
    avatar: "/figma/4cf00580165433af14b41bbf0570afaebb451f59.png",
    quote:
      "Running my own child panel with bKash & Nagad support has been a game-changer. Wholesale rates, 24/7 Telegram support under 5 minutes, and automated API fulfillment.",
  },
];

export const COUNTRIES = [
  {
    side: "left" as const,
    title: "Best SMM Panel in the USA",
    description:
      "YouTube dominates social media growth in the US market. Inforisen covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.",
  },
  {
    side: "right" as const,
    title: "Best SMM Panel in India",
    description:
      "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. Inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
  },
  {
    side: "left" as const,
    title: "Best SMM Panel in Bangladesh",
    description:
      "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.",
  },
  {
    side: "right" as const,
    title: "Best SMM Panel in the UK",
    description:
      "Facebook remains the dominant platform for UK businesses and brands. Inforisen provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.",
  },
];

export const COUNTRY_FLAGS = [
  { name: "USA", src: "/figma/dbd2f9bc11aeebed1218421ee6267ac4ee54bc37.png" },
  { name: "India", src: "/figma/57924062d1588b4cfc10be860ef7e0999739cfc2.png" },
  { name: "Bangladesh", src: "/figma/820de3f82a3a16ae6f12b3f64a20926d0a94289b.png" },
  { name: "United Kingdom", src: "/figma/09922e6a0fcd0ad7ccf98ae41973d30e7e1bd48b.png" },
];

export const FAQS = [
  {
    question: "What is an SMM panel?",
    answer:
      "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
  },
  {
    question: "Is my account safe? Do you need my password?",
    answer:
      "Your account is 100% safe. We never ask for your password, login credentials, or bank details. All we need is the public link or username for the post or profile you want to promote.",
  },
  {
    question: "How fast does delivery start?",
    answer:
      "Most orders start within 1 minute of placement. Each service lists its estimated start time and delivery speed upfront before you order.",
  },
  {
    question: "Do you offer refills?",
    answer:
      "Yes! Many of our services include an automatic or one-click refill guarantee (30 to 365 days depending on the package) if any natural drop occurs.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "Every order is covered. If an order fails, delivers partially, or has a payment issue, you can request a refund directly from your dashboard or support, and it is credited to your panel balance within 12 hours.",
  },
  {
    question: "What is drip feed delivery?",
    answer:
      "Drip feed spreads your order delivery gradually over time instead of all at once, making your growth look organic and natural.",
  },
  {
    question: "What is the minimum order?",
    answer:
      "Services start at just $0.01 per 1,000 units, with minimum orders typically starting at 100 units so you can test any service affordably.",
  },
];

export const BLOG_POSTS = [
  {
    date: "Sunday, 08 Mar 2026",
    badge: "Smm Panel",
    title: "What is SMM Panel? Why SMM Panels are important in 2024?",
    excerpt:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...",
    image: "/figma/a10cc74a90ac26d1de7c70d7f47d09f4797217f4.png",
  },
  {
    date: "Sunday, 08 Mar 2026",
    badge: "Marketing",
    title: "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from",
    excerpt:
      "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments,...",
    image: "/figma/c1899c75cc22b68e626de30cc7f001f434c6700d.png",
  },
  {
    date: "Sunday, 08 Mar 2026",
    badge: "Smm Panel",
    title: "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    excerpt:
      "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...",
    image: "/figma/044b3784ff4fad0e55d81ce83ef26f3e71f63ccf.jpg",
  },
];

export interface GatewayLogoItem {
  name: string;
  brand?: "visa" | "mastercard" | "amex" | "unionpay" | "bkash" | "nagad";
  img?: string;
}

export const PAY_STATION_LOGOS: GatewayLogoItem[] = [
  { name: "Visa", brand: "visa" },
  { name: "Mastercard", brand: "mastercard" },
  { name: "American Express", brand: "amex" },
  { name: "UnionPay", brand: "unionpay" },
  { name: "bKash", brand: "bkash" },
  { name: "Nagad", brand: "nagad" },
  { name: "Rocket", img: "/figma/0978bfeec974a651150cc4ff3b18225a255d2eb6.png" },
  { name: "Upay", img: "/figma/238d4244d7ae205f7737f0f05d74e3a07e530fa9.png" },
  { name: "Bank 1", img: "/figma/1556dd117fafe6f6b65c1389019a4a12087a0089.png" },
  { name: "Bank 2", img: "/figma/407b5a44fe953b9f00218b762ce7d3acb0d163e3.png" },
  { name: "Bank 3", img: "/figma/588df7477bf90600be09acc7d0e2a324b35eb5bc.png" },
  { name: "Bank 4", img: "/figma/86c08f757c90d717e76cea0f4f9f4e3bd7f0d85d.png" },
  { name: "Bank 5", img: "/figma/3e00ceb1c166d349635d418984ff14c9b9700373.png" },
  { name: "CityTouch", img: "/figma/0b0b193f8227e72d419a296571836a0e78c918fc.png" },
  { name: "Bank 6", img: "/figma/4d75b996018dea2821e994690cd617269f1450b8.png" },
  { name: "Bank 7", img: "/figma/e3532d98ca50c364237045456f6d186ef8b68138.png" },
];

export const EPS_LOGOS: GatewayLogoItem[] = [
  { name: "Visa", brand: "visa" },
  { name: "Mastercard", brand: "mastercard" },
  { name: "American Express", brand: "amex" },
  { name: "Gateway Partner", img: "/figma/709fe1b81587915b402d1e21602bfaeb43baa9c4.png" },
  { name: "UnionPay", brand: "unionpay" },
  { name: "Rocket", img: "/figma/0978bfeec974a651150cc4ff3b18225a255d2eb6.png" },
  { name: "Bank 1", img: "/figma/1556dd117fafe6f6b65c1389019a4a12087a0089.png" },
  { name: "bKash", brand: "bkash" },
  { name: "Bank 2", img: "/figma/407b5a44fe953b9f00218b762ce7d3acb0d163e3.png" },
  { name: "Bank 8", img: "/figma/14a4573d77933361124bceb62b6294eb8ac6d4da.png" },
  { name: "Nagad", brand: "nagad" },
  { name: "Bank 7", img: "/figma/e3532d98ca50c364237045456f6d186ef8b68138.png" },
  { name: "Upay", img: "/figma/238d4244d7ae205f7737f0f05d74e3a07e530fa9.png" },
  { name: "Bank 4", img: "/figma/86c08f757c90d717e76cea0f4f9f4e3bd7f0d85d.png" },
];
