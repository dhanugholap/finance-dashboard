import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { TrendingUp, AlertCircle, Award, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { getMonthlyData } from '../../data/mockData'

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899']

export default function Insights() {
    const { transactions } = useApp()

    const expenses = transactions.filter(t => t.type === 'expense')
    const categoryTotals = expenses.reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount
        return acc
    }, {})

    const sorted = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])
    const topCategory = sorted[0]
    const chartData = sorted.map(([name, value]) => ({ name, value }))

    const monthlyData = getMonthlyData(transactions)
    const lastMonth = monthlyData[monthlyData.length - 1]
    const prevMonth = monthlyData[monthlyData.length - 2]

    const expenseDiff = lastMonth && prevMonth
        ? (((lastMonth.expenses - prevMonth.expenses) / prevMonth.expenses) * 100).toFixed(1)
        : 0
    const savingsRate = lastMonth
        ? (((lastMonth.income - lastMonth.expenses) / lastMonth.income) * 100).toFixed(1)
        : 0

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-2 mb-2">
                        <Award className="w-5 h-5 text-amber-500" />
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Top Spending</span>
                    </div>
                    <div className="text-xl font-bold text-gray-900 dark:text-white">{topCategory?.[0] || 'N/A'}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        ₹{topCategory?.[1]?.toLocaleString('en-IN') || 0} total
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-2 mb-2">
                        {expenseDiff > 0
                            ? <ArrowUpRight className="w-5 h-5 text-red-500" />
                            : <ArrowDownRight className="w-5 h-5 text-green-500" />}
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Expense Change</span>
                    </div>
                    <div className={`text-xl font-bold ${expenseDiff > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {expenseDiff > 0 ? '+' : ''}{expenseDiff}%
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">vs previous month</div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-5 h-5 text-blue-500" />
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Savings Rate</span>
                    </div>
                    <div className="text-xl font-bold text-blue-600 dark:text-blue-400">{savingsRate}%</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">of income saved</div>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Monthly Comparison</h3>
                <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={monthlyData} barGap={4}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                        <YAxis tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 12 }} />
                        <Tooltip formatter={v => `₹${v.toLocaleString('en-IN')}`} />
                        <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} name="Income" />
                        <Bar dataKey="expenses" fill="#ef4444" radius={[4, 4, 0, 0]} name="Expenses" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Spending by Category</h3>
                {chartData.length === 0 ? (
                    <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-8">No expense data yet</p>
                ) : (
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={chartData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis type="number" tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11 }} />
                            <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={100} />
                            <Tooltip formatter={v => `₹${v.toLocaleString('en-IN')}`} />
                            <Bar dataKey="value" radius={[0, 4, 4, 0]} name="Amount">
                                {chartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                )}
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-2 mb-3">
                    <AlertCircle className="w-5 h-5 text-blue-500" />
                    <h3 className="font-semibold text-gray-800 dark:text-white">Observations</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li className="flex items-start gap-2">
                        <span className="text-blue-500 mt-0.5">•</span>
                        <span>Highest spending is on <strong className="text-gray-800 dark:text-white">{topCategory?.[0] || 'N/A'}</strong> — worth keeping an eye on.</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-0.5">•</span>
                        <span>Saving <strong className="text-gray-800 dark:text-white">{savingsRate}%</strong> of income. Anything above 20% is solid.</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className={expenseDiff > 0 ? 'text-red-500 mt-0.5' : 'text-green-500 mt-0.5'}>•</span>
                        <span>Expenses {expenseDiff > 0 ? 'went up' : 'went down'} by <strong className="text-gray-800 dark:text-white">{Math.abs(expenseDiff)}%</strong> from last month.</span>
                    </li>
                </ul>
            </div>
        </div>
    )
}
