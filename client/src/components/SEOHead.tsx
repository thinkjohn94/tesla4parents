import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogUrl?: string;
  ogType?: string;
}

export default function SEOHead({
  title,
  description,
  keywords,
  ogTitle,
  ogDescription,
  ogUrl,
  ogType = "website"
}: SEOHeadProps) {
  useEffect(() => {
    // Update document title
    document.title = title;
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", description);
    } else {
      const newMetaDescription = document.createElement("meta");
      newMetaDescription.name = "description";
      newMetaDescription.content = description;
      document.head.appendChild(newMetaDescription);
    }
    
    // Update meta keywords
    if (keywords) {
      const metaKeywords = document.querySelector('meta[name="keywords"]');
      if (metaKeywords) {
        metaKeywords.setAttribute("content", keywords);
      } else {
        const newMetaKeywords = document.createElement("meta");
        newMetaKeywords.name = "keywords";
        newMetaKeywords.content = keywords;
        document.head.appendChild(newMetaKeywords);
      }
    }
    
    // Update Open Graph tags
    const updateOGTag = (property: string, content: string) => {
      const ogTag = document.querySelector(`meta[property="${property}"]`);
      if (ogTag) {
        ogTag.setAttribute("content", content);
      } else {
        const newOGTag = document.createElement("meta");
        newOGTag.setAttribute("property", property);
        newOGTag.content = content;
        document.head.appendChild(newOGTag);
      }
    };
    
    updateOGTag("og:title", ogTitle || title);
    updateOGTag("og:description", ogDescription || description);
    updateOGTag("og:type", ogType);
    
    if (ogUrl) {
      updateOGTag("og:url", ogUrl);
    }
  }, [title, description, keywords, ogTitle, ogDescription, ogUrl, ogType]);
  
  return null;
}
