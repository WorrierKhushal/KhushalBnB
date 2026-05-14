import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ListingsIndex from './components/listings/ListingsIndex';
import ListingShow from './components/listings/ListingShow';
import Login from './components/users/Login';
import Signup from './components/users/Signup';

function App() {
  return (
    <AuthProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<ListingsIndex />} />
          <Route path="/listings" element={<ListingsIndex />} />
          <Route path="/listings/:id" element={<ListingShow />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </Layout>
    </AuthProvider>
  );
}

export default App;
