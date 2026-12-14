import type { NextConfig } from "next";

/**
 * Addresses used by the old Wix site, mapped to their new homes so existing
 * links, bookmarks and search results keep working (permanent 308 redirects).
 * The old sector pages were mislabelled "copy-of-*" copies: copy-of-commercial
 * actually showed Educational work, and so on.
 */
const legacy: [string, string][] = [
  ["/about-us", "/about"],
  ["/directors", "/about#directors"],
  ["/team", "/about#team"],
  ["/the-way-we-work", "/about#approach"],
  ["/the-design-process", "/about#approach"],
  ["/key-stages-of-a-project", "/about#approach"],
  ["/csr", "/about"],
  ["/our-clients", "/projects"],
  ["/careers", "/contact#careers"],
  ["/what-we-do", "/about#services"],
  ["/architecture", "/about#services"],
  ["/interiors", "/about#services"],
  ["/master-planning", "/about#services"],
  ["/project-management", "/about#services"],
  ["/consortium-consultancy", "/about#services"],
  ["/commercial", "/projects?sector=commercial"],
  ["/copy-of-commercial", "/projects?sector=educational"],
  ["/copy-of-educational-1", "/projects?sector=hotels-and-lodges"],
  ["/copy-of-educational", "/projects?sector=healthcare-and-research"],
  ["/copy-of-hotels-and-lodges", "/projects?sector=offices-and-fit-outs"],
  ["/copy-of-offices-and-fit-outs", "/projects?sector=residential-apartments"],
  ["/copy-of-residential-apartments", "/projects?sector=residential-houses"],
  ["/blog-feed", "/news"],
  ["/post/dusit-hotel-nairobi", "/news/dusit-princess-hotel-nairobi"],
  ["/post/africa-outlook", "/news/africa-outlook-feature"],
  ["/post/our-inside-secrets", "/news/capital-m-african-property-awards"],
  ["/post/how-we-use-art-in-architecture", "/news/lazizi-premiere-opening"],
  ["/post/:slug", "/news"],
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return legacy.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
