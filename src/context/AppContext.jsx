import { createContext, useContext, useState, useEffect } from 'react'
import { initialTransactions } from '../data/mockData'

const AppContext = createContext()

export function AppProvider({ children }) {
    const [transactions, setTransactions] = useState(() => {
        const saved = localStorage.getItem('fd_transactions')
        return saved ? JSON.parse(saved) : initialTransactions
    })
    const [role, setRole] = useState(() => localStorage.getItem('fd_role') || 'viewer')
    const [darkMode, setDarkMode] = useState(() => localStorage.getItem('fd_dark') === 'true')
    const [filters, setFilters] = useState({ search: '', type: 'all', category: 'all', sortBy: 'date-desc' })

    useEffect(() => {
        localStorage.setItem('fd_transactions', JSON.stringify(transactions))
    }, [transactions])

    useEffect(() => {
        localStorage.setItem('fd_role', role)
    }, [role])

    useEffect(() => {
        localStorage.setItem('fd_dark', darkMode)
        if (darkMode) document.documentElement.classList.add('dark')
        else document.documentElement.classList.remove('dark')
    }, [darkMode])

    const addTransaction = (tx) => {
        setTransactions(prev => [...prev, { ...tx, id: Date.now() }])
    }

    const editTransaction = (id, updated) => {
        setTransactions(prev => prev.map(tx => tx.id === id ? { ...tx, ...updated } : tx))
    }

    const deleteTransaction = (id) => {
        setTransactions(prev => prev.filter(tx => tx.id !== id))
    }

    const filteredTransactions = transactions
        .filter(tx => {
            const matchSearch = tx.description.toLowerCase().includes(filters.search.toLowerCase()) ||
                tx.category.toLowerCase().includes(filters.search.toLowerCase())
            const matchType = filters.type === 'all' || tx.type === filters.type
            const matchCat = filters.category === 'all' || tx.category === filters.category
            return matchSearch && matchType && matchCat
        })
        .sort((a, b) => {
            if (filters.sortBy === 'date-desc') return new Date(b.date) - new Date(a.date)
            if (filters.sortBy === 'date-asc') return new Date(a.date) - new Date(b.date)
            if (filters.sortBy === 'amount-desc') return b.amount - a.amount
            if (filters.sortBy === 'amount-asc') return a.amount - b.amount
            return 0
        })

    return (
        <AppContext.Provider value={{
            transactions, filteredTransactions, role, setRole,
            darkMode, setDarkMode, filters, setFilters,
            addTransaction, editTransaction, deleteTransaction
        }}>
            {children}
        </AppContext.Provider>
    )
}

export const useApp = () => useContext(AppContext)
