//use 'npm run dev' to run
import { Routes, Route, BrowserRouter } from "react-router-dom";
import  BudgetPage  from "./pages/Budget/BudgetPage.js";
import  InvestmentPage  from "./pages/Investment/InvestmentPage.js";
import  RatePage  from "./pages/Rate/RatePage.js";
import  TransactionPage  from "./pages/Transaction/TransactionPage.js";
import  Header  from "./pages/Layout/Header.js";
import  HomePage  from "./pages/Home/Home.js";

export default function App() {
  
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/budget" element={<BudgetPage />} />
        <Route path="/budget/investment" element={<InvestmentPage />} />
        <Route path="/budget/rate" element={<RatePage />} />
        <Route path="/budget/transaction" element={<TransactionPage />} />
      </Routes>
    </BrowserRouter>
  );
}


