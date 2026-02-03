"use server";

import fs from "fs";
import path from "path";
import { redirect } from "next/navigation";

export async function saveNote(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  const filePath = path.join(process.cwd(), "content", `${title}.md`);

  fs.writeFileSync(filePath, content, "utf8");

  console.log(`Saved: ${filePath}`);

  redirect("/notes");
}
