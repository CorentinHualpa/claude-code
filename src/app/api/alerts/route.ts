import { NextRequest, NextResponse } from "next/server";
import type { CreateAlertPayload, AlertRule } from "@/types/alerts";
import { generateId } from "@/lib/utils";
import { alertRules } from "@/lib/alert-storage";

export async function GET() {
  const rules = Array.from(alertRules.values());
  return NextResponse.json({ rules });
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateAlertPayload = await request.json();

    const rule: AlertRule = {
      id: generateId(),
      type: body.type,
      coinId: body.coinId,
      coinName: body.coinName,
      threshold: body.threshold,
      email: body.email,
      enabled: true,
      cooldownMinutes: body.cooldownMinutes ?? 60,
      createdAt: new Date().toISOString(),
      lastTriggeredAt: null,
    };

    alertRules.set(rule.id, rule);

    return NextResponse.json({ rule }, { status: 201 });
  } catch (error) {
    console.error("Alert creation error:", error);
    return NextResponse.json(
      { error: "Failed to create alert rule" },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id || !alertRules.has(id)) {
    return NextResponse.json({ error: "Rule not found" }, { status: 404 });
  }

  alertRules.delete(id);
  return NextResponse.json({ success: true });
}

