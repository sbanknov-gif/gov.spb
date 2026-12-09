export default function ContactsPage() {
  return (
    <div className="container-content py-12">
      <h1 className="text-4xl font-bold mb-2">Контакты</h1>
      <p className="text-gray-600 mb-8">Связь с Правительством Санкт-Петербурга</p>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">Смольный</h2>
          <dl className="space-y-2 text-sm">
            <div><dt className="font-medium inline">Адрес: </dt><dd className="inline">Санкт-Петербург, Смольный</dd></div>
            <div><dt className="font-medium inline">Телефон: </dt><dd className="inline">+7 (812) 000-00-00</dd></div>
            <div><dt className="font-medium inline">Email: </dt><dd className="inline">info@gov-spb.ru</dd></div>
          </dl>
        </div>
        <div className="bg-gray-blue-light rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">Электронная приёмная</h2>
          <p className="text-sm text-gray-600 mb-4">Направьте обращение через официальную форму.</p>
          <a href="/appeal" className="inline-block bg-steel text-white px-5 py-2.5 rounded-lg">Перейти →</a>
        </div>
      </div>
    </div>
  );
}
