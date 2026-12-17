// @ts-nocheck
"use client";
import { FormSection } from "./FormSection";

export function AvailabilitySection({ formData, handleInputChange }) {
  return (
    <FormSection number={8} title="Availability">
      <input
        type="text"
        name="availability"
        value={formData.availability}
        onChange={handleInputChange}
        placeholder='e.g., "Mon-Fri 9am-5pm" or "By Appointment"'
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
      />
    </FormSection>
  );
}
