// @ts-nocheck
"use client";
import { useState } from "react";

export function useShareModal() {
  const [showShareModal, setShowShareModal] = useState(false);

  const handleShare = (platform, business) => {
    const url = window.location.href;
    const title = `${business?.business_name} - ${business?.full_name}`;

    switch (platform) {
      case "facebook":
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
          "_blank",
        );
        break;
      case "twitter":
        window.open(
          `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
          "_blank",
        );
        break;
      case "whatsapp":
        window.open(
          `https://wa.me/?text=${encodeURIComponent(title + " " + url)}`,
          "_blank",
        );
        break;
      case "copy":
        navigator.clipboard.writeText(url);
        alert("Link copied to clipboard!");
        break;
    }
    setShowShareModal(false);
  };

  return {
    showShareModal,
    setShowShareModal,
    handleShare,
  };
}
