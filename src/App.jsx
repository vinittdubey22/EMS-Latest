  import Login from './components/Auth/Login'; // Make sure this path is correct for your project

  function App() {
    // We replace the fragment <> with a <main> tag that has the styling classes
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-100/50 flex items-center justify-center p-4 relative font-sans">
        <Login />
      </main>
    );
  }

  export default App;