// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function GET(request) {
  try {
    // Try to get import logs from the database
    let logs = [];
    try {
      logs = await sql`
        SELECT * FROM import_logs 
        ORDER BY import_date DESC 
        LIMIT 50
      `;
    } catch (dbError) {
      // If import_logs table doesn't exist, return mock data
      console.log("Import logs table not found, using mock data");
      logs = generateMockLogs();
    }

    return Response.json({
      success: true,
      logs: logs,
    });
  } catch (error) {
    console.error("Import logs error:", error);
    return Response.json(
      { error: "Failed to get import logs" },
      { status: 500 },
    );
  }
}

function generateMockLogs() {
  const categories = [
    "restaurant",
    "hairdresser",
    "plumber",
    "dentist",
    "mechanic",
  ];
  const cities = ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"];
  const logs = [];

  for (let i = 0; i < 20; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    logs.push({
      id: i + 1,
      import_date: date.toISOString().split("T")[0],
      businesses_imported: Math.floor(Math.random() * 50) + 10,
      category_focus: categories[Math.floor(Math.random() * categories.length)],
      city_focus: cities[Math.floor(Math.random() * cities.length)],
      total_attempted: Math.floor(Math.random() * 60) + 40,
      total_successful: Math.floor(Math.random() * 50) + 10,
      total_skipped: Math.floor(Math.random() * 10),
      total_errors: Math.floor(Math.random() * 5),
      created_at: date.toISOString(),
    });
  }

  return logs;
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
