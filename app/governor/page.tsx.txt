export default function GovernorPage() {
  return (
    <div className="container-content py-12">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div className="w-full h-96 bg-gray-blue rounded-2xl flex items-center justify-center text-steel text-6xl font-bold">ФОТО</div>
        <div>
          <div className="text-sm text-steel font-semibold uppercase mb-2">Губернатор Санкт-Петербурга</div>
          <h1 className="text-4xl font-bold mb-4">Иванов Иван Иванович</h1>
          <p className="text-gray-600 mb-6">
            Губернатор Санкт-Петербурга — высшее должностное лицо города.
            Обеспечивает исполнение Конституции, законов и указов Президента РФ.
          </p>
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold mb-2">Биография</h2>
              <p className="text-gray-600">Родился в Санкт-Петербурге. Образование — высшее. Работал на государственных должностях.</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">Деятельность</h2>
              <p className="text-gray-600">Реализация городских программ, развитие инфраструктуры, социальная политика.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
