import { useState } from 'react'
import { AppProvider } from './context/AppContext'
import Navbar from './components/Layout/Navbar'
import SummaryCards from './components/Dashboard/SummaryCards'
import { BalanceTrendChart, SpendingBreakdownChart } from './components/Dashboard/Charts'
import TransactionList from './components/Transactions/TransactionList'
import Insights from './components/Insights/Insights'

function DashboardPage() {
  return (
    <div className="space-y-4">
      <SummaryCards />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <BalanceTrendChart />
        <SpendingBreakdownChart />
      </div>
    </div>
  )
}

function AppContent() {
  const [activeTab, setActiveTab] = useState('Dashboard')

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'Dashboard' && <DashboardPage />}
        {activeTab === 'Transactions' && <TransactionList />}
        {activeTab === 'Insights' && <Insights />}
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
