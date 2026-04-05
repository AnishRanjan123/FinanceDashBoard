# Finance Dashboard assignment

A modern, responsive, and interactive personal finance dashboard built with React and Tailwind CSS. This project demonstrates frontend development skills including UI/UX design, state management, role-based access control simulation, and data visualization.

## 🚀 Features

- **Dynamic Overview**: Summary cards for Total Balance, Income, and Expenses.
- **Visual Analytics**: 
  - **Balance Trend**: Interactive AreaChart showing balance fluctuations over the last 30 days.
  - **Spending Categorization**: PieChart for categorical expense breakdown.
- **Transaction Management**:
  - Full-featured table with search, category filtering, and type filtering.
  - Role-Based Actions: **Admin** can add, edit, and delete transactions; **Viewer** has read-only access.
- **Smart Insights**: Automated calculation of savings rate, top spending categories, and unusual activity alerts.
- **Premium UI/UX**:
  - Responsive design (Mobile, Tablet, Desktop).
  - Modern "Glassmorphism" aesthetics.
  - Smooth micro-animations using Framer Motion.
  - Persistent state using browser `localStorage`.

## 🛠️ Tech Stack

- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Date Handling**: date-fns
- **Utilities**: clsx, tailwind-merge, lodash

## 📦 Setup & Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd finance-dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## 🔐 Role-Based Access Simulation

You can toggle between **Admin** and **Viewer** roles using the switcher located at the bottom of the sidebar. 

- **Admin**: Has permissions to add, edit, and delete transactions. The "Add Transaction" button and table row actions are visible.
- **Viewer**: Read-only view. Modification buttons are hidden, and state-level guards prevent unauthorized changes.

## 📁 Project Structure

```text
src/
├── components/     # UI Components (Sidebar, Charts, Table, etc.)
├── context/        # State Management (FinanceContext)
├── data/           # Mock Data and Categories
├── utils/          # Formatting and Helper functions
└── App.jsx         # Main Layout and Logic
```
