'use client';

import { BasicCard } from "../../components/BasicCard";
import { DollarSign, ArrowDownRight, ArrowUpRight, TrendingUp, TrendingDown, PiggyBank } from "lucide-react";
import { useEffect, useState, useTransition } from "react";
import { Cell, Pie, PieChart, Tooltip } from 'recharts'
import { getDashboardData } from "./action";
import { ChartData } from "./types";
import { CATEGORY_COLORS } from "./constants"


export default function Dashboard() {
    const [isPending, startTransition] = useTransition();
    const [monthlyExpenses, setMonthlyExpenses] = useState<number | null>(null);
    const [percentageChange, setPercentageChange] = useState<number | null>(null);
    const [pieData, setPieData] = useState<ChartData[]>([])
    useEffect(() => {
        startTransition(async () => {
            const { monthMinusOneExpenses, perecentageChange, groupedExpenses } = await getDashboardData();
            setMonthlyExpenses(monthMinusOneExpenses);
            setPercentageChange(perecentageChange);
            setPieData(groupedExpenses)
        });
    }, [])
    return (
        <div className="min-h-screen bg-zinc-50 font-sans p-8">
            <div className="grid lg:grid-cols-2 gap-4">
                <div className="grid lg:grid-cols-1 gap-4">
                    {/* <BasicCard>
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
                    </BasicCard> */}
                    {
                        monthlyExpenses &&
                        <BasicCard>
                            <div className="flex justify-between text-center items-center">
                                <div className="flex gap-2 text-center items-center">
                                    <div className="w-8 aspect-square w-8 h-8 bg-red-200 rounded-lg flex items-center justify-center">
                                        <ArrowDownRight color='red' size={"18"} />
                                    </div>
                                    <h3 className="text-sm">Monthly Expense</h3>
                                </div>
                                <div className="flex gap-2">
                                    {
                                    percentageChange && percentageChange < 0 ? (
                                        <div className="flex gap-2">
                                            <TrendingDown size={18} color="red" />
                                            <div className="text-sm font-medium text-red-600">{Math.abs(percentageChange).toFixed(1)}%</div>
                                        </div>
                                    ) : (
                                        <div className="flex gap-2">
                                            <TrendingUp size={18} color="green" />
                                            <div className="text-sm font-medium text-green-600">{percentageChange?.toFixed(1)}%</div>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div>
                                <p className="text-2xl font-bold mt-3 text-slate-900">${monthlyExpenses}</p>
                            </div>
                        </BasicCard>
                    }
                    {/* <BasicCard>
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
                    </BasicCard> */}
                    {/* <BasicCard>
                        <div className="flex justify-between text-center items-center">
                            <div className="flex gap-2 text-center items-center">
                                <div className="w-8 aspect-square w-8 h-8 bg-purple-200 rounded-lg flex items-center justify-center">
                                    <DollarSign color='purple' size={"18"} />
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
                    </BasicCard> */}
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
                                data={pieData}
                                dataKey="amount"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius="80%"
                                innerRadius="60%"
                                fill="#8884d8"
                            >
                                {
                                    pieData.map((entry, index) => (
                                        <Cell key={`cell-${entry.name}`}
                                            fill={CATEGORY_COLORS[entry.name]} />
                                    ))
                                }
                                <Tooltip cursor={true} />
                            </Pie>
                        </PieChart>
                    </div>
                    <div className="flex flex-col mt-4">
                        {
                            pieData.map((entry, index) => (
                                <div key={index} className="flex justify-between">
                                    <div key={`legend-${entry.name}`} className="flex items-center gap-2 mt-2">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[entry.name] }}></div>
                                        <div className="text-sm text-slate-700">{entry.name}</div>
                                    </div>
                                    <div className="text-sm text-slate-700 font-bold">${entry.amount.toFixed(2)}</div>
                                </div>
                            ))
                        }

                    </div>
                </BasicCard>

            </div>

        </div>
    );
}