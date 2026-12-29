
function Sidebar({ currentPage, setCurrentPage }) {

  const menuItems = [
    'Dashboard',
    'Upload Statement',
    'Upload PDF',
    'Transactions',
    'Reports'
  ];

  return (
    <div className="sidebar">

      <h4 className="sidebar-brand">
        Bank Analyzer
      </h4>

      <hr />

      <nav>
        {menuItems.map((item) => (
          <button
            key={item}
            className={`sidebar-link ${
              currentPage === item ? 'active' : ''
            }`}
            onClick={() => setCurrentPage(item)}
          >
            {item}
          </button>
        ))}
      </nav>

    </div>
  );
}

export default Sidebar;
