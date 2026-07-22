import { createContext, useState } from 'react';
import Layout from './components/Layout';   // Removed .jsx extension
import Home from './pages/home/component';

const UserContext = createContext();

function App() {
  const [user, setUser] = useState("Gaurab");   // Better to keep it as state

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Layout>
        <Home></Home>
        </Layout>
    </UserContext.Provider>
  );
}

export default App;