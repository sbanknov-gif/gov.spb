import Link from "next/link";
export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-16 h-16 rounded-full bg-steel text-white flex items-center justify-center font-bold text-2xl mb-6">СП</div>
      <div className="text-8xl font-bold text-steel mb-2">404 :(</div>
      <h1 className="text-2xl font-bold mb-4">Страница не найдена</h1>
      <p className="text-gray-600 mb-6">Возможно, страница была удалена или перемещена.</p>
      <Link href="/" className="bg-steel text-white px-6 py-3 rounded-lg">На главную</Link>
    </div>
  );
}
