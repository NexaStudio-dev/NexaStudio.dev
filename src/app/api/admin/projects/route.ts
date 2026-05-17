import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth-store";
import { deleteManagedProject, getManagedProjects, saveManagedProject } from "@/lib/content-store";

export async function GET() {
  return NextResponse.json(await getManagedProjects());
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (user?.role !== "admin") {
    return NextResponse.json({ error: "Accès admin requis." }, { status: 403 });
  }

  const body = await request.json();
  const title = String(body.title ?? "").trim();

  if (!title) {
    return NextResponse.json({ error: "Titre du projet requis." }, { status: 400 });
  }

  const project = {
    id: String(body.id || `project-${Date.now().toString(36)}`),
    title,
    client: String(body.client || "Client privé"),
    year: String(body.year || new Date().getFullYear()),
    tags: String(body.tags || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    description: String(body.description || ""),
    delivered: String(body.delivered || "")
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean)
  };

  return NextResponse.json(await saveManagedProject(project));
}

export async function DELETE(request: NextRequest) {
  const user = await getCurrentUser();
  if (user?.role !== "admin") {
    return NextResponse.json({ error: "Accès admin requis." }, { status: 403 });
  }

  const { id } = (await request.json()) as { id?: string };

  if (!id) {
    return NextResponse.json({ error: "ID requis." }, { status: 400 });
  }

  return NextResponse.json(await deleteManagedProject(id));
}
