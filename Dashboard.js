import React, { useRef, useEffect } from 'react';
import ChartPanel from '../components/ChartPanel';
import CalendarPanel from '../components/CalendarPanel';
import TransactionToolbar from '../components/TransactionToolbar';
import TransactionTable from '../components/TransactionTable';

function Dashboard() {
  const transactionsRef = useRef(null);

  // Scroll to transactions when coming from /dashboard#transactions
  useEffect(() => {
    if (window.location.hash === '#transactions' && transactionsRef.current) {
      transactionsRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div>
      <div className="row-flex">
        <ChartPanel />
        <CalendarPanel />
      </div>
      <TransactionToolbar />
      <div ref={transactionsRef} id="transactions">
        <TransactionTable />
      </div>
    </div>
  );
}

export default Dashboard;
