// @ts-nocheck
"use client";

import AdminAuthGuard from "@/components/AdminAuthGuard";
import { useAdminDashboard } from "@/hooks/useAdminDashboard";
import { DashboardHeader } from "@/components/AdminDashboard/DashboardHeader";
import { AdminToolsNavigation } from "@/components/AdminDashboard/AdminToolsNavigation";
import { GlobalScalingStatus } from "@/components/AdminDashboard/GlobalScalingStatus";
import { BusinessManagementStats } from "@/components/AdminDashboard/BusinessManagementStats";
import { BusinessFilters } from "@/components/AdminDashboard/BusinessFilters";
import { BusinessList } from "@/components/AdminDashboard/BusinessList";

export default function AdminDashboard() {
  const {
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
  } = useAdminDashboard();

  return (
    <AdminAuthGuard>
      <div className="min-h-screen bg-gray-50">
        <DashboardHeader />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <AdminToolsNavigation stats={stats} globalStats={globalStats} />

          <GlobalScalingStatus />

          <BusinessManagementStats stats={stats} globalStats={globalStats} />

          <BusinessFilters
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
          />

          <BusinessList
            loading={loading}
            filteredBusinesses={filteredBusinesses}
            businesses={businesses}
            expandedBusiness={expandedBusiness}
            setExpandedBusiness={setExpandedBusiness}
            actionLoading={actionLoading}
            handleVerify={handleVerify}
            handleFeature={handleFeature}
            handleDelete={handleDelete}
          />
        </main>
      </div>
    </AdminAuthGuard>
  );
}
