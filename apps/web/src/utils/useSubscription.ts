// @ts-nocheck
"use client";
import { useCallback, useEffect } from "react";
import { create } from "zustand";

const useSubscriptionStore = create((set, get) => ({
  status: null,
  plan: null,
  isPremium: false,
  loading: true,
  setStatus: (status, plan, isPremium) => set({ status, plan, isPremium }),
  setLoading: (loading) => set({ loading }),
  checkSubscription: async () => {
    if (get().loading === false) {
      return;
    }
    try {
      const response = await fetch("/api/get-subscription-status", {
        method: "POST",
      });
      if (!response.ok) {
        throw new Error("Failed to check subscription status");
      }
      const data = await response.json();

      const isActive = ["active", "trialing"].includes(data.status);
      set({
        status: data.status,
        plan: data.plan,
        isPremium: isActive,
        loading: false,
      });
    } catch (error) {
      console.error("Error checking subscription:", error);
      set({ loading: false });
    }
  },
  refetchSubscription: async () => {
    set({ loading: true });
    try {
      const response = await fetch("/api/get-subscription-status", {
        method: "POST",
      });
      if (!response.ok) {
        throw new Error("Failed to check subscription status");
      }
      const data = await response.json();

      const isActive = ["active", "trialing"].includes(data.status);
      set({
        status: data.status,
        plan: data.plan,
        isPremium: isActive,
        loading: false,
      });
    } catch (error) {
      console.error("Error refetching subscription:", error);
      set({ loading: false });
    }
  },
}));

export function useSubscription() {
  const {
    status,
    plan,
    isPremium,
    loading,
    checkSubscription,
    refetchSubscription,
  } = useSubscriptionStore();

  const initiateSubscription = useCallback(
    async (selectedPlan = "professional", businessId = null) => {
      try {
        const response = await fetch("/api/stripe-checkout-link", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            plan: selectedPlan,
            businessId: businessId,
            redirectURL: window.location.href,
          }),
        });

        if (!response.ok) {
          throw new Error("Failed to get checkout link");
        }

        const { url } = await response.json();
        if (url) {
          // For production: open in same window
          // For iframe (Anything builder): open in popup
          if (window.parent !== window) {
            // We're in an iframe
            const popup = window.open(url, "_blank", "popup");
            const checkClosed = setInterval(() => {
              try {
                if (
                  popup.closed ||
                  popup.location.href.includes(window.location.href)
                ) {
                  clearInterval(checkClosed);
                  popup.close();
                  refetchSubscription();
                }
              } catch (e) {}
            }, 1000);
          } else {
            // Normal window
            window.location.href = url;
          }
        }
      } catch (error) {
        console.error("Error:", error);
        throw new Error(
          "Could not start the upgrade process. Please try again.",
        );
      }
    },
    [refetchSubscription],
  );

  useEffect(() => {
    checkSubscription();
  }, [checkSubscription]);

  return {
    isSubscribed: isPremium,
    status,
    plan,
    isPremium,
    data: { status, plan, isPremium },
    loading,
    initiateSubscription,
    refetchSubscription,
  };
}

export default useSubscription;
