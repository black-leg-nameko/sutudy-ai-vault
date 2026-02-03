import { saveNote } from "./actions";

export default function CreateNotePage() {
  return (
    <main className="max-w-2xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">新規ノート作成</h1>
      
      {/* action属性に後述する関数を渡すだけで、APIを作らずにデータを送れます */}
      <form action={saveNote} className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-medium">タイトル</label>
          <input
            name="title"
            type="text"
            required
            className="w-full p-2 border rounded-md text-black"
            placeholder="例: 微分積分学I"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium">内容</label>
          <textarea
            name="content"
            required
            rows={10}
            className="w-full p-2 border rounded-md text-black"
            placeholder="ここに学習内容を入力してください"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
        >
          保存して予想問題を作成
        </button>
      </form>
    </main>
  );
}
