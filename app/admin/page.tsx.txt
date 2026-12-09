export default function AdminHome() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Дашборд</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-xl border"><h2 className="font-semibold mb-2">Добро пожаловать</h2><p className="text-gray-600 text-sm">Управляйте сайтом через меню слева.</p></div>
        <div className="bg-white p-6 rounded-xl border"><h2 className="font-semibold mb-2">Быстрый старт</h2><ul className="text-sm text-gray-600 space-y-1"><li>1. Добавьте слайды</li><li>2. Опубликуйте новости</li><li>3. Загрузите документы</li></ul></div>
      </div>
    </div>
  );
}
