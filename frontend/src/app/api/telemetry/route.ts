import { NextRequest, NextResponse } from "next/server";
import { telemetryStore } from "@/lib/telemetryStore";

export async function GET() {
  const snapshot = telemetryStore.getSnapshot();
  return NextResponse.json({
    status: "success",
    timestamp: new Date().toISOString(),
    data: snapshot,
  });
}

export async function POST(request: NextRequest) {
  try {
    let body = {};
    try {
      body = await request.json();
    } catch {
      // Body may be empty, which is allowed (will generate random attack preset)
      body = {};
    }

    const newAttack = telemetryStore.addAttack(body);
    const snapshot = telemetryStore.getSnapshot();

    return NextResponse.json(
      {
        status: "success",
        message: "Attack event ingested successfully",
        attack: newAttack,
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

export async function DELETE() {
  telemetryStore.reset();
  return NextResponse.json({
    status: "success",
    message: "Telemetry store reset to baseline state",
    snapshot: telemetryStore.getSnapshot(),
  });
}
