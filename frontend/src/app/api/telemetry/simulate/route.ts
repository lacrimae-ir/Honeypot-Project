import { NextRequest, NextResponse } from "next/server";
import { telemetryStore } from "@/lib/telemetryStore";

export async function POST(request: NextRequest) {
  try {
    let count = 5;
    try {
      const body = await request.json();
      if (body && typeof body.count === "number" && body.count > 0) {
        count = Math.min(Math.floor(body.count), 100);
      }
    } catch {
      // Default to 5 attacks
    }

    const attacks = telemetryStore.addBatch(count);
    const snapshot = telemetryStore.getSnapshot();

    return NextResponse.json(
      {
        status: "success",
        message: `Generated and ingested ${attacks.length} attack events`,
        attacksCount: attacks.length,
        recentAdded: attacks.slice(-5),
        snapshot,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 }
    );
  }
}
