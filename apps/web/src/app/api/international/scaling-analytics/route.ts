// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const timeframe = searchParams.get("timeframe") || "7d";
    const country = searchParams.get("country");
    const phase = searchParams.get("phase");

    // Get timeframe filters
    const timeFilters = getTimeframeFilter(timeframe);

    // Global scaling metrics
    const globalMetrics = await getGlobalMetrics(timeFilters);

    // Country-specific performance
    const countryPerformance = await getCountryPerformance(
      timeFilters,
      country,
    );

    // Phase analysis
    const phaseAnalysis = await getPhaseAnalysis(timeFilters, phase);

    // Scaling velocity metrics
    const velocityMetrics = await getScalingVelocity(timeFilters);

    // Quality control metrics
    const qualityMetrics = await getQualityMetrics(timeFilters);

    // Performance predictions
    const predictions = generateScalingPredictions(
      globalMetrics,
      velocityMetrics,
    );

    return Response.json({
      success: true,
      timeframe: timeframe,
      generated_at: new Date().toISOString(),
      global_metrics: globalMetrics,
      country_performance: countryPerformance,
      phase_analysis: phaseAnalysis,
      velocity_metrics: velocityMetrics,
      quality_metrics: qualityMetrics,
      predictions: predictions,
    });
  } catch (error) {
    console.error("Scaling analytics error:", error);
    return Response.json(
      { error: "Failed to generate scaling analytics" },
      { status: 500 },
    );
  }
}

async function getGlobalMetrics(timeFilters) {
  try {
    // Total businesses across all countries
    const [totalBusinesses] = await sql`
      SELECT COUNT(*) as total, 
             COUNT(DISTINCT country) as active_countries
      FROM business_homepages 
      WHERE created_at >= ${timeFilters.start_date}
    `;

    // Weekly growth rate
    const weeklyGrowth = await sql`
      SELECT DATE_TRUNC('week', created_at) as week,
             COUNT(*) as businesses_added,
             COUNT(DISTINCT country) as countries_active
      FROM business_homepages 
      WHERE created_at >= ${timeFilters.start_date}
      GROUP BY DATE_TRUNC('week', created_at)
      ORDER BY week DESC
      LIMIT 8
    `;

    // Country distribution
    const countryDistribution = await sql`
      SELECT country, COUNT(*) as business_count,
             ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER(), 2) as percentage
      FROM business_homepages
      WHERE created_at >= ${timeFilters.start_date}
      GROUP BY country
      ORDER BY business_count DESC
      LIMIT 20
    `;

    // Import success rates
    const [importSuccessRate] = await sql`
      SELECT 
        ROUND(AVG(total_successful * 100.0 / NULLIF(total_attempted, 0)), 2) as avg_success_rate,
        SUM(total_successful) as total_successful,
        SUM(total_attempted) as total_attempted,
        SUM(businesses_imported) as total_imported
      FROM import_logs
      WHERE import_date >= ${timeFilters.start_date}
    `;

    return {
      total_businesses: parseInt(totalBusinesses.total),
      active_countries: parseInt(totalBusinesses.active_countries),
      weekly_growth: weeklyGrowth,
      country_distribution: countryDistribution,
      success_rate: importSuccessRate?.avg_success_rate || 0,
      total_successful: importSuccessRate?.total_successful || 0,
      total_attempted: importSuccessRate?.total_attempted || 0,
    };
  } catch (error) {
    console.error("Error getting global metrics:", error);
    return {};
  }
}

async function getCountryPerformance(timeFilters, specificCountry = null) {
  try {
    let countryFilter = sql``;
    if (specificCountry) {
      countryFilter = sql`AND country_focus = ${specificCountry}`;
    }

    // Country performance rankings
    const countryRankings = await sql`
      SELECT 
        country_focus as country,
        COUNT(*) as import_sessions,
        SUM(businesses_imported) as total_businesses,
        ROUND(AVG(total_successful * 100.0 / NULLIF(total_attempted, 0)), 2) as success_rate,
        AVG(import_phase) as avg_phase,
        MAX(import_date) as last_import
      FROM import_logs
      WHERE import_date >= ${timeFilters.start_date} 
        ${countryFilter}
        AND country_focus IS NOT NULL
      GROUP BY country_focus
      ORDER BY total_businesses DESC
      LIMIT 30
    `;

    // Daily performance by country
    const dailyPerformance = await sql`
      SELECT 
        import_date,
        country_focus as country,
        SUM(businesses_imported) as daily_imports,
        ROUND(AVG(total_successful * 100.0 / NULLIF(total_attempted, 0)), 2) as success_rate
      FROM import_logs
      WHERE import_date >= ${timeFilters.start_date}
        ${countryFilter}
        AND country_focus IS NOT NULL
      GROUP BY import_date, country_focus
      ORDER BY import_date DESC, daily_imports DESC
      LIMIT 100
    `;

    return {
      rankings: countryRankings,
      daily_performance: dailyPerformance,
      top_performer: countryRankings[0] || null,
      total_countries_active: countryRankings.length,
    };
  } catch (error) {
    console.error("Error getting country performance:", error);
    return {};
  }
}

async function getPhaseAnalysis(timeFilters, specificPhase = null) {
  try {
    let phaseFilter = sql``;
    if (specificPhase) {
      phaseFilter = sql`AND import_phase = ${parseInt(specificPhase)}`;
    }

    // Phase performance breakdown
    const phasePerformance = await sql`
      SELECT 
        import_phase as phase,
        COUNT(DISTINCT country_focus) as countries_in_phase,
        SUM(businesses_imported) as total_businesses,
        ROUND(AVG(total_successful * 100.0 / NULLIF(total_attempted, 0)), 2) as avg_success_rate,
        COUNT(*) as import_sessions,
        MAX(import_date) as latest_activity
      FROM import_logs
      WHERE import_date >= ${timeFilters.start_date}
        ${phaseFilter}
        AND import_phase IS NOT NULL
      GROUP BY import_phase
      ORDER BY import_phase
    `;

    // Risk assessment by phase
    const riskAssessment = phasePerformance.map((phase) => ({
      ...phase,
      risk_level:
        phase.phase <= 2 ? "Low" : phase.phase <= 3 ? "Medium" : "High",
      recommended_daily_limit:
        phase.phase <= 2 ? 500 : phase.phase <= 3 ? 350 : 250,
      monitoring_level: phase.phase <= 2 ? "Standard" : "Enhanced",
    }));

    return {
      phase_breakdown: phasePerformance,
      risk_assessment: riskAssessment,
      active_phases: phasePerformance.length,
      highest_performing_phase: phasePerformance.reduce(
        (best, current) =>
          current.total_businesses > (best?.total_businesses || 0)
            ? current
            : best,
        null,
      ),
    };
  } catch (error) {
    console.error("Error getting phase analysis:", error);
    return {};
  }
}

async function getScalingVelocity(timeFilters) {
  try {
    // Weekly scaling velocity
    const weeklyVelocity = await sql`
      SELECT 
        DATE_TRUNC('week', import_date) as week,
        COUNT(DISTINCT country_focus) as countries_launched,
        SUM(businesses_imported) as businesses_added,
        COUNT(*) as import_sessions
      FROM import_logs
      WHERE import_date >= ${timeFilters.start_date}
        AND country_focus IS NOT NULL
      GROUP BY DATE_TRUNC('week', import_date)
      ORDER BY week DESC
      LIMIT 12
    `;

    // Calculate acceleration metrics
    const velocityTrends = weeklyVelocity.map((week, index) => {
      const prevWeek = weeklyVelocity[index + 1];
      const businessGrowth = prevWeek
        ? ((week.businesses_added - prevWeek.businesses_added) /
            prevWeek.businesses_added) *
          100
        : 0;

      return {
        ...week,
        business_growth_rate: Math.round(businessGrowth * 100) / 100,
        velocity_score: Math.round(
          week.businesses_added / 100 + week.countries_launched * 10,
        ),
      };
    });

    // Scaling milestones
    const milestones = await sql`
      SELECT 
        country_focus as country,
        MIN(import_date) as launch_date,
        SUM(businesses_imported) as total_businesses,
        COUNT(*) as import_sessions,
        ROUND(AVG(total_successful * 100.0 / NULLIF(total_attempted, 0)), 2) as avg_success_rate
      FROM import_logs
      WHERE country_focus IS NOT NULL
      GROUP BY country_focus
      HAVING SUM(businesses_imported) >= 100
      ORDER BY launch_date DESC
      LIMIT 20
    `;

    return {
      weekly_velocity: velocityTrends,
      avg_weekly_businesses: Math.round(
        weeklyVelocity.reduce((sum, week) => sum + week.businesses_added, 0) /
          weeklyVelocity.length,
      ),
      avg_weekly_countries:
        Math.round(
          (weeklyVelocity.reduce(
            (sum, week) => sum + week.countries_launched,
            0,
          ) /
            weeklyVelocity.length) *
            10,
        ) / 10,
      scaling_milestones: milestones,
      velocity_trend:
        velocityTrends.length > 1
          ? velocityTrends[0].businesses_added >
            velocityTrends[1].businesses_added
            ? "increasing"
            : "decreasing"
          : "stable",
    };
  } catch (error) {
    console.error("Error getting scaling velocity:", error);
    return {};
  }
}

async function getQualityMetrics(timeFilters) {
  try {
    // Overall quality metrics
    const [qualityOverview] = await sql`
      SELECT 
        ROUND(AVG(total_successful * 100.0 / NULLIF(total_attempted, 0)), 2) as overall_success_rate,
        ROUND(AVG(total_skipped * 100.0 / NULLIF(total_attempted, 0)), 2) as duplicate_rate,
        ROUND(AVG(total_errors * 100.0 / NULLIF(total_attempted, 0)), 2) as error_rate,
        SUM(total_successful) as total_quality_businesses
      FROM import_logs
      WHERE import_date >= ${timeFilters.start_date}
    `;

    // Quality by category
    const categoryQuality = await sql`
      SELECT 
        category_focus as category,
        COUNT(*) as import_sessions,
        ROUND(AVG(total_successful * 100.0 / NULLIF(total_attempted, 0)), 2) as success_rate,
        SUM(businesses_imported) as total_businesses
      FROM import_logs
      WHERE import_date >= ${timeFilters.start_date}
        AND category_focus IS NOT NULL
      GROUP BY category_focus
      ORDER BY total_businesses DESC
      LIMIT 15
    `;

    // Quality trends over time
    const qualityTrends = await sql`
      SELECT 
        DATE_TRUNC('day', import_date) as day,
        ROUND(AVG(total_successful * 100.0 / NULLIF(total_attempted, 0)), 2) as daily_success_rate,
        SUM(total_successful) as daily_successful,
        SUM(total_attempted) as daily_attempted
      FROM import_logs
      WHERE import_date >= ${timeFilters.start_date}
      GROUP BY DATE_TRUNC('day', import_date)
      ORDER BY day DESC
      LIMIT 30
    `;

    return {
      overview: qualityOverview,
      category_performance: categoryQuality,
      daily_trends: qualityTrends,
      quality_score: Math.round(qualityOverview?.overall_success_rate || 0),
      top_performing_category: categoryQuality[0] || null,
    };
  } catch (error) {
    console.error("Error getting quality metrics:", error);
    return {};
  }
}

function generateScalingPredictions(globalMetrics, velocityMetrics) {
  try {
    const currentWeeklyRate = velocityMetrics.avg_weekly_businesses || 100;
    const currentCountries = globalMetrics.active_countries || 1;

    // Predict next 4 weeks based on current trends
    const predictions = [];
    for (let week = 1; week <= 4; week++) {
      const projectedBusinesses = currentWeeklyRate * 1.1 ** week; // 10% weekly growth assumption
      const projectedCountries = Math.min(currentCountries + week, 100);

      predictions.push({
        week: week,
        projected_businesses: Math.round(projectedBusinesses),
        projected_countries: projectedCountries,
        confidence: Math.max(90 - week * 10, 60), // Decreasing confidence over time
        recommended_actions: getRecommendedActions(week, projectedCountries),
      });
    }

    // Long-term projections (6 months)
    const sixMonthProjection = {
      total_countries: Math.min(currentCountries * 4, 100),
      total_businesses: Math.round(currentWeeklyRate * 26 * 1.5), // 26 weeks with growth
      estimated_revenue_potential: "$50k-200k/month",
      scaling_phase:
        currentCountries < 10
          ? "Early"
          : currentCountries < 50
            ? "Growth"
            : "Mature",
    };

    return {
      weekly_predictions: predictions,
      six_month_projection: sixMonthProjection,
      key_recommendations: [
        currentCountries < 5
          ? "Focus on English-speaking markets first"
          : "Consider European expansion",
        velocityMetrics.velocity_trend === "increasing"
          ? "Maintain current pace"
          : "Optimize import processes",
        "Monitor quality metrics closely during rapid scaling",
        "Prepare content localization for Phase 2+ countries",
      ],
    };
  } catch (error) {
    console.error("Error generating predictions:", error);
    return {};
  }
}

function getRecommendedActions(week, countries) {
  if (week === 1)
    return ["Launch next Phase 1 country", "Monitor initial performance"];
  if (week === 2)
    return ["Evaluate first week results", "Prepare Phase 2 content"];
  if (week === 3) return ["Scale successful patterns", "Begin localization"];
  return ["Review overall strategy", "Plan next phase"];
}

function getTimeframeFilter(timeframe) {
  const now = new Date();
  let startDate;

  switch (timeframe) {
    case "24h":
      startDate = new Date(now - 24 * 60 * 60 * 1000);
      break;
    case "7d":
      startDate = new Date(now - 7 * 24 * 60 * 60 * 1000);
      break;
    case "30d":
      startDate = new Date(now - 30 * 24 * 60 * 60 * 1000);
      break;
    case "90d":
      startDate = new Date(now - 90 * 24 * 60 * 60 * 1000);
      break;
    default:
      startDate = new Date(now - 7 * 24 * 60 * 60 * 1000);
  }

  return {
    start_date: startDate.toISOString().split("T")[0],
    end_date: now.toISOString().split("T")[0],
  };
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
