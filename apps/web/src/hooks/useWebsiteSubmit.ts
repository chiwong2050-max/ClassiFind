// @ts-nocheck
export function useWebsiteSubmit({
  selectedPlan,
  businessName,
  formData,
  updateFormData,
  originalHandleSubmit,
  setPaymentLoading,
  botDefenseData,
}) {
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Save the plan selection to the form data
      updateFormData({ selectedPlan });

      // First, create the business homepage/website with bot defense data
      const result = await originalHandleSubmit(e, botDefenseData);

      if (result && result.success) {
        const businessId = result.businessId;
        const slug = result.slug || formData.slug;

        // If it's a paid plan, initiate Stripe checkout
        if (selectedPlan !== "free") {
          setPaymentLoading(true);

          try {
            // Create success URL with business data
            const successUrl = `${window.location.origin}/australia/website-success?slug=${slug}&name=${encodeURIComponent(businessName || formData.businessName)}&plan=${selectedPlan}&payment=success`;

            // Initiate Stripe checkout for the selected plan
            const checkoutResponse = await exportFetch("/api/stripe-checkout-link", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                plan: selectedPlan,
                businessId: businessId,
                redirectURL: successUrl,
              }),
            });

            if (!checkoutResponse.ok) {
              throw new Error("Failed to create checkout session");
            }

            const { url } = await checkoutResponse.json();

            if (url) {
              // Redirect to Stripe checkout
              window.location.href = url;
              return;
            }
          } catch (paymentError) {
            console.error("Payment initialization error:", paymentError);
            setPaymentLoading(false);

            // Still redirect to success page but show free version
            const successData = {
              slug: slug,
              plan: "free", // Fallback to free
              businessName: businessName || formData.businessName,
              websiteUrl: `https://classifind.com/australia/${slug}`,
              customUrl: null,
              created: new Date().toISOString(),
              paymentError: true,
            };

            localStorage.setItem("newWebsiteData", JSON.stringify(successData));
            window.location.href = `/australia/website-success?slug=${slug}&name=${encodeURIComponent(businessName || formData.businessName)}&plan=free&error=payment`;
          }
        } else {
          // Free plan - direct redirect to success
          const successData = {
            slug: slug,
            plan: selectedPlan,
            businessName: businessName || formData.businessName,
            websiteUrl: `https://classifind.com/australia/${slug}`,
            customUrl: null,
            created: new Date().toISOString(),
          };

          localStorage.setItem("newWebsiteData", JSON.stringify(successData));
          window.location.href = `/australia/website-success?slug=${slug}&name=${encodeURIComponent(businessName || formData.businessName)}&plan=${selectedPlan}`;
        }
      }
    } catch (error) {
      console.error("Website creation error:", error);
      setPaymentLoading(false);
      // The existing error handling will show the error to the user
    }
  };

  return { handleSubmit };
}

import { exportFetch as exportFetch } from "../lib/export-server-fetch";
