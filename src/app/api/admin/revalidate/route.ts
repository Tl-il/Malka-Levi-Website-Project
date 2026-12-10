import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export async function POST() {
  revalidateTag("catalog");
  return NextResponse.json({ revalidated: true, tag: "catalog" });
}
