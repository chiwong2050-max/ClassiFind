// @ts-nocheck
"use client";
import { useEffect, useState } from "react";

// Bot Defense Fields Component
// Includes honeypot, form timing, and math challenge
export default function BotDefenseFields({ onUpdate }) {
  const [formLoadTime] = useState(Date.now());
  const [mathChallenge, setMathChallenge] = useState(null);
  const [mathAnswer, setMathAnswer] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch math challenge on component mount
    const fetchChallenge = async () => {
      try {
        const response = await fetch("/api/bot-defense/challenge");
        if (response.ok) {
          const data = await response.json();
          setMathChallenge(data);
        }
      } catch (error) {
        console.error("Failed to load math challenge:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchChallenge();
  }, []);

  // Update parent component with bot defense data
  useEffect(() => {
    if (onUpdate) {
      onUpdate({
        honeypot: "", // Will be filled by hidden field
        formLoadTime,
        mathChallengeId: mathChallenge?.challengeId,
        mathAnswer,
      });
    }
  }, [formLoadTime, mathChallenge, mathAnswer, onUpdate]);

  return (
    <>
      {/* Honeypot field - invisible to humans, visible to bots */}
      <input
        type="text"
        name="website"
        id="website"
        autoComplete="off"
        tabIndex="-1"
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: "1px",
          height: "1px",
          opacity: 0,
        }}
      />

      {/* Hidden form load time field */}
      <input type="hidden" name="formLoadTime" value={formLoadTime} />

      {/* Math Challenge - Visible to all users */}
      {!loading && mathChallenge && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quick Security Check
          </label>
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold text-gray-700">
              {mathChallenge.question}
            </span>
            <input
              type="number"
              value={mathAnswer}
              onChange={(e) => setMathAnswer(e.target.value)}
              className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Answer"
              required
              aria-label="Math challenge answer"
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Please solve this simple math problem to continue
          </p>
          <input
            type="hidden"
            name="mathChallengeId"
            value={mathChallenge.challengeId}
          />
        </div>
      )}
    </>
  );
}
