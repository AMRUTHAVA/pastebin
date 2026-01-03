import { NextResponse } from "next/server";
// import clientPromise from "@/lib/mongodb";
// import { nanoid } from "nanoid";

export async function POST() {
  return NextResponse.json(
    {
      id: "debug123",
      url: "http://localhost:3000/p/debug123"
    },
    { status: 201 }
  );
}
