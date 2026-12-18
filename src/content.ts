import { SodaCanProps } from "@/components/SodaCan";

/**
 * Site-wide SEO / link-preview metadata, edited in code.
 */
export const seo = {
  title: "Nescafé Iced Coffee — Ready to Drink",
  description:
    "Boldly start your day with ready-to-drink Nescafé iced coffee. Crafted with 100% Arabica beans and smooth milk.",
  ogImage: "/og/banner.jpg",
  siteName: "Nescafé",
};

/**
 * All site copy lives here so the wording can be edited in code
 * instead of the Prismic CMS.
 */
export const content = {
  hero: {
    heading: "Wake",
    subheading:
      "Boldly start your day.",
    buttonText: "Shop the range",
    buttonHref: "#shop",
    secondHeading: "Start your day your way",
    secondBody:
      "Infuse every moment with our vibrant, ready-to-drink iced coffee. Crafted with 100% Arabica beans and smooth milk, this delicious brew is here to be your new morning best friend.",
  },
  carousel: {
    heading: "Choose Your Brew",
  },
  alternatingText: [
    {
      heading: "100% Arabica beans",
      body: "Every single can begins with carefully selected, high-altitude Arabica coffee beans that are expertly slow-roasted to unlock rich, nuanced aromas. Brewed to perfection for a naturally smooth, well-balanced finish without any bitterness, it delivers a deeply satisfying, chilled coffee experience that is completely ready to enjoy straight from the fridge whenever cravings hit.",
    },
    {
      heading: "Real dairy, real smooth",
      body: "We thoughtfully blend our signature, full-bodied coffee extract with rich, real dairy milk to create a velvety, indulgent texture in every sip. Designed to replicate the comfort of your favorite local café, this creamy cold coffee eliminates the need for brewing, mixing, or waiting—giving you effortless, barista-style refreshment wherever your day takes you.",
    },
    {
      heading: "No artificial flavours",
      body: "Crafted for coffee lovers who appreciate genuine quality, every batch relies strictly on bold coffee and clean, natural ingredients with nothing to hide. By leaving out synthetic syrups, fake essences, and unnecessary additives, we ensure that the pure, authentic roast character shines through clearly from your very first sip down to the last drop.",
    },
    {
      heading: "Wake boldly",
      body: "Nobody wants a slow, uninspired morning or a sluggish afternoon dragging down their momentum. Infuse your daily routine with a vibrant, ice-cold Nescafé can made to awaken your senses on demand. Whether you are commuting to work, cramming for deadlines, or heading outdoors, it delivers crisp, energizing refreshment right in your hand.",
    },
  ],
  skyDive: {
    sentence: "Love your coffee",
    flavor: "blackCherry" as NonNullable<SodaCanProps["flavor"]>,
  },
};
