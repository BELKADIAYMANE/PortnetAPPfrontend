import React from 'react';
import TransactionToolbar from '../components/TransactionToolbar';
import TransactionTable from '../components/TransactionTable';

export default function Transactions() {
  return (
    <div>
      <h2 className="mb-4">📋 Transactions</h2>
      <TransactionToolbar />
      <TransactionTable />
    </div>
  );
}
