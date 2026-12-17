// @ts-nocheck
"use client";

import { useState } from "react";
import { Globe, Mail, Send, Zap } from "lucide-react";

export default function WeeklyEmailsAdmin() {
  const [preparing, setPreparing] = useState(false);
  const [sending, setSending] = useState(false);
  const [prepareResult, setPrepareResult] = useState(null);
  const [pendingEmails, setPendingEmails] = useState([]);
  const [sendResults, setSendResults] = useState([]);

  const prepareWeeklyStats = async () => {
    setPreparing(true);
    setPrepareResult(null);
    try {
      const response = await fetch("/api/weekly-email/prepare", {
        method: "POST",
      });
      const data = await response.json();
      setPrepareResult(data);

      // Fetch pending emails after preparation
      if (data.success) {
        fetchPendingEmails();
      }
    } catch (error) {
      console.error("Error preparing stats:", error);
      setPrepareResult({ error: "Failed to prepare stats" });
    }
    setPreparing(false);
  };

  const fetchPendingEmails = async () => {
    try {
      const response = await fetch("/api/weekly-email/prepare");
      const data = await response.json();
      setPendingEmails(data.pendingEmails || []);
    } catch (error) {
      console.error("Error fetching pending emails:", error);
    }
  };

  const sendTestEmail = async (statId) => {
    try {
      const response = await fetch("/api/weekly-email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stat_id: statId, test_mode: true }),
      });
      const data = await response.json();
      alert(
        `Test preview:\n\nTo: ${data.preview.to}\n\nWeek Views: ${data.preview.weekViews}\nGrowth: ${data.preview.growth}%\nRank: #${data.preview.rank}`,
      );
    } catch (error) {
      console.error("Error sending test email:", error);
      alert("Failed to send test email");
    }
  };

  const sendEmail = async (statId, businessName) => {
    if (!confirm(`Send weekly email to ${businessName}?`)) return;

    setSending(true);
    try {
      const response = await fetch("/api/weekly-email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stat_id: statId, test_mode: false }),
      });
      const data = await response.json();

      setSendResults((prev) => [
        ...prev,
        {
          business: businessName,
          success: data.success,
          message: data.message,
        },
      ]);

      // Refresh pending emails
      fetchPendingEmails();
    } catch (error) {
      console.error("Error sending email:", error);
      alert("Failed to send email");
    }
    setSending(false);
  };

  const sendAllEmails = async () => {
    if (!confirm(`Send ${pendingEmails.length} weekly emails?`)) return;

    setSending(true);
    setSendResults([]);

    for (const email of pendingEmails) {
      try {
        const response = await fetch("/api/weekly-email/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ stat_id: email.stat_id, test_mode: false }),
        });
        const data = await response.json();

        setSendResults((prev) => [
          ...prev,
          {
            business: email.business_name,
            success: data.success,
            message: data.message,
          },
        ]);

        // Small delay between emails
        await new Promise((resolve) => setTimeout(resolve, 1000));
      } catch (error) {
        console.error("Error sending email:", error);
        setSendResults((prev) => [
          ...prev,
          {
            business: email.business_name,
            success: false,
            message: "Failed to send",
          },
        ]);
      }
    }

    setSending(false);
    fetchPendingEmails();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-xs border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <a href="/" className="flex items-center">
              <Globe className="text-blue-600 mr-3" size={28} />
              <div>
                <h1 className="text-2xl font-bold text-blue-600">ClassiFind</h1>
                <p className="text-xs text-gray-600">Weekly Emails Admin</p>
              </div>
            </a>
            <a
              href="/admin"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              ← Back to Admin
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            📧 Weekly Email Campaign Manager
          </h2>
          <p className="text-gray-600">
            Prepare and send weekly stats emails to business owners
          </p>
        </div>

        {/* Step 1: Prepare Stats */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Step 1: Prepare Weekly Stats
          </h3>
          <p className="text-gray-600 mb-4">
            Calculate view counts for all businesses for the past week
          </p>
          <button
            onClick={prepareWeeklyStats}
            disabled={preparing}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors font-bold disabled:opacity-50"
          >
            {preparing ? "Preparing..." : "🔄 Prepare Weekly Stats"}
          </button>

          {prepareResult && (
            <div
              className={`mt-4 p-4 rounded-lg ${prepareResult.success ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}
            >
              <p className="font-bold mb-2">
                {prepareResult.message || prepareResult.error}
              </p>
              {prepareResult.success && (
                <ul className="text-sm space-y-1">
                  <li>• Total Businesses: {prepareResult.totalBusinesses}</li>
                  <li>
                    • Businesses with Views: {prepareResult.businessesWithViews}
                  </li>
                  <li>
                    • Week:{" "}
                    {new Date(prepareResult.weekStart).toLocaleDateString()} -{" "}
                    {new Date(prepareResult.weekEnd).toLocaleDateString()}
                  </li>
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Step 2: Review & Send */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">
              Step 2: Review & Send Emails
            </h3>
            <button
              onClick={fetchPendingEmails}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Refresh
            </button>
          </div>

          {pendingEmails.length === 0 ? (
            <p className="text-gray-600 text-center py-8">
              No pending emails. Run "Prepare Weekly Stats" first.
            </p>
          ) : (
            <>
              <div className="mb-4 flex justify-between items-center bg-blue-50 p-4 rounded-lg">
                <div>
                  <p className="font-bold text-blue-900">
                    {pendingEmails.length} emails ready to send
                  </p>
                  <p className="text-sm text-blue-700">
                    Review individually or send all at once
                  </p>
                </div>
                <button
                  onClick={sendAllEmails}
                  disabled={sending}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-bold disabled:opacity-50 flex items-center"
                >
                  <Send size={18} className="mr-2" />
                  {sending ? "Sending..." : "Send All"}
                </button>
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {pendingEmails.map((email) => (
                  <div
                    key={email.stat_id}
                    className="border border-gray-200 rounded-lg p-4 flex items-center justify-between"
                  >
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900">
                        {email.business_name}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {email.email} • {email.week_views} views this week
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => sendTestEmail(email.stat_id)}
                        className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
                      >
                        Preview
                      </button>
                      <button
                        onClick={() =>
                          sendEmail(email.stat_id, email.business_name)
                        }
                        disabled={sending}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium disabled:opacity-50"
                      >
                        Send
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Send Results */}
        {sendResults.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Send Results
            </h3>
            <div className="space-y-2">
              {sendResults.map((result, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg ${result.success ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}
                >
                  <span className="font-bold">{result.business}:</span>{" "}
                  {result.message}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white mt-6">
          <h3 className="text-xl font-bold mb-3">💡 How to Use</h3>
          <ol className="space-y-2 text-blue-50">
            <li>
              <strong>1.</strong> Click "Prepare Weekly Stats" to calculate
              views for all businesses
            </li>
            <li>
              <strong>2.</strong> Review the list of pending emails
            </li>
            <li>
              <strong>3.</strong> Use "Preview" to see what the email looks like
            </li>
            <li>
              <strong>4.</strong> Click "Send" for individual emails or "Send
              All" for bulk sending
            </li>
            <li>
              <strong>5.</strong> Set up a weekly cron job to automate this
              process
            </li>
          </ol>
        </div>
      </main>
    </div>
  );
}
