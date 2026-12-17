export const routes = {
  home: "/",
  training: "/training",
  talent: "/find-talent",
  partnerships: "/partnerships",
  about: "/about-us",
  contact: "/contact",
  brief: "/guides/creative-project-brief",
  map: "/site-map",
} as const;

export const navigationLinks = [
  ["Home", routes.home],
  ["Training", routes.training],
  ["Find talent", routes.talent],
  ["Partnerships", routes.partnerships],
  ["About", routes.about],
] as const;

export const serviceLinks = navigationLinks.slice(1, 4);

export const siteConfig = {
  name: "Spark8Edge",
  description: "Practical creative training, project talent and partnerships in Nairobi, Kenya.",
  url: "https://www.spark8edge.co.ke",
};
