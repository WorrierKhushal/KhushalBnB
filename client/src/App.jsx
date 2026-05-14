import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ListingsIndex from './components/listings/ListingsIndex';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<ListingsIndex />} />
        <Route path="/listings" element={<ListingsIndex />} />
      </Routes>
    </Layout>
  );
}

export default App;
