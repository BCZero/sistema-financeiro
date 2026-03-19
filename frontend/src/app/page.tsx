"use client";

import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import { PlusCircle, CreditCard, DollarSign, TrendingUp, Wallet, Moon, Sun } from 'lucide-react';

// ==========================================
// DADOS FICTÍCIOS PARA O PROTÓTIPO VISUAL
// ==========================================
const savingsData = [
  { month: 'Jan', amount: 1500, target: 1000 },
  { month: 'Fev', amount: 1800, target: 1000 },
  { month: 'Mar', amount: 2200, target: 1000 },
  { month: 'Abr', amount: 2600, target: 1000 },
];

const budgetVsActual = [
  { month: 'Jan', previsto: 4000, realizado: 3800 },
  { month: 'Fev', previsto: 4000, realizado: 4200 },
  { month: 'Mar', previsto: 4000, realizado: 3900 },
];

const expenseBreakdown = [
  { name: 'Fixas', value: 2500 },
  { name: 'Variáveis', value: 1200 },
  { name: 'Extraordinárias', value: 300 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b']; // Azul, Verde, Laranja

export default function Dashboard() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className={`min-h-screen p-4 md:p-8 transition-colors duration-300 ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* ======================= HEADER ======================= */}
      <header className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Painel Financeiro</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Bem-vindo de volta! Acompanhe suas finanças.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-3 rounded-full bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 hover:scale-105 transition-transform"
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-600" />}
          </button>
          
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 border-2 border-white shadow-md"></div>
        </div>
      </header>

      {/* ================= AÇÕES RÁPIDAS (Mobile-First Focus) ================= */}
      <div className="flex gap-4 mb-8 overflow-x-auto pb-4 hide-scrollbar">
        <button className="flex-shrink-0 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-medium shadow-lg shadow-blue-600/20 transition-all active:scale-95">
          <PlusCircle size={22} />
          Novo Lançamento
        </button>
        <button className="flex-shrink-0 flex items-center gap-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 px-6 py-4 rounded-xl font-medium border border-slate-200 dark:border-slate-700 shadow-sm transition-all active:scale-95">
          <CreditCard size={22} className="text-purple-500" />
          Gerenciar Faturas
        </button>
      </div>

      {/* ================= CARTÕES DE RESUMO ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform"><Wallet size={80} /></div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Saldo Atual</p>
          <p className="text-3xl font-bold">R$ 15.430,00</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform"><TrendingUp size={80} /></div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Receitas (Mês)</p>
          <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">+ R$ 8.500,00</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform"><DollarSign size={80} /></div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Despesas (Mês)</p>
          <p className="text-3xl font-bold text-rose-600 dark:text-rose-400">- R$ 4.200,00</p>
        </div>

      </div>

      {/* ================= GRÁFICOS (Recharts) ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        
        {/* Gráfico 1: Evolução da Poupança */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <h2 className="text-xl font-bold mb-6">Evolução de Poupança vs Metas</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={savingsData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? '#334155' : '#e2e8f0'} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: isDarkMode ? '#94a3b8' : '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: isDarkMode ? '#94a3b8' : '#64748b' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: isDarkMode ? '#1e293b' : '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
                <Legend verticalAlign="top" height={36} iconType="circle" />
                <Line type="monotone" dataKey="amount" name="Poupança Acumulada" stroke="#10b981" strokeWidth={4} activeDot={{ r: 8 }} />
                <Line type="dashed" dataKey="target" name="Meta de Aporte Mensal" stroke="#8b5cf6" strokeWidth={3} strokeDasharray="6 6" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico 2: Previsto vs Realizado */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <h2 className="text-xl font-bold mb-6">Custo Mensal: Previsto vs Realizado</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={budgetVsActual} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? '#334155' : '#e2e8f0'} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: isDarkMode ? '#94a3b8' : '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: isDarkMode ? '#94a3b8' : '#64748b' }} />
                <Tooltip 
                  cursor={{ fill: isDarkMode ? '#334155' : '#f1f5f9' }}
                  contentStyle={{ backgroundColor: isDarkMode ? '#1e293b' : '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Legend verticalAlign="top" height={36} iconType="circle" />
                <Bar dataKey="previsto" name="Orçamento Previsto" fill="#94a3b8" radius={[6, 6, 0, 0]} barSize={32} />
                <Bar dataKey="realizado" name="Gasto Realizado" fill="#ef4444" radius={[6, 6, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico 3: Divisão de Despesas (Pie Chart) - Ocupa 2 colunas em telas grandes */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm lg:col-span-2">
          <h2 className="text-xl font-bold mb-6">Divisão de Despesas (Mês Atual)</h2>
          
          <div className="flex flex-col md:flex-row items-center justify-evenly">
            <div className="h-64 w-full md:w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {expenseBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: isDarkMode ? '#1e293b' : '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ color: isDarkMode ? '#f8fafc' : '#0f172a', fontWeight: 'bold' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="w-full md:w-1/3 flex flex-col gap-5 mt-6 md:mt-0">
              {expenseBreakdown.map((item, index) => (
                <div key={item.name} className="flex flex-col">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full shadow-sm" style={{ backgroundColor: COLORS[index] }}></div>
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{item.name}</span>
                    </div>
                    <span className="font-bold text-lg">R$ {item.value}</span>
                  </div>
                  {/* Visual Progress Bar just for aesthetic */}
                  <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2">
                    <div className="h-2 rounded-full" style={{ width: `${(item.value / 4000) * 100}%`, backgroundColor: COLORS[index] }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
