// @ts-nocheck
export function useFileUpload({
  uploadFiles,
  selectedPlan,
  formData,
  updateFormData,
}) {
  const handleFileChange = async (e, type) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    try {
      const urls = await uploadFiles(files);

      if (type === "profile") {
        updateFormData({ profilePic: urls[0] });
      } else if (type === "photos") {
        updateFormData({
          servicePhotos: [...formData.servicePhotos, ...urls].slice(
            0,
            selectedPlan === "professional" || selectedPlan === "vip" ? 20 : 3,
          ),
        });
      }
    } catch (error) {
      console.error("Upload error:", error);
    }
  };

  return { handleFileChange };
}
