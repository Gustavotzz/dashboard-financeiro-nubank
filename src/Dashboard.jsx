import { useState } from "react";
import {
  Eye,
  EyeOff,
  CreditCard,
  QrCode,
  ArrowUpRight,
  ArrowDownLeft,
  Utensils,
  Car,
  Gamepad2,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [showBalance, setShowBalance] = useState(true);

  const balance = 7850.45;
  const invoice = 2350.8;
  const limit = 5000;
  const progress = (invoice / limit) * 100;

  const weeklyData = [
    { day: "Seg", value: 120 },
    { day: "Ter", value: 90 },
    { day: "Qua", value: 150 },
    { day: "Qui", value: 80 },
    { day: "Sex", value: 200 },
    { day: "Sáb", value: 170 },
    { day: "Dom", value: 110 },
  ];

  const transactions = [
    { id: 1, name: "Restaurante", icon: <Utensils size={18} />, value: -75.9 },
    { id: 2, name: "Uber", icon: <Car size={18} />, value: -32.5 },
    { id: 3, name: "Cinema", icon: <Gamepad2 size={18} />, value: -45.0 },
  ];

  return (
    <div className="min-h-screen bg-[#EDE1F5] flex justify-center p-4">
      <div className="w-full max-w-md space-y-6">

        {/* Saldo */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Saldo em conta</span>
            <button onClick={() => setShowBalance(!showBalance)}>
              {showBalance ? <Eye size={20} /> : <EyeOff size={20} />}
            </button>
          </div>

          <h1 className="text-3xl font-semibold mt-2 text-[#820AD1]">
            {showBalance ? `R$ ${balance.toFixed(2)}` : "••••••"}
          </h1>
        </div>

        {/* Cartão */}
        <div className="bg-white p-6 rounded-2xl shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-gray-700">
            <CreditCard size={20} />
            <span className="font-medium">Cartão de Crédito</span>
          </div>

          <div>
            <p className="text-sm text-gray-500">Fatura atual</p>
            <p className="text-xl font-semibold text-[#820AD1]">
              R$ {invoice.toFixed(2)}
            </p>
            <p className="text-sm text-gray-500">
              Limite disponível: R$ {(limit - invoice).toFixed(2)}
            </p>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-[#820AD1] h-2 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Atalhos */}
        <div className="grid grid-cols-4 gap-4 text-center">
          {[
            { icon: <QrCode />, label: "Pix" },
            { icon: <ArrowUpRight />, label: "Transferir" },
            { icon: <ArrowDownLeft />, label: "Depositar" },
            { icon: <CreditCard />, label: "Cartão" },
          ].map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              <div className="bg-[#820AD1] text-white p-4 rounded-full shadow-md">
                {item.icon}
              </div>
              <span className="text-sm">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Gráfico */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="font-medium mb-4 text-gray-700">
            Gastos da Semana
          </h3>

          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#820AD1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Histórico */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="font-medium mb-4 text-gray-700">
            Histórico
          </h3>

          <div className="space-y-4">
            {transactions.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="bg-gray-100 p-2 rounded-full">
                    {item.icon}
                  </div>
                  <span>{item.name}</span>
                </div>
                <span className="text-red-500 font-medium">
                  - R$ {Math.abs(item.value).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}