
import { useEffect, useState } from 'react';
import api from '../services/api';

function Transactions() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');

    const [openCategory, setOpenCategory] = useState(null);

    const toggleCategory = (category) => {
        setOpenCategory((prev) => (prev === category ? null : category));
    };

    const handleFetch = async (e) => {
        e.preventDefault();
        try {
            const response = await api.get("/analyzer/byDate", {
                params: { fromDate, toDate },
            });
            setTransactions(response.data);



        } catch (error) {
            console.error("failed to fetch");
        }


    };

    const totalExpenses = transactions.reduce((total, transaction) => {
        if (transaction.transactionType == 'DEBIT') {
            return total + transaction.amount;
        }
        return total;
    }, 0);

    const expensesByCategory = transactions.filter(transaction => transaction.transactionType == 'DEBIT')
        .reduce((categories, transaction) => {
            const category = transaction.category;

            if (!categories[category]) {
                categories[category] = 0;
            }

            categories[category] += transaction.amount;
            return categories;

        }, {});

    const sortByAmount = Object.entries(expensesByCategory)
        .sort((a, b) => b[1] - a[1]);




    return (
        <div className="container-fluid">
            <h3 className="mb-4">Transactions</h3>
            <form onSubmit={handleFetch}>
                <div className="mb-3">
                    <label htmlFor="txDate" className="form-label">Enter From Date:</label>
                    <input
                        type="date"
                        id="txDate"
                        className="form-control"
                        value={fromDate}
                        onChange={(e) => setFromDate(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="txDate" className="form-label">Enter To Date:</label>
                    <input
                        type="date"
                        id="txDate"
                        className="form-control"
                        value={toDate}
                        onChange={(e) => setToDate(e.target.value)}
                    />
                </div>
                <button className="btn btn-primary mt-3"
                    type="submit">Search</button>
            </form>


            <div className="row g-3 mb-4">

                {/* Total Expenses */}
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted mb-2">Total Expenses</p>
                            <h3 className="text-danger fw-bold">
                                ₱{totalExpenses.toLocaleString('en-PH')}
                            </h3>
                        </div>
                    </div>
                </div>
            </div>


            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                    <h5 className="mb-3">Expenses by Category</h5>

                    {sortByAmount.map(([category, amount]) => {
                        const isOpen = openCategory === category;

                        // Filter debit transactions belonging to this specific category
                        const categoryTransactions = transactions.filter(
                            (t) => t.transactionType === 'DEBIT' && t.category === category
                        );

                        return (
                            <div key={category} className="border-bottom">
                                {/* Clickable Category Header */}
                                <div
                                    role="button"
                                    onClick={() => toggleCategory(category)}
                                    className="d-flex justify-content-between align-items-center py-2"
                                    style={{ cursor: 'pointer' }}
                                >
                                    <span>
                                        {category}{' '}
                                        <small className="text-muted ms-1">
                                            ({categoryTransactions.length})
                                        </small>
                                    </span>

                                    <div>
                                        <strong className="me-2">
                                            ₱{amount.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                                        </strong>
                                        <span className="text-muted small">
                                            {isOpen ? '▲' : '▼'}
                                        </span>
                                    </div>
                                </div>

                                {/* Dropdown Content (Transaction List) */}
                                {isOpen && (
                                    <div className="bg-light rounded p-2 mb-2">
                                        {categoryTransactions.map((tx, index) => (
                                            <div
                                                key={tx.id || index}
                                                className="d-flex justify-content-between small py-1 border-bottom border-white"
                                            >
                                                <div>
                                                    <div className="fw-medium">{tx.description}</div>
                                                    <div className="text-muted" style={{ fontSize: '0.8rem' }}>
                                                        {tx.transactionDate}
                                                    </div>
                                                </div>
                                                <span className="text-danger fw-semibold">
                                                    ₱{tx.amount.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

        </div>
    );
}

export default Transactions;
