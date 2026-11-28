import type { StaticImageData } from "next/image";
import certificate01 from "../../public/images/gallery/certificate-01.jpg";
import certificate02 from "../../public/images/gallery/certificate-02.jpg";
import certificate03 from "../../public/images/gallery/certificate-03.jpg";
import certificate04 from "../../public/images/gallery/certificate-04.jpg";
import certificate05 from "../../public/images/gallery/certificate-05.jpg";
import certificate06 from "../../public/images/gallery/certificate-06.jpg";
import certificate07 from "../../public/images/gallery/certificate-07.jpg";
import certificate08 from "../../public/images/gallery/certificate-08.jpg";
import certificate09 from "../../public/images/gallery/certificate-09.jpg";
import certificate10 from "../../public/images/gallery/certificate-10.jpg";
import distillation from "../../public/images/gallery/factory-2.webp";
import productionFloor from "../../public/images/gallery/factory-3.webp";
import processingRoom from "../../public/images/gallery/factory-processing-room.webp";

export type GalleryGroup = "facility" | "certificates";

export interface GalleryItem {
  id: string;
  image: StaticImageData;
  /** Short caption shown on hover and in the lightbox. */
  title: string;
  alt: string;
  group: GalleryGroup;
  /** Shown in the 3D ring. Keep landscape images only so nothing crops badly. */
  ring?: boolean;
}

export const galleryPage = {
  title: "Gallery",
  eyebrow: "Inside Hayat Herbal",
  intro:
    "A look inside our production facility in Addis Ababa, and the certificates and awards Hayat Cosmo Industry has received.",
  metaDescription:
    "Photos of the Hayat Cosmo Industry production facility in Addis Ababa, plus the trade fair certificates and awards the company has received.",
  banner: { src: "/images/brand/banner-background.jpg", alt: "" },
  ring: {
    title: "Highlights",
    subtitle:
      "Drag, swipe or use the arrows to turn the carousel. Select the front image to enlarge it.",
  },
  groups: {
    facility: {
      title: "Our Facility",
      subtitle: "Where our oils are distilled, pressed, mixed and filled.",
    },
    certificates: {
      title: "Certificates & Awards",
      subtitle: "Recognition from trade fairs, industry bodies and export programmes.",
    },
  } satisfies Record<GalleryGroup, { title: string; subtitle: string }>,
};

export const galleryItems: GalleryItem[] = [
  {
    id: "distillation-unit",
    image: distillation,
    title: "Steam distillation unit",
    alt: "Stainless-steel steam distillation unit used to extract essential oils at the Hayat facility",
    group: "facility",
    ring: true,
  },
  {
    id: "processing-room",
    image: processingRoom,
    title: "Processing room",
    alt: "Processing room with stainless-steel mixing tanks and a long table of freshly filled green bottles",
    group: "facility",
    ring: true,
  },
  {
    id: "production-floor",
    image: productionFloor,
    title: "Production floor",
    alt: "The Hayat production floor with mixing tanks, a filling table and the finished goods store",
    group: "facility",
    ring: true,
  },
  {
    id: "export-ready-europe",
    image: certificate10,
    title: "Ready for Export to Europe",
    alt: "Import Promotion Desk certificate naming Hayat Cosmo Industry PLC as ready for export to Europe",
    group: "certificates",
  },
  {
    id: "foreign-exchange-award",
    image: certificate09,
    title: "Foreign exchange earning award, 2019/2020",
    alt: "Certificate of Appreciation from the Food, Beverage and Pharmaceutical Industry Development Institute to Hayat Cosmo Industry PLC for better performance in foreign exchange earning in 2019/2020",
    group: "certificates",
    ring: true,
  },
  {
    id: "addis-labor-bureau",
    image: certificate02,
    title: "Addis Ababa Labor, Enterprise & Industry Development Bureau",
    alt: "Certificate of thanks and recognition in Amharic from the Addis Ababa Labor, Enterprise and Industry Development Bureau to Hayat Cosmetics",
    group: "certificates",
    ring: true,
  },
  {
    id: "addis-manufacturing-fair-2018",
    image: certificate06,
    title: "2nd Addis Manufacturing Trade Fair & Bazaar, 2018",
    alt: "Certificate of Appreciation for taking part in the 2nd Addis Manufacturing Trade Fair and Bazaar, May 4 to 6, 2018",
    group: "certificates",
    ring: true,
  },
  {
    id: "ethio-chamber-fair-2016",
    image: certificate04,
    title: "9th Ethio-Chamber International Trade Fair, 2016",
    alt: "Ethiopian Chamber of Commerce and Sectoral Associations certificate of participation in the 9th Ethio-Chamber International Trade Fair, November 10 to 14, 2016, Addis Ababa",
    group: "certificates",
    ring: true,
  },
  {
    id: "cooperatives-exhibition-2019",
    image: certificate03,
    title: "6th National Cooperatives Exhibition, 2019",
    alt: "Certificate of participation in the 6th National Cooperatives Exhibition, Bazaar and Symposium, 2019",
    group: "certificates",
    ring: true,
  },
  {
    id: "cooperatives-exhibition-2018",
    image: certificate08,
    title: "National Cooperatives Exhibition, 2018",
    alt: "Certificate of participation in the National Cooperatives Exhibition, Bazaar and Symposium, February 2018",
    group: "certificates",
  },
  {
    id: "intellect-exhibition",
    image: certificate07,
    title: "2nd Intellect Exhibition",
    alt: "Certificate of participation in Amharic from the 2nd Intellect Exhibition",
    group: "certificates",
  },
  {
    id: "hiyaw-promotion",
    image: certificate05,
    title: "Hiyaw Promotion and Entertainment",
    alt: "Certificate in Amharic from Hiyaw Promotion and Entertainment",
    group: "certificates",
  },
  {
    // TODO: confirm with client — issued to an individual (see OPEN-QUESTIONS #12)
    id: "itc-export-marketing",
    image: certificate01,
    title: "ITC SME Trade Academy: Export Marketing Strategy",
    alt: "International Trade Centre SME Trade Academy certificate of achievement for the course Setting up an Export Marketing Strategy",
    group: "certificates",
  },
];
