export interface GoogleRatingSummary {
  rating: number;
  reviewCount: number;
  googleMapsUrl: string;
}

export interface GoogleReview {
  id: string;
  author: string;
  badge: string;
  rating: number;
  accentColor: string;
  quote: string;
}

export const GOOGLE_RATING_SUMMARY: GoogleRatingSummary = {
  rating: 4.6,
  reviewCount: 77,
  googleMapsUrl:
    "https://maps.google.com/?q=Aurora+Fine+Arts+Press+Complex+Bamunimaidam+Guwahati",
};

export const CURATED_GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: "fine-print",
    author: "The Fine Print Printing Press",
    badge: "B2B Trade Partner",
    rating: 5,
    accentColor: "#00B7EB",
    quote:
      "A legit trustworthy Press, on time delivery and ahead of schedule when required, absolutely quality work, we have been in business with Aurora for long now, never disappoints.",
  },
  {
    id: "bhaswati-patowary",
    author: "Dr. Bhaswati P. Patowary",
    badge: "Local Guide · 134 Reviews",
    rating: 5,
    accentColor: "#EC008C",
    quote:
      "Aurora Fine Arts provides the best services in the entire North East. High quality printing and early delivery.",
  },
  {
    id: "rainbow-shine",
    author: "Rainbow Shine Assam",
    badge: "Local Guide · 204 Reviews",
    rating: 5,
    accentColor: "#FFD700",
    quote:
      "Very nice printing house well equipped with modern printing technology. The staff is friendly and highly cooperative.",
  },
  {
    id: "elloid-comm",
    author: "Elloid Communication",
    badge: "Verified Business Client",
    rating: 5,
    accentColor: "#00B7EB",
    quote:
      "One of the best printing press in Guwahati, Assam, in terms of quality, service, price and friendly office environment.",
  },
  {
    id: "murchana-pathak",
    author: "Murchana Pathak",
    badge: "Verified Google Review",
    rating: 5,
    accentColor: "#EC008C",
    quote:
      "The best printing press in Northeast India, providing great quality printing results. Very happy with the response and service. One stop solution for all printing related work.",
  },
  {
    id: "brandon-marbaniang",
    author: "Brandon A Marbaniang",
    badge: "Local Guide · 32 Reviews",
    rating: 5,
    accentColor: "#FFD700",
    quote:
      "They provide the best and premium quality for printing. I recently ordered file folder and am very satisfied with their product quality.",
  },
];
