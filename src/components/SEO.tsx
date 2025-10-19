import { useEffect } from "react";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
}

export default function SEO({
  title = "PixelPunk Studio | Design that hits different",
  description = "PixelPunk Studio by Bhavya Morvdiya — cutting-edge graphic design and video editing studio delivering bold, modern visuals that stand out.",
  keywords = "graphic design, video editing, creative studio, PixelPunk, branding, digital art, motion design, PixelPunk Studio",
  image = "https://pixelpunkstudio.netlify.app/og-image.jpg",
  url = "https://pixelpunkstudio.netlify.app",
}: SEOProps) {
  useEffect(() => {
    document.title = title;

    // Basic meta tags
    const metaTags = [
      { name: "description", content: description },
      { name: "keywords", content: keywords },
      { name: "author", content: "Bhavya Morvdiya" },
      { name: "robots", content: "index, follow" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#000000" },
      { name: "msapplication-TileColor", content: "#000000" },
      { name: "msapplication-config", content: "/browserconfig.xml" },
    ];

    // Open Graph tags
    const ogTags = [
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: image },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "PixelPunk Studio" },
      { property: "og:locale", content: "en_US" },
    ];

    // Twitter Card tags
    const twitterTags = [
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:site", content: "@pixelpunkstudio" },
      { name: "twitter:creator", content: "@bhavyamorvdiya" },
    ];

    // Combine all tags
    const allTags = [...metaTags, ...ogTags, ...twitterTags];

    allTags.forEach(({ name, property, content }) => {
      const attribute = name ? "name" : "property";
      const value = name || property;
      let meta = document.querySelector(`meta[${attribute}="${value}"]`);

      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attribute, value!);
        document.head.appendChild(meta);
      }

      meta.setAttribute("content", content);
    });

    // Add canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);

    // Add structured data (JSON-LD)
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "PixelPunk Studio",
      "alternateName": "PixelPunk",
      "url": "https://pixelpunkstudio.netlify.app",
      "logo": "https://pixelpunkstudio.netlify.app/logo.png",
      "description": "Cutting-edge graphic design and video editing studio delivering bold, modern visuals that stand out.",
      "slogan": "Design that hits different",
      "founder": {
        "@type": "Person",
        "name": "Bhavya Morvdiya"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "email": "pixelpunk.stu@gmail.com",
        "contactType": "customer service"
      },
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "IN"
      },
      "sameAs": [
        "https://pixelpunkstudio.netlify.app"
      ],
      "service": [
        {
          "@type": "Service",
          "name": "Graphic Design",
          "description": "Professional graphic design services including branding, logos, and visual identity"
        },
        {
          "@type": "Service", 
          "name": "Video Editing",
          "description": "Professional video editing and motion graphics services"
        }
      ],
      "areaServed": {
        "@type": "Country",
        "name": "India"
      }
    };

    // Remove existing structured data
    const existingScript = document.querySelector('script[type="application/ld+json"]');
    if (existingScript) {
      existingScript.remove();
    }

    // Add new structured data
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);

  }, [title, description, keywords, image, url]);

  return null;
}
