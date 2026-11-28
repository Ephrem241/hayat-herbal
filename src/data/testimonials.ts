export interface Testimonial {
  name: string;
  location: string;
  quote: string;
  rating: number;
}

/** Real customer testimonials from the existing site. Never add invented ones. */
export const testimonials: Testimonial[] = [
  {
    name: "Hikma Seman",
    location: "Addis Ababa",
    quote:
      "I have been using Hayat Black Cumin Oil for years. It helps a lot with my overall health.",
    rating: 5,
  },
  {
    name: "Merima Mohammed",
    location: "Addis Ababa",
    quote: "This product is amazing for fighting the common cold.",
    rating: 5,
  },
  {
    name: "Tigist",
    location: "Addis Ababa",
    quote:
      "I use Hayat Black Cumin Oil for my skin and hair, mixed with my olive oil, and I get great results.",
    rating: 5,
  },
];
