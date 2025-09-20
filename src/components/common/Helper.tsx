import { Plan } from "../pricing/Plans";
import {
  BookIcon,
  ChartIcon,
  InstagramIcon,
  LowBattery,
  RepeatIcon,
  TikTokIcon,
  TimeIcon,
  YoutubeIcon,
} from "./Icons";

export const plans: Plan[] = [
  {
    name: "Activate",
    monthly: 9,
    annual: 7,
    description:
      "Own your ehko to show up 24/7 by turning all of your content/knowledge into AI-powered conversation",
    forWhom: "For those looking to beat burnout",
    time: "per month",
    cta: "Reserve your spot",
    href: "https://api.leadconnectorhq.com/widget/form/QGXI8lBAHN5lSfZsZFfT",
  },
  {
    name: "Elevate",
    monthly: 49,
    annual: 39,
    description:
      "Upgrade your ehko to enable live chat takeovers and access analytics (from clicks and conversion to identifying top Subscribers)",
    forWhom: "For those looking to take their ehko to the next level",
    time: "per month",
    cta: "Reserve your spot",
    href: "https://api.leadconnectorhq.com/widget/form/ISx3ibSrfnSChBU2QyGR",
  },
  {
    name: "Accelerate",
    monthly: 99,
    annual: 79,
    description:
      "Supercharge your ehko to generate new content ideas automatically and get featured to expand your reach",
    popular: true,
    forWhom:
      "For those looking to grow faster with insight driven content and expanded reach",
    time: "per month",
    cta: "Reserve your spot",
    href: "https://api.leadconnectorhq.com/widget/form/ffBySH4qnT6QKyYjpeKZ",
  },
  {
    name: "Delegate",
    monthly: 499,
    annual: 499,
    description:
      "Hand off your ehko for full technical setup, white-glove integrations, and a dedicated Creator Success team",
    forWhom:
      "For those creating at the highest level, primed for intelligent amplification",
    time: "Starting at $499 per month, minimum 12 month commitment",
    cta: "Reserve your spot",
    href: "https://api.leadconnectorhq.com/widget/form/3035g0PE0KI4MtNRiif7",
  },
];

export const benefitsHeaders = [
  "Activate",
  "Everything in Activate",
  "Everything in Elevate",
  "Everything in Accelerate",
];

export const benefitsBody = [
  [
    {
      text: "100K",
      highlight: true,
      suffix: " Training Words",
      tooltip: `
      Automatically connect your 
      social media content and 
      upload coaching/other 
      business/personal life 
      materials, so your ehko is 
      the best amplification of you`,
    },
    {
      text: "Identity Verification",
      tooltip: `
      Get verified and start your 
      ehko knowing your identity 
      and content are protected`,
    },
    {
      text: "Custom Branding",
      tooltip: `
      Customize your ehko chat 
      with logos, colors, bios, and 
      social links for a fully 
      branded experience`,
    },
    {
      text: "Boost Sales",
      tooltip: `
      Highlight your (and any 
      affiliate) products and 
      services`,
    },
    {
      text: "Promote Partners",
      tooltip: `
      Spotlight your agency or 
      brand partners (sonsorships, 
      collaborations, etc.)`,
    },
    {
      text: "Community Page",
      tooltip: `Get listed on the ehko 
      Community Page so you're 
      visible to new subscribers 
      searching for creators in 
      your niche`,
    },
    {
      text: "Affiliate Program",
      tooltip: `Earn 100% of ehko’s share 
        of revenue from any creator 
        you refer for their first 3 
       months on the platform. The 
        more they earn, the more you earn`,
    },
  ],
  [
    {
      text: "1M",
      highlight: true,
      suffix: " Training Words",
      tooltip: `
      Automatically connect your 
      social media content and 
      upload coaching/other 
      business/personal life 
      materials, so your ehko is 
      the best amplification of you`,
    },
    {
      text: "Live Chat Takeovers",
      tooltip: `Monitor conversations as 
     they happen and jump in 
     anytime to engage directly 
     with your ehko Subscribers`,
    },
    {
      text: "Metrics Visualized",
      tooltip: `Data to showcase your 
impact (conversion, 
opportunities in your niche) 
to brands, partners, and 
your team `,
    },
  ],
  [
    {
      text: "10M",
      highlight: true,
      suffix: " Training Words",
      tooltip: `
      Automatically connect your 
      social media content and 
      upload coaching/other 
      business/personal life 
      materials, so your ehko is 
      the best amplification of you`,
    },
    {
      text: "Get Featured",
      tooltip: `Stand out with priority 
          placement on the ehko 
          Community Page for your 
          first week in Accelerate and 
          ongoing visibility boosts 
          based on performance and 
          discovery trends`,
    },
    {
      text: "Content Generation",
      tooltip: `Stop guessing what to post. 
For the first time, have 
direction when creating new 
content that focus on the 
top topics your audience 
cares about most based on 
real conversations with your ehko.`,
    },
  ],
  [
    {
      text: "Unlimited",
      highlight: true,
      suffix: " Training Words",
      tooltip: `
      Automatically connect your 
      social media content and 
      upload coaching/other 
      business/personal life 
      materials, so your ehko is 
      the best amplification of you`,
    },
    {
      text: "White-Glove Service",
      tooltip: `Hands-on setup and a 
dedicated Creator Success 
team to get your ehko live, 
optimized, and fully 
amplified `,
    },
    {
      text: "Integrations",
      tooltip: `We’ll handle in-scope 
integrations and reporting 
setup to connect your ehko 
seamlessly with the rest of 
your creator tool bench`,
    },
  ],
];

export const footerArray = [
  {
    title: "Company",
    links: [{ label: "About", href: "https://ehko.ai/about-us" }],
  },
  {
    title: "Resources",
    links: [
      { label: "Privacy Policy", href: "https://ehko.ai/privacy-policy" },
      { label: "Terms of Service", href: "https://ehko.ai/terms-of-service" },
      { label: "Accessibility", href: "https://ehko.ai/accessibility" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "hi@ehko.ai", href: "mailto:hi@ehko.ai" },
      {
        label: "Schedule an intro",
        href: "https://api.leadconnectorhq.com/widget/booking/BrEikNdiF45PTUDRY9hV",
      },
    ],
  },
];
export const footerSocialsIcon = [
  { icon: <InstagramIcon />, href: "https://www.instagram.com/ehko.ai/" },
  { icon: <TikTokIcon />, href: "https://www.tiktok.com/@ehko.ai" },
  { icon: <YoutubeIcon />, href: "https://www.youtube.com/@ehko_ai" },
];

export const navLinks = [
  { href: "/pricing", label: "Pricing" },
  { href: "https://ehko.ai/know-this", label: "Blog" },
  { href: "https://ehko.ai/about-us", label: "About us" },
];

export const continueLogoSliderData = [
  "/assets/images/svg/miami.svg",
  "/assets/images/svg/miami-made.svg",
  "/assets/images/svg/emerge.svg",
  "/assets/images/svg/creator-hub.svg",
  "/assets/images/svg/mission-media.svg",
];

export const burnoutSliderData = [
  {
    title: "“I’m burning out”",
    icon: <LowBattery />,
    description:
      "Caught in a constant cycle of content pressure and algorithm anxiety? If you stop posting, you feel like you’ll disappear. There’s no space for rest, reflection, or real creativity. Just endless output.",
    message:
      "... you stay present with your audience without sacrificing your mental health. You create with energy, not obligation. Even when you step back, your value keeps showing up.",
  },
  {
    title: "“My best content is getting buried.”",
    icon: <BookIcon />,
    description:
      "Years of valuable posts, videos, and insights are lost in the scroll. You keep reposting or resharing what already worked once. It feels like a waste.",
    message:
      "... your past work keeps working. Your content continues to teach, convert, and inspire even when you’re offline.",
  },
  {
    title: "“I’m struggling to monetize consistently.”",
    icon: <ChartIcon />,
    description:
      "You’ve built trust and deliver real value, but your income still feels unpredictable. Courses, brand deals, and one-on-one work feel too complex or too salesy.",
    message:
      "... you monetize in a way that feels natural and aligned. Your audience contributes because the value is clear, not because you pushed them through a funnel.",
  },
  {
    title: "“I need to grow, but I don’t have the time.”",
    icon: <TimeIcon />,
    description:
      "Between content creation, DMs, client work, and admin, there’s no time to experiment or try new things. You’re capped by your own capacity.",
    message:
      "... you unlock new reach and opportunities without adding more to your workload. Your brand expands while you stay focused where it matters. ",
  },
  {
    title: "“I’m stuck repeating myself.”",
    icon: <RepeatIcon />,
    description:
      "You explain the same ideas over and over to new clients, leads, or followers. It’s exhausting and limits your ability to grow.",
    message:
      "... you automate your core knowledge so you can focus on deeper, more impactful work.",
  },
];

export const creatorsSliderData = [
  {
    username: "@soniapetecka",
    description: "Leading Subconscious & Human Design Coach ",
    image: "/assets/images/homepage/webp/creator-image-1.webp",
  },
  {
    username: "@movementberny",
    description: "Globally Recognized Ashtanga Teacher",
    image: "/assets/images/homepage/webp/creator-image-2.webp",
  },
  {
    username: "@gogoa_studio",
    description: "Trendsetting, Nature-Forward Graphic Designer",
    image: "/assets/images/homepage/webp/creator-image-3.webp",
  },
  {
    username: "@fitnessa.me",
    description: "Specialized Prenatal & Postpartum Personal Trainer",
    image: "/assets/images/homepage/webp/creator-image-4.webp",
  },
  {
    username: "@marvelbishop",
    description: "Rated Podcaster, Content Strategist and Media Coach",
    image: "/assets/images/homepage/webp/creator-image-5.webp",
  },
  {
    username: "@veronica.design.studio",
    description: "Star Interior Designer Enabling Spirituality/Inner Peace",
    image: "/assets/images/homepage/webp/creator-image-6.webp",
  },
  {
    username: "@healing.with.iris",
    description: "Top Massage Therapist & Level II Reiki Healer",
    image: "/assets/images/homepage/webp/creator-image-7.webp",
  },
  {
    username: "@barilymanlove",
    description: "Thought Leader, Author & Founder of Meet to Marry",
    image: "/assets/images/homepage/webp/creator-image-8.webp",
  },
  {
    username: "@ignitepathcoach",
    description: "Certified Ignite Your Path Career Coach",
    image: "/assets/images/homepage/webp/creator-image-9.webp",
  },
];

export const yourSplits = [
  { label: "Your split:", value: "40%" },
  { value: "60%" },
  { value: "80%" },
  { value: "80%" },
];

export const ourSplits = [
  { label: "Your split:", value: "60%" },
  { value: "40%" },
  { value: "20%" },
  { value: "20%" },
];
