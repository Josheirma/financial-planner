import { Link } from 'react-router-dom';
import styles from  './headers.module.css'; // You can style it with your own CSS


export default function Header(){

  return (
    <nav className={styles.nav}>
      <Link to="/">Home</Link>
      <Link to="/budget">Budget</Link>
      <Link to="/budget/investment">Investment</Link>
      <Link to="/budget/rate">Rate</Link>
      <Link to="/budget/transaction">Transaction</Link>
    </nav>
  );
};

