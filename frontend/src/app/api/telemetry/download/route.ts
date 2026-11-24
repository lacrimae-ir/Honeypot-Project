import { NextResponse } from "next/server";
import { telemetryStore } from "@/lib/telemetryStore";

export async function POST() {
  const newCount = telemetryStore.recordReportDownload();
  return NextResponse.json({
    status: "success",
    message: "Report download recorded",
    downloadsCount: newCount,
    snapshot: telemetryStore.getSnapshot(),
  });
}
