'use server'

import { prisma } from "../../lib/prisma";
import { Transaction, ChartData } from "./types";

export const getDashboardData = async () => {
    const userId = "cmjdc0fw40000za32t67f96hs";

    const lastTwoMonthTransactions = await prisma.transaction.findMany({
        where: {
            userId,
            date: {
                gte: new Date(new Date().getFullYear(), new Date().getMonth() - 2, 1),
                lt: new Date(new Date().getFullYear(), new Date().getMonth(), 0),
            }
        },
        include: { category: true, account: true }
    })
    const monthMinusTwoTrasactions = lastTwoMonthTransactions.filter(transaction => {
        const startMonth = new Date(new Date().getFullYear(), new Date().getMonth() - 2, 1);
        const endMonth = new Date(new Date().getFullYear(), new Date().getMonth() - 1, 0);
        return transaction.date >= startMonth && transaction.date <= endMonth;
    });

    const monthMinusOneTransactions = lastTwoMonthTransactions.filter(transaction => {
        const startMonth = new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1);
        const endMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 0);
        return transaction.date >= startMonth && transaction.date <= endMonth;
    });
  
    let groupedExpenses:ChartData[] = []
    if (monthMinusOneTransactions.length > 0) {
        groupedExpenses = monthMinusOneTransactions.reduce<ChartData[]>((acc, transaction) => {
            const key = transaction.category?.name || "Uncategorized";
            const amount = Number(transaction.amount)
            const record = acc.find(record => record.name === key);
            if (record) {
                const total = record.amount + amount;
                return acc.map(rec => rec.name === key ? { name: rec.name, amount: Number(total.toFixed(2)) } : rec)
            } else {
                acc.push({ name: key, amount: Number(amount.toFixed(2)) })
            }
            return acc
        }, [])
    }

    const monthMinusTwoExpenses = monthMinusTwoTrasactions.reduce((sum, transaction) => {
        return Number(transaction.amount) > 0 ? sum + Number(transaction.amount) : sum;
    }, 0);
    const monthMinusOneExpenses = monthMinusOneTransactions.reduce((sum, transaction) => {
        return Number(transaction.amount) > 0 ? sum + Number(transaction.amount) : sum;
    }, 0);
    const perecentageChange = ((monthMinusOneExpenses - monthMinusTwoExpenses) / monthMinusTwoExpenses) * 100;
    return { monthMinusOneExpenses, perecentageChange, groupedExpenses };
}