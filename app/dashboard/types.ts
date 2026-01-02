import { TransactionType } from "@prisma/client";

export type Transaction = {
    id: string;
    userId: string;
    categoryId: string;
    accountId: string;
    amount: number;
    description?: string;
    date: Date;
    type: TransactionType
}

export type ChartData = {
    name: string;
    amount: number;
}