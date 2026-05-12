import React from 'react';
import { Users, FileSignature, TrendingUp, ArrowUpRight } from 'lucide-react';

export function MetricsDashboard() {
  const metrics = [
    { title: 'Novos Clientes', value: '24', change: '+12%', icon: Users, color: 'text-primary', bg: 'bg-support' },
    { title: 'Contratos Fechados (Mês)', value: '18', change: '+5%', icon: FileSignature, color: 'text-primary', bg: 'bg-support' },
    { title: 'Taxa de Conversão', value: '42%', change: '+2.4%', icon: TrendingUp, color: 'text-primary', bg: 'bg-support' },
  ];

  return (
    <div className="p-6 md:p-8 h-full overflow-y-auto bg-background ">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-hanken font-bold text-primary  mb-2">Visão Geral</h1>
        <p className="text-muted-foreground  mb-8">Acompanhe as métricas de conversão e aquisição de clientes.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {metrics.map((item, idx) => (
            <div key={idx} className="bg-card text-card-foreground  rounded-xl shadow-sm border border-border  p-6 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-lg ${item.bg} `}>
                  <item.icon className={item.color} size={24} />
                </div>
                <div className="flex items-center gap-1 text-primary text-sm font-medium">
                  <ArrowUpRight size={16} />
                  <span>{item.change}</span>
                </div>
              </div>
              <h3 className="text-muted-foreground  text-sm font-medium mb-1">{item.title}</h3>
              <p className="text-3xl font-hanken font-bold text-primary ">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-card text-card-foreground  rounded-xl shadow-sm border border-border  p-6">
          <h2 className="text-lg font-hanken font-bold text-primary  mb-4">Contratos Recentes</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border  text-sm text-muted-foreground ">
                  <th className="py-3 font-medium">Cliente</th>
                  <th className="py-3 font-medium">Data</th>
                  <th className="py-3 font-medium">Serviço</th>
                  <th className="py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border text-sm">
                  <td className="py-4 font-medium text-foreground ">Roberto Almeida</td>
                  <td className="py-4 text-muted-foreground ">12/05/2026</td>
                  <td className="py-4 text-muted-foreground ">Assessoria Completa</td>
                  <td className="py-4">
                    <span className="bg-support text-primary px-2 py-1 rounded text-xs font-medium border border-transparent">Assinado</span>
                  </td>
                </tr>
                <tr className="border-b border-border text-sm">
                  <td className="py-4 font-medium text-foreground ">Juliana Costa</td>
                  <td className="py-4 text-muted-foreground ">10/05/2026</td>
                  <td className="py-4 text-muted-foreground ">Análise de Débitos</td>
                  <td className="py-4">
                    <span className="bg-muted text-foreground px-2 py-1 rounded text-xs font-medium border border-border">Pendente</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
