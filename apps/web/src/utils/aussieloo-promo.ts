// @ts-nocheck
// Utility for generating contextual AussieLoo promotional content
export const generateAussielooContent = async (context = {}) => {
  const { category, city, situation = "browsing" } = context;

  try {
    const response = await exportFetch("/integrations/chat-gpt/conversationgpt4", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          {
            role: "system",
            content:
              "You are a helpful assistant that creates subtle, non-salesy promotional copy for AussieLoo (Australia's toilet finder app supporting 67 languages). Keep messages brief (under 20 words), friendly, and focused on practical utility for people browsing classified ads.",
          },
          {
            role: "user",
            content: `Generate a brief promotional message for AussieLoo in this context: ${situation} ${category ? `in ${category}` : ""} ${city ? `in ${city}` : "across Australia"}. Focus on the utility of finding toilets while out and about.`,
          },
        ],
      }),
    });

    const data = await response.json();
    return data.choices?.[0]?.message?.content || getDefaultMessage(context);
  } catch (error) {
    console.error("Failed to generate AussieLoo content:", error);
    return getDefaultMessage(context);
  }
};

const getDefaultMessage = (context) => {
  const { category, city, situation } = context;

  if (category === "jobs") {
    return `Job hunting in ${city || "Australia"}? Find toilets nearby with AussieLoo!`;
  }
  if (category === "cars-and-vehicles") {
    return `Car shopping? Stay comfortable—find loos with AussieLoo (67 languages)!`;
  }
  if (category === "real-estate") {
    return `Property hunting? Locate facilities nearby with AussieLoo!`;
  }
  if (category === "services") {
    return `Out for services? Find toilets in 67 languages via AussieLoo!`;
  }
  if (category === "sports-and-leisure") {
    return `Sports day out? Stay refreshed—AussieLoo finds nearby toilets!`;
  }

  return "Out and about? Find a loo nearby with AussieLoo! 🚽";
};

export const getAussielooUrl = (
  source = "classifind",
  lat = null,
  lng = null,
  city = null,
) => {
  const baseUrl = "https://aussieloo.com/";
  const params = new URLSearchParams({
    utm_source: source,
    utm_medium: "app",
    utm_campaign: "toiletpromo",
  });

  if (lat && lng) {
    params.append("lat", lat);
    params.append("lng", lng);
  } else if (city) {
    params.append("location", city);
  }

  return `${baseUrl}?${params.toString()}`;
};

export const trackAussielooClick = (source, category = null, city = null) => {
  // Google Analytics 4 event tracking
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "aussieloo_click", {
      event_category: "engagement",
      event_label: source,
      custom_category: category,
      custom_city: city,
    });
  }

  // Console log for debugging
  console.log("AussieLoo click tracked:", { source, category, city });
};

import { exportFetch as exportFetch } from "../lib/export-server-fetch";
