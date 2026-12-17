// @ts-nocheck
"use client";
import { useState, useEffect } from "react";

export function useAdminDashboard() {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [expandedBusiness, setExpandedBusiness] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);
  const [globalStats, setGlobalStats] = useState({});

  useEffect(() => {
    fetchBusinesses();
    fetchGlobalStats();
  }, []);

  const fetchBusinesses = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/businesses");
      const data = await response.json();
      setBusinesses(data.businesses || []);
    } catch (error) {
      console.error("Error fetching businesses:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchGlobalStats = async () => {
    try {
      const response = await fetch(
        "/api/international/scaling-analytics?timeframe=7d",
      );
      const data = await response.json();
      if (data.success) {
        setGlobalStats(data.global_metrics);
      }
    } catch (error) {
      console.error("Error fetching global stats:", error);
    }
  };

  const handleVerify = async (id, verified) => {
    setActionLoading(id);
    try {
      const response = await fetch("/api/admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, verified }),
      });

      if (response.ok) {
        setBusinesses((prev) =>
          prev.map((b) => (b.id === id ? { ...b, verified } : b)),
        );
      }
    } catch (error) {
      console.error("Error verifying business:", error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleFeature = async (id, featured) => {
    setActionLoading(id);
    try {
      const response = await fetch("/api/admin/feature", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, featured }),
      });

      if (response.ok) {
        setBusinesses((prev) =>
          prev.map((b) => (b.id === id ? { ...b, featured } : b)),
        );
      }
    } catch (error) {
      console.error("Error featuring business:", error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this business?")) {
      return;
    }

    setActionLoading(id);
    try {
      const response = await fetch(`/api/admin/businesses/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setBusinesses((prev) => prev.filter((b) => b.id !== id));
      }
    } catch (error) {
      console.error("Error deleting business:", error);
    } finally {
      setActionLoading(null);
    }
  };

  const filteredBusinesses = businesses.filter((business) => {
    const matchesSearch =
      business.business_name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      business.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      business.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      filterStatus === "all" ||
      (filterStatus === "verified" && business.verified) ||
      (filterStatus === "unverified" && !business.verified) ||
      (filterStatus === "featured" && business.featured);

    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: businesses.length,
    verified: businesses.filter((b) => b.verified).length,
    featured: businesses.filter((b) => b.featured).length,
    totalViews: businesses.reduce((sum, b) => sum + (b.view_count || 0), 0),
  };

  return {
    businesses,
    loading,
    searchQuery,
    setSearchQuery,
    filterStatus,
    setFilterStatus,
    expandedBusiness,
    setExpandedBusiness,
    actionLoading,
    globalStats,
    filteredBusinesses,
    stats,
    handleVerify,
    handleFeature,
    handleDelete,
  };
}
