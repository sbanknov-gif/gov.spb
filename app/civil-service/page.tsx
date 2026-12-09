export default function CivilServicePage() {
  return (
    <div className="container-content py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-2">Государственная служба</h1>
      <p className="text-gray-600 mb-8">Информация о поступлении на государственную гражданскую службу</p>
      <h2 className="text-2xl font-bold mb-3">Требования к кандидатам</h2>
      <ul className="list-disc list-inside space-y-2 text-gray-600 mb-8">
        <li>Гражданство Российской Федерации</li>
        <li>Высшее образование</li>
        <li>Отсутствие судимости</li>
      </ul>
      <h2 className="text-2xl font-bold mb-3">Порядок конкурсного отбора</h2>
      <ol className="list-decimal list-inside space-y-2 text-gray-600 mb-8">
        <li>Подача документов</li>
        <li>Проверка требований</li>
        <li>Конкурсная комиссия</li>
        <li>Назначение на должность</li>
      </ol>
      <h2 className="text-2xl font-bold mb-3">Необходимые документы</h2>
      <ul className="list-disc list-inside space-y-2 text-gray-600">
        <li>Заявление</li>
        <li>Копия паспорта</li>
        <li>Копия диплома</li>
        <li>Справка об отсутствии судимости</li>
      </ul>
    </div>
  );
}
