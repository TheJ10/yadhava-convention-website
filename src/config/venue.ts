/**
 * Central venue configuration.
 *
 * Every piece of real-world data (contact details, capacities, addresses,
 * copy) lives here so the rest of the codebase never hardcodes content.
 *
 * Facts below marked "Verified" come from client-supplied information and
 * are safe to display as-is. Anything still marked PLACEHOLDER has not
 * been confirmed and must not be treated as real — search this file for
 * "PLACEHOLDER" prior to going live.
 */

/** Strips spaces/punctuation from a phone number for tel:/wa.me links. */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
export const waHref = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;

export const venue = {
  name: "Yadhava Convention Centre",
  shortName: "Yadhava",
  tagline: "A convention centre for weddings and celebrations.",
  established: "2024", // Verified

  logo: {
    src: "/media/logo/yadhava-emblem.png",
    alt: "Yadhava Convention Centre — official emblem",
    // Original asset is a circular emblem, roughly square (1:1).
    width: 512,
    height: 512,
  },

  contact: {
    phone: "+91 73977 87232", // Verified
    phoneSecondary: "+91 91506 29746", // Verified
    whatsapp: "+91 73977 87232", // Verified (same as primary phone)
    email: "enquiries@yadhavaconventioncentre.com", // PLACEHOLDER — confirm official email
    address: {
      // Verified landmark/road references. Full postal address (street
      // number, city, PIN) has not been supplied — do not invent it.
      line1: "Near Nallur Tollgate, Pine Tree Hotel Compound",
      line2: "NH – Kolkata Highway", // PLACEHOLDER — confirm city/state/PIN
    },
    mapsUrl: "", // PLACEHOLDER — Google Maps share link
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],

  // Distinct from the "Contact" nav link: this jumps straight to the
  // enquiry form on the Contact page instead of opening a duplicate page.
  enquireCta: { label: "Make an Enquiry", href: "/contact#enquiry" },
} as const;

/**
 * Hero media configuration.
 *
 * The Hero component reads this object and renders whichever `type` is
 * set — swap the value here (and supply real assets under /public/media)
 * to change the hero without touching component code.
 */
export type HeroMediaSource =
  | {
      type: "video";
      sources: { src: string; type: string }[];
      poster: string;
      alt: string;
    }
  | {
      type: "image";
      src: string;
      alt: string;
    }
  | {
      type: "sequence";
      images: { src: string; alt: string }[];
      intervalMs: number;
    };

export type HeroMedia = HeroMediaSource & {
  /**
   * Optional separate mobile asset (a lighter video, or a static image
   * instead of video) — shown below 768px in place of `type`/the fields
   * above. Only one of the two ever loads on a given device. Omit this
   * to show the same asset at every size.
   */
  mobile?: HeroMediaSource;
};

/**
 * Hero text placement. The final cinematic video's composition isn't
 * known yet — the building may end up left, right, or centre-framed —
 * so text position is a config value, not something hardcoded into the
 * component. Change `align` once the real video is in place.
 */
export const heroContent = {
  align: "left" as "left" | "right" | "center",
};

/**
 * Home / About — key facts, verified by the client. Used as a compact
 * strip rather than a large standalone section, and reused on the About
 * page so the two pages don't repeat the same block at the same size.
 */
export const keyFacts = [
  { label: "Established", value: "2024" },
  { label: "Property", value: "2.5 acres" },
  { label: "Mandapam", value: "~40,000 sq. ft." },
  { label: "Guest Capacity", value: "~1,000" },
] as const;

/**
 * Home page — primary spaces. Verified scale and capacity figures only;
 * imagery remains placeholder pending real photography.
 */
export const spaces = [
  {
    name: "The Mandapam",
    description:
      "The main hall — roughly 40,000 sq. ft., accommodating up to 1,000 guests.",
    image: "/media/placeholders/main-hall.svg",
    alt: "Placeholder image of the main mandapam hall — replace with real photography",
  },
  {
    name: "Dining Hall",
    description: "Seating for 600 guests, kept separate from the ceremony space.",
    image: "/media/placeholders/dining.svg",
    alt: "Placeholder image of the dining hall — replace with real photography",
  },
  {
    name: "VIP Dining",
    description: "A private dining room for up to 100 guests.",
    image: "/media/placeholders/stage.svg",
    alt: "Placeholder image of the VIP dining room — replace with real photography",
  },
  {
    name: "Rooms",
    description: "14 rooms available on-site for guests and family.",
    image: "/media/placeholders/lobby.svg",
    alt: "Placeholder image of the guest rooms — replace with real photography",
  },
  {
    name: "VIP Lounge",
    description: "A private lounge seating 50 guests.",
    image: "/media/placeholders/outdoor.svg",
    alt: "Placeholder image of the VIP lounge — replace with real photography",
  },
  {
    name: "Parking",
    description: "On-site parking for 100+ vehicles.",
    image: "/media/placeholders/parking.svg",
    alt: "Placeholder image of the parking area — replace with real photography",
  },
] as const;

/** On-site amenities. Verified by the client. */
export const amenities = [
  "Air Conditioning",
  "CCTV & Security",
  "Generator Backup",
  "Lift",
  "Accessibility",
] as const;

/** Services offered alongside the venue itself. Verified by the client. */
export const services = [
  "Catering",
  "Decoration",
  "Lighting",
  "Sound",
  "DJ / Music",
  "Photography & Videography",
  "Event Planning",
] as const;

/** Home page — events the venue can host. Verified categories only. */
export const experiences = [
  {
    name: "Weddings & Receptions",
    description: "Ceremonies and receptions across the mandapam and dining halls.",
    image: "/media/placeholders/wedding.svg",
    alt: "Placeholder image representing weddings — replace with real photography",
  },
  {
    name: "Engagements",
    description: "Ceremonies suited to the VIP lounge or a partitioned hall.",
    image: "/media/placeholders/engagement.svg",
    alt: "Placeholder image representing engagements — replace with real photography",
  },
  {
    name: "Mehandi & Sangeet",
    description: "Pre-wedding functions with space for music and staging.",
    image: "/media/placeholders/social.svg",
    alt: "Placeholder image representing mehandi and sangeet functions — replace with real photography",
  },
  {
    name: "Anniversaries",
    description: "Family celebrations of any scale.",
    image: "/media/placeholders/reception.svg",
    alt: "Placeholder image representing anniversary celebrations — replace with real photography",
  },
  {
    name: "Corporate Events & Conferences",
    description: "Conferences and corporate gatherings with dining and parking on-site.",
    image: "/media/placeholders/corporate.svg",
    alt: "Placeholder image representing corporate events — replace with real photography",
  },
  {
    name: "Religious Functions",
    description: "Functions of any scale, suited to the mandapam.",
    image: "/media/placeholders/main-hall.svg",
    alt: "Placeholder image representing religious functions — replace with real photography",
  },
  {
    name: "Political Functions",
    description: "Large-capacity gatherings suited to the mandapam.",
    image: "/media/placeholders/gallery-05.svg",
    alt: "Placeholder image representing political functions — replace with real photography",
  },
] as const;

/** Home page — curated gallery preview (subset of the full Gallery page). */
export const galleryPreview = [
  { src: "/media/placeholders/gallery-01.svg", alt: "Placeholder — wide view of the venue", category: "Venue" },
  { src: "/media/placeholders/gallery-03.svg", alt: "Placeholder — wedding ceremony", category: "Weddings" },
  { src: "/media/placeholders/gallery-05.svg", alt: "Placeholder — corporate event setup", category: "Events" },
  { src: "/media/placeholders/gallery-06.svg", alt: "Placeholder — dining hall", category: "Dining" },
  { src: "/media/placeholders/gallery-07.svg", alt: "Placeholder — architectural facade", category: "Architecture" },
] as const;

/** Full Gallery page categories and images. */
export const galleryCategories = [
  "All",
  "Venue",
  "Weddings",
  "Events",
  "Dining",
  "Architecture",
] as const;

export const galleryImages = [
  { src: "/media/placeholders/gallery-01.svg", alt: "Placeholder — venue wide view", category: "Venue" },
  { src: "/media/placeholders/gallery-02.svg", alt: "Placeholder — venue detail", category: "Venue" },
  { src: "/media/placeholders/gallery-03.svg", alt: "Placeholder — wedding ceremony", category: "Weddings" },
  { src: "/media/placeholders/gallery-04.svg", alt: "Placeholder — wedding reception", category: "Weddings" },
  { src: "/media/placeholders/gallery-05.svg", alt: "Placeholder — corporate event", category: "Events" },
  { src: "/media/placeholders/gallery-06.svg", alt: "Placeholder — dining hall", category: "Dining" },
  { src: "/media/placeholders/gallery-07.svg", alt: "Placeholder — architectural facade", category: "Architecture" },
  { src: "/media/placeholders/gallery-08.svg", alt: "Placeholder — architectural interior", category: "Architecture" },
] as const;

/**
 * Testimonials.
 *
 * DEMO CONTENT — isDemo: true on every entry. The client has not yet
 * supplied real testimonials. These exist only so the section's design
 * can be reviewed; they must never be presented as real reviews and must
 * never be copied into structured data / SEO markup. Replace `quote`,
 * `name`, and `eventType` per entry (and flip `isDemo` to false) once
 * real feedback is supplied — no other code needs to change.
 */
export const testimonials = [
  {
    isDemo: true,
    quote:
      "[Demo testimonial — placeholder text for layout review only, not a real guest quote.]",
    name: "Demo Guest",
    eventType: "Wedding",
  },
  {
    isDemo: true,
    quote:
      "[Demo testimonial — placeholder text for layout review only, not a real guest quote.]",
    name: "Demo Guest",
    eventType: "Corporate Event",
  },
  {
    isDemo: true,
    quote:
      "[Demo testimonial — placeholder text for layout review only, not a real guest quote.]",
    name: "Demo Guest",
    eventType: "Reception",
  },
] as const;

export const heroMedia: HeroMedia = {
  type: "image",
  // PLACEHOLDER — swap for a real venue photograph (or switch `type` to
  // "video" / "sequence") once photography is supplied.
  src: "/media/hero-placeholder.svg",
  alt: "Placeholder architectural photograph of the Yadhava Convention Centre mandapam — replace with real venue photography",
};
