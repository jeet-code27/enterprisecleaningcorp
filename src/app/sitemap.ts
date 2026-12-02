import { MetadataRoute } from "next";
import dbConnect from "@/lib/mongoose";
import Post from "@/models/Post";
import { regionalCities } from "@/data/regional-cities";

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://www.enterprisecleaningcorp.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const coreRoutes = [
    "",
    "/about",
    "/commercial-cleaning-faq",
    "/types-of-commercial-cleaning",
    "/contact",
    "/blog",
    "/success-stories",
    "/privacy-policy",
    "/terms-and-conditions",
    "/commercial-cleaning-quote",
    "/commercial-cleaning-quote/thank-you",
    "/fall-cleaning-assessment",
    "/alex-puchulu-business-card",
    "/juilio-biage-business-card",
    "/stephen-buchter-business-card",
  ];
  
  const successStoryRoutes = [
    "/success-stories/wcu-bank",
    "/success-stories/apderm",
    "/success-stories/coghlin-companies",
    "/success-stories/capital-group-properties",
    "/success-stories/west-boylston-light-department",
    "/success-stories/st-benedict-school",
    "/success-stories/fremont-lofts-condominium",
  ];

  const serviceRoutes = [
    "/janitorial-services",
    "/office-cleaning",
    "/day-porter-services-worcester-ma",
    "/medical-office-cleaning",
    "/floor-care-services-central-ma",
    "/specialty-cleaning-services-central-ma",
    "/emergency-restoration-services-central-ma",
    "/emergency-authorization",
    "/turnover-cleaning-central-ma",
    "/post-construction-cleaning-massachusetts",
  ];

  const industryRoutes = [
    "/manufacturing-industrial-cleaning-central-ma",
    "/medical-healthcare-cleaning-central-ma",
    "/office-financial-cleaning-central-ma",
    "/school-municipal-cleaning-central-ma",
    "/property-management-cleaning-central-ma",
    "/warehouse-distribution-cleaning-central-ma",
    "/real-estate-cleaning-central-ma",
  ];

  const cityRoutes = [
    "/commercial-cleaning-worcester-ma",
    "/commercial-cleaning-shrewsbury-ma",
    "/commercial-cleaning-west-boylston-ma",
    "/commercial-cleaning-providence-ri",
    "/commercial-cleaning-lowell-ma",
    "/commercial-cleaning-waltham-ma",
    "/commercial-cleaning-framingham-ma",
    "/commercial-cleaning-leominster-ma",
    "/commercial-cleaning-fitchburg-ma",
    "/commercial-cleaning-boylston-ma",
    "/commercial-cleaning-nashua-nh",
    "/commercial-cleaning-mansfield-ma",
    "/commercial-cleaning-westborough-ma",
    "/commercial-cleaning-marlborough-ma",
    "/commercial-cleaning-auburn-ma",
    "/commercial-cleaning-holden-ma",
    "/commercial-cleaning-northborough-ma",
    "/commercial-cleaning-southborough-ma",
    "/commercial-cleaning-millbury-ma",
    "/commercial-cleaning-leicester-ma",
    "/commercial-cleaning-spencer-ma",
    "/commercial-cleaning-paxton-ma",
    "/commercial-cleaning-sterling-ma",
    "/commercial-cleaning-clinton-ma",
    "/commercial-cleaning-lancaster-ma",
    "/commercial-cleaning-gardner-ma",
    "/commercial-cleaning-grafton-ma",
    "/commercial-cleaning-upton-ma",
    "/commercial-cleaning-uxbridge-ma",
    "/commercial-cleaning-whitinsville-ma",
    "/commercial-cleaning-oxford-ma",
    "/commercial-cleaning-charlton-ma",
    "/commercial-cleaning-sturbridge-ma",
    "/commercial-cleaning-webster-ma",
    "/commercial-cleaning-dudley-ma",
    "/commercial-cleaning-berlin-ma",
    "/commercial-cleaning-hudson-ma",
    "/commercial-cleaning-natick-ma",
    // Greater Boston, Western Massachusetts & Connecticut
    ...regionalCities.map(c => `/${c.slug}`),
  ];

  const sitemap: MetadataRoute.Sitemap = [
    ...coreRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1.0 : 0.9,
    })),
    ...successStoryRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...serviceRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...industryRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...cityRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];

  try {
    await dbConnect();
    const posts = await Post.find({ status: "Published" })
      .select("slug updatedAt seo")
      .lean();

    const postRoutes = posts.map((post: any) => {
      // Ensure canonical slug match and clean URL format
      const postSlug = post.slug?.trim();
      return {
        url: `${baseUrl}/blog/${postSlug}`,
        lastModified: post.updatedAt || new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      };
    });

    sitemap.push(...postRoutes);
  } catch (error) {
    console.error("Error generating sitemap for blog posts:", error);
  }

  return sitemap;
}
