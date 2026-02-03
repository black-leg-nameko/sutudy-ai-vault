import fs from "fs";
import path from "path";
import Link from "next/link";

export default function NotesListPage() {
  const contentDir = path.join(process.cwd(), "content");
  
  if (!fs.existsSync(contentDir)) {
    fs.mkdirSync(contentDir);
  }

  const files = fs.readdirSync(contentDir);

  return (
    <main className="max-w-4xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">ノート一覧</h1>
        <Link 
          href="/notes/create" 
          className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700"
        >
          ＋ 新規作成
        </Link>
      </div>

      {files.length === 0 ? (
        <p className="text-gray-500">ノートがありません。</p>
      ) : (
        <div className="grid gap-4 shadow-sm">
          {files.map((filename) => (
            <div key={filename} className="p-4 border rounded-lg hover:bg-gray-50 transition">
              <Link href={`/notes/view/${filename.replace(".md", "")}`} className="block">
                <h2 className="text-xl font-semibold text-blue-600">
                  {filename.replace(".md", "")}
                </h2>
                <p className="text-sm text-gray-400">Markdown形式</p>
              </Link>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
