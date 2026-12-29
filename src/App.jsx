
import { useState } from 'react';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

import Dashboard from './pages/Dashboard';
import UploadStatement from './pages/UploadStatement';
import UploadPdf from './pages/UploadPdf';
import Transactions from './pages/Transactions';

import './App.css';

function App() {

  const [currentPage, setCurrentPage] = useState('Dashboard');

  function renderPage() {

    switch (currentPage) {
      case 'Dashboard':
        return <Dashboard />;

      case 'Upload Statement':
        return <UploadStatement />;

      case 'Upload PDF':
        return <UploadPdf />;

      case 'Transactions':
        return <Transactions />;

      case 'Reports':
        return <Reports />;

      default:
        return <Dashboard />;
    }
  }

  return (
    <div className="app-container">

      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <div className="main-container">

        <Navbar />

        <main className="content">
          {renderPage()}
        </main>

      </div>

    </div>
  );
}

export default App;
