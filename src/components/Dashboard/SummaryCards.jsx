import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { useApp } from '../../context/AppContext'

function Card({ title, amount, icon: Icon, color, trend }) {
    return (
        <div className={`bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow`}>
            <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">{title}</span>
                <div className={`p-2 rounded-xl ${color}`}>
                    <Icon className="w-5 h-5 text-white" />
                </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
                ₹{amount.toLocaleString('en-IN')}
            </div>
            {trend && (
                <div className={`flex items-center gap-1 mt-1 text-xs ${trend > 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {trend > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    <span>{Math.abs(trend)}% vs last month</span>
                </div>
            )}
        </div>
    )
}

export default function SummaryCards() {
    const { transactions } = useApp()

    const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
    const balance = totalIncome - totalExpenses

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card title="Total Balance" amount={balance} icon={Wallet} color="bg-blue-500" trend={5.2} />
            <Card title="Total Income" amount={totalIncome} icon={TrendingUp} color="bg-green-500" trend={8.1} />
            <Card title="Total Expenses" amount={totalExpenses} icon={TrendingDown} color="bg-red-500" trend={-3.4} />
        </div>
    )
}
