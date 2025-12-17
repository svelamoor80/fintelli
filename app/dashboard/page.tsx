'use client';

import { BasicCard } from "../../components/BasicCard";
import { DollarSign, ArrowDownRight, ArrowUpRight, TrendingUp, TrendingDown, PiggyBank } from "lucide-react";
import { Cell, Pie, PieChart, Tooltip } from 'recharts'

const data = [
    { name: 'Housing', value: 800 },
    { name: 'Food', value: 600 },
    { name: 'Transportation', value: 400 },
    { name: 'Entertainment', value: 300 },
    { name: 'Healthcare', value: 200 },
];

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#8dd1e1'];

export default function Dashboard() {
    return (
        <div className="min-h-screen bg-zinc-50 font-sans p-8">
            <div className="grid lg:grid-cols-2 gap-4">
                <div className="grid lg:grid-cols-2 gap-4">
                    <BasicCard>
                        <div className="flex justify-between text-center items-center">
                            <div className="flex gap-2 text-center items-center">
                                <div className="w-8 aspect-square w-8 h-8 bg-blue-200 rounded-lg flex items-center justify-center">
                                    <ArrowUpRight color='blue' size={"18"} />
                                </div>
                                <h3 className="text-sm">Monthly Income</h3>
                            </div>
                            <div className="flex gap-2">
                                <TrendingUp size={18} color="green" />
                                <div className="text-sm font-medium text-green-600">2.3%</div>
                            </div>
                        </div>
                        <div>
                            <p className="text-2xl font-bold mt-3 text-slate-900">$5,000</p>
                        </div>
                    </BasicCard>
                    <BasicCard>
                        <div className="flex justify-between text-center items-center">
                            <div className="flex gap-2 text-center items-center">
                                <div className="w-8 aspect-square w-8 h-8 bg-red-200 rounded-lg flex items-center justify-center">
                                    <ArrowDownRight color='red' size={"18"} />
                                </div>
                                <h3 className="text-sm">Monthly Expense</h3>
                            </div>
                            <div className="flex gap-2">
                                <TrendingDown size={18} color="red" />
                                <div className="text-sm font-medium text-red-600">3.1%</div>
                            </div>
                        </div>
                        <div>
                            <p className="text-2xl font-bold mt-3 text-slate-900">$3,800</p>
                        </div>
                    </BasicCard>
                    <BasicCard>
                        <div className="flex justify-between text-center items-center">
                            <div className="flex gap-2 text-center items-center">
                                <div className="w-8 aspect-square w-8 h-8 bg-red-200 rounded-lg flex items-center justify-center">
                                    <PiggyBank color='red' size={"18"} />
                                </div>
                                <h3 className="text-sm">This Month Savings</h3>
                            </div>
                            <div className="flex gap-2">
                                <TrendingUp size={18} color="green" />
                                <div className="text-sm font-medium text-green-600">10%</div>
                            </div>
                        </div>
                        <div>
                            <p className="text-2xl font-bold mt-3 text-slate-900">$1,400</p>
                        </div>
                    </BasicCard>
                    <BasicCard>
                        <div className="flex justify-between text-center items-center">
                            <div className="flex gap-2 text-center items-center">
                                <div className="w-8 aspect-square w-8 h-8 bg-purple-200 rounded-lg flex items-center justify-center">
                                    <PiggyBank color='purple' size={"18"} />
                                </div>
                                <h3 className="text-sm">Total Balance</h3>
                            </div>
                            <div className="flex gap-2">
                                <TrendingUp size={18} color="green" />
                                <div className="text-sm font-medium text-green-600">8%</div>
                            </div>
                        </div>
                        <div>
                            <p className="text-2xl font-bold mt-3 text-slate-900">$12,400</p>
                        </div>
                    </BasicCard>
                </div>

                <BasicCard>
                    AI Expense Prediction
                </BasicCard>
            </div>

            <div>
                <BasicCard className="mt-4" cardTitle="Spending by Category">
                    <div className="max-w flex items-center text-center">
                        <PieChart style={{ minWidth: "0px", width: '100%', height: "300px" }} responsive>
                            <Pie
                                data={data}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius="80%"
                                innerRadius="60%"
                                fill="#8884d8"
                            >
                                {
                                    data.map((entry, index) => (
                                        <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                                    ))
                                }
                                <Tooltip cursor={true} />
                            </Pie>
                        </PieChart>
                    </div>
                    <div className="flex flex-col mt-4">
                    {
                        data.map((entry, index) => (
                            <div key={index} className="flex justify-between">
                            <div key={`legend-${entry.name}`} className="flex items-center gap-2 mt-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                                <div className="text-sm text-slate-700">{entry.name}</div>
                            </div>
                            <div className="text-sm text-slate-700 font-bold">${entry.value}</div>
                        </div>

                        ))
                    }

                </div>
                </BasicCard>
                
            </div>

        </div>
    );
}