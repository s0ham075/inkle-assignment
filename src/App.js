import TaxTable from './components/TaxTable';

function App() {
  return (
    <div className="min-h-screen bg-bg-light">
      <div className="bg-white px-10 py-6 border-b border-border-light shadow-header">
        <h1 className="m-0 text-2xl font-semibold text-text-dark">Tax Management</h1>
      </div>
      <TaxTable />
    </div>
  );
}

export default App;
