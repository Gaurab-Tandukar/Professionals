// import { useState } from 'react';
import Layout from './components/layout.jsx';
import Home from './pages/home/component/index.jsx';

function App() {
  // const [user, setUser] = useState("Gaurab");
  const user = "Gaurab";

  return (
    <Layout user = {user}>
      <Home />
    </Layout>
  );
}

export default App;