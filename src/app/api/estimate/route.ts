
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, service, complexity, features } = body;

    if (!name?.trim() || !email?.trim() || !service || !complexity) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email." },
        { status: 400 }
      );
    }

    const validServices = ["website", "mobile", "ai", "software"];
    const validLevels = ["basic", "standard", "advanced"];

    if (!validServices.includes(service) || !validLevels.includes(complexity)) {
      return NextResponse.json(
        { error: "Invalid project selection." },
        { status: 400 }
      );
    }

    if (!Array.isArray(features)) {
      return NextResponse.json(
        { error: "Invalid features selection." },
        { status: 400 }
      );
    }

    const inquiry = {
      id: crypto.randomUUID(),
      name,
      email,
      service,
      complexity,
      features,
      company: body.company || "",
      message: body.message || "",
      submittedAt: new Date().toISOString(),
    };

    console.log("New Cynbit inquiry:", inquiry);

    return NextResponse.json({
      success: true,
      message: "Your inquiry was received.",
      inquiryId: inquiry.id,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process inquiry." },
      { status: 500 }
    );
  }
}
