// @ts-nocheck
"use client";

import { useState, useRef, useEffect } from "react";
import { MapPin, Loader2 } from "lucide-react";

export default function GooglePlacesAutocomplete({
  city,
  onSuburbSelect,
  placeholder = "Enter suburb...",
  className = "",
  disabled = false,
}) {
  const [query, setQuery] = useState("");
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);
  const autocompleteService = useRef(null);
  const placesService = useRef(null);

  // Initialize Google Places services
  useEffect(() => {
    if (typeof window !== "undefined" && window.google) {
      autocompleteService.current =
        new window.google.maps.places.AutocompleteService();

      // Create a dummy div for PlacesService
      const div = document.createElement("div");
      placesService.current = new window.google.maps.places.PlacesService(div);
    }
  }, []);

  // Handle input change and fetch predictions
  const handleInputChange = async (value) => {
    setQuery(value);

    if (!value.trim() || !autocompleteService.current) {
      setPredictions([]);
      setShowDropdown(false);
      return;
    }

    setLoading(true);
    setShowDropdown(true);

    try {
      // Construct search query biased towards the selected city
      const searchQuery = `${value}, ${city}, Australia`;

      const request = {
        input: searchQuery,
        componentRestrictions: { country: "au" },
        types: ["(regions)"], // Focus on suburbs, localities, and neighborhoods
        location: getCityCoordinates(city),
        radius: 50000, // 50km radius from city center
      };

      autocompleteService.current.getPlacePredictions(
        request,
        (predictions, status) => {
          if (
            status === window.google.maps.places.PlacesServiceStatus.OK &&
            predictions
          ) {
            // Filter to show only suburbs/localities within the city
            const filteredPredictions = predictions.filter((prediction) => {
              const description = prediction.description.toLowerCase();
              const cityLower = city.toLowerCase();
              return (
                description.includes(cityLower) ||
                description.includes("nsw") ||
                description.includes("vic") ||
                description.includes("qld") ||
                description.includes("wa") ||
                description.includes("sa") ||
                description.includes("act") ||
                description.includes("nt") ||
                description.includes("tas")
              );
            });

            setPredictions(filteredPredictions.slice(0, 5)); // Limit to 5 results
          } else {
            setPredictions([]);
          }
          setLoading(false);
        },
      );
    } catch (error) {
      console.error("Error fetching place predictions:", error);
      setLoading(false);
      setPredictions([]);
    }
  };

  // Get approximate coordinates for major Australian cities
  const getCityCoordinates = (cityName) => {
    const coordinates = {
      Sydney: new window.google.maps.LatLng(-33.8688, 151.2093),
      Melbourne: new window.google.maps.LatLng(-37.8136, 144.9631),
      Brisbane: new window.google.maps.LatLng(-27.4698, 153.0251),
      Perth: new window.google.maps.LatLng(-31.9505, 115.8605),
      Adelaide: new window.google.maps.LatLng(-34.9285, 138.6007),
      "Gold Coast": new window.google.maps.LatLng(-28.0167, 153.4),
      Canberra: new window.google.maps.LatLng(-35.2809, 149.13),
      Newcastle: new window.google.maps.LatLng(-32.9283, 151.7817),
      Wollongong: new window.google.maps.LatLng(-34.4244, 150.8931),
      "Sunshine Coast": new window.google.maps.LatLng(-26.65, 153.0667),
    };

    return coordinates[cityName] || coordinates["Sydney"]; // Default to Sydney
  };

  // Handle prediction selection
  const handlePredictionSelect = (prediction) => {
    // Extract suburb name from the prediction
    const parts = prediction.description.split(",");
    const suburbName = parts[0].trim();

    setQuery(suburbName);
    setShowDropdown(false);
    setPredictions([]);

    // Get more details about the selected place
    if (placesService.current) {
      const request = {
        placeId: prediction.place_id,
        fields: ["name", "formatted_address", "geometry", "place_id"],
      };

      placesService.current.getDetails(request, (place, status) => {
        if (status === window.google.maps.places.PlacesServiceStatus.OK) {
          onSuburbSelect({
            name: suburbName,
            fullAddress: place.formatted_address,
            placeId: place.place_id,
            coordinates: place.geometry?.location
              ? {
                  lat: place.geometry.location.lat(),
                  lng: place.geometry.location.lng(),
                }
              : null,
          });
        } else {
          // Fallback if place details fail
          onSuburbSelect({
            name: suburbName,
            fullAddress: prediction.description,
            placeId: prediction.place_id,
            coordinates: null,
          });
        }
      });
    } else {
      // Fallback if places service not available
      onSuburbSelect({
        name: suburbName,
        fullAddress: prediction.description,
        placeId: prediction.place_id,
        coordinates: null,
      });
    }
  };

  // Handle clicks outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        inputRef.current &&
        !inputRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <MapPin className="absolute left-3 top-3 text-gray-400" size={16} />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={() => {
            if (predictions.length > 0) {
              setShowDropdown(true);
            }
          }}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 ${disabled ? "bg-gray-100 text-gray-500" : "bg-white"}`}
        />
        {loading && (
          <Loader2
            className="absolute right-3 top-3 text-gray-400 animate-spin"
            size={16}
          />
        )}
      </div>

      {showDropdown && predictions.length > 0 && (
        <div
          ref={dropdownRef}
          className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto"
        >
          {predictions.map((prediction, index) => (
            <button
              key={prediction.place_id}
              type="button"
              onClick={() => handlePredictionSelect(prediction)}
              className="w-full text-left px-4 py-3 hover:bg-blue-50 focus:bg-blue-50 focus:outline-hidden border-b border-gray-100 last:border-b-0"
            >
              <div className="flex items-center">
                <MapPin
                  size={14}
                  className="text-gray-400 mr-3 shrink-0"
                />
                <div>
                  <div className="font-medium text-gray-800">
                    {prediction.description.split(",")[0]}
                  </div>
                  <div className="text-sm text-gray-500">
                    {prediction.description}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {showDropdown && predictions.length === 0 && !loading && query.trim() && (
        <div
          ref={dropdownRef}
          className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-4 text-center text-gray-500"
        >
          No suburbs found. Try a different spelling or check if the suburb is
          in {city}.
        </div>
      )}
    </div>
  );
}
