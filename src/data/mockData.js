export const CATEGORIES = [
    'Food & Dining',
    'Transport',
    'Shopping',
    'Entertainment',
    'Health',
    'Utilities',
    'Salary',
    'Freelance',
    'Investment',
    'Other',
]

export const initialTransactions = [
    { id: 1, date: '2026-01-05', description: 'Salary Credit', amount: 75000, category: 'Salary', type: 'income' },
    { id: 2, date: '2026-01-08', description: 'Grocery Store', amount: 2400, category: 'Food & Dining', type: 'expense' },
    { id: 3, date: '2026-01-10', description: 'Uber Ride', amount: 350, category: 'Transport', type: 'expense' },
    { id: 4, date: '2026-01-12', description: 'Netflix Subscription', amount: 649, category: 'Entertainment', type: 'expense' },
    { id: 5, date: '2026-01-15', description: 'Freelance Project', amount: 15000, category: 'Freelance', type: 'income' },
    { id: 6, date: '2026-01-18', description: 'Electricity Bill', amount: 1800, category: 'Utilities', type: 'expense' },
    { id: 7, date: '2026-01-20', description: 'Amazon Shopping', amount: 3200, category: 'Shopping', type: 'expense' },
    { id: 8, date: '2026-01-22', description: 'Doctor Visit', amount: 800, category: 'Health', type: 'expense' },
    { id: 9, date: '2026-01-25', description: 'Mutual Fund SIP', amount: 5000, category: 'Investment', type: 'expense' },
    { id: 10, date: '2026-01-28', description: 'Restaurant Dinner', amount: 1200, category: 'Food & Dining', type: 'expense' },
    { id: 11, date: '2026-02-05', description: 'Salary Credit', amount: 75000, category: 'Salary', type: 'income' },
    { id: 12, date: '2026-02-07', description: 'Petrol', amount: 600, category: 'Transport', type: 'expense' },
    { id: 13, date: '2026-02-10', description: 'Grocery Store', amount: 2100, category: 'Food & Dining', type: 'expense' },
    { id: 14, date: '2026-02-14', description: 'Movie Tickets', amount: 900, category: 'Entertainment', type: 'expense' },
    { id: 15, date: '2026-02-18', description: 'Freelance Payment', amount: 20000, category: 'Freelance', type: 'income' },
    { id: 16, date: '2026-02-20', description: 'Internet Bill', amount: 999, category: 'Utilities', type: 'expense' },
    { id: 17, date: '2026-02-22', description: 'Clothes Shopping', amount: 4500, category: 'Shopping', type: 'expense' },
    { id: 18, date: '2026-02-25', description: 'Gym Membership', amount: 1500, category: 'Health', type: 'expense' },
    { id: 19, date: '2026-02-26', description: 'Mutual Fund SIP', amount: 5000, category: 'Investment', type: 'expense' },
    { id: 20, date: '2026-03-05', description: 'Salary Credit', amount: 75000, category: 'Salary', type: 'income' },
    { id: 21, date: '2026-03-08', description: 'Grocery Store', amount: 2800, category: 'Food & Dining', type: 'expense' },
    { id: 22, date: '2026-03-10', description: 'Auto Rickshaw', amount: 200, category: 'Transport', type: 'expense' },
    { id: 23, date: '2026-03-12', description: 'Spotify Premium', amount: 119, category: 'Entertainment', type: 'expense' },
    { id: 24, date: '2026-03-15', description: 'Freelance Project', amount: 12000, category: 'Freelance', type: 'income' },
    { id: 25, date: '2026-03-18', description: 'Water Bill', amount: 400, category: 'Utilities', type: 'expense' },
    { id: 26, date: '2026-03-20', description: 'Electronics', amount: 8000, category: 'Shopping', type: 'expense' },
    { id: 27, date: '2026-03-22', description: 'Medicine', amount: 650, category: 'Health', type: 'expense' },
    { id: 28, date: '2026-03-25', description: 'Stock Investment', amount: 10000, category: 'Investment', type: 'expense' },
    { id: 29, date: '2026-03-28', description: 'Food Delivery', amount: 750, category: 'Food & Dining', type: 'expense' },
    { id: 30, date: '2026-03-30', description: 'Bonus', amount: 10000, category: 'Salary', type: 'income' },
]

export function getMonthlyData(transactions) {
    const map = {}
    transactions.forEach(tx => {
        const d = new Date(tx.date)
        const key = `${d.getFullYear()}-${d.getMonth()}`
        const label = d.toLocaleString('default', { month: 'short' })
        if (!map[key]) map[key] = { month: label, income: 0, expenses: 0 }
        if (tx.type === 'income') map[key].income += tx.amount
        else map[key].expenses += tx.amount
    })
    return Object.values(map).sort((a, b) => {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        return months.indexOf(a.month) - months.indexOf(b.month)
    })
}
