import type { Offer } from "@/types";

// validUntil dates are set relative to now for demo purposes
const now = new Date();
const inTwoDays = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000);
const inFiveDays = new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000);
const inOneDay = new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000);

export const offers: Offer[] = [
  {
    id: "offer-1",
    title: "Weekend Brunch Special",
    description:
      "Enjoy a complimentary glass of Prosecco with every brunch order over $40. The perfect Saturday morning indulgence.",
    discount: "FREE PROSECCO",
    validUntil: inTwoDays,
    image:
      "https://images.pexels.com/photos/12181763/pexels-photo-12181763.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Limited Time",
  },
  {
    id: "offer-2",
    title: "Chef's Table Experience",
    description:
      "Book our exclusive 7-course tasting menu for 2 and save 20%. Includes wine pairing by our sommelier.",
    discount: "20% OFF",
    validUntil: inFiveDays,
    image:
      "https://images.pexels.com/photos/4253292/pexels-photo-4253292.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Exclusive",
  },
  {
    id: "offer-3",
    title: "Happy Hour Cocktails",
    description:
      "Every evening from 5–7 PM, enjoy our signature cocktails at half price. Discover your new favorite drink.",
    discount: "50% OFF",
    validUntil: inOneDay,
    image:
      "https://images.pexels.com/photos/8084688/pexels-photo-8084688.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Daily Offer",
  },
];
