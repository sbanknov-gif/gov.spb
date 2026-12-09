import AppealForm from "@/components/AppealForm";
export default function AppealPage() {
  return (
    <div className="container-content py-12">
      <h1 className="text-4xl font-bold mb-2">Смольный.com</h1>
      <p className="text-gray-600 mb-8">Электронная приёмная Правительства Санкт-Петербурга</p>
      <AppealForm />
    </div>
  );
}
