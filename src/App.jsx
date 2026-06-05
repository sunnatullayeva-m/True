import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import Layout from "./components/Layout/Layout";
import { HiH1 } from 'react-icons/hi2';

// Lazy komponentlar
const Advantages = lazy(() => import("./components/Advantages/Advantages"));
const Club = lazy(() => import("./components/Club/Club"));
const Contact = lazy(() => import("./components/Contact/Contact"));
const Products = lazy(() => import('./components/Products/Products'));
const About = lazy(() => import("./components/About/About"));

function App() {
  return (
    <Suspense fallback={
  <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
    <Skeleton height={50} style={{ marginBottom: '30px' }} />

    <div style={{ display: 'flex', gap: '15px', marginBottom: '0px' }}>
      <Skeleton height={400} width={`25%`} />
      <Skeleton height={400} width={`25%`} />
      <Skeleton height={400} width={`25%`} />
      <Skeleton height={400} width={`25%`} />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px', marginTop:'-200px' }}>
      <Skeleton height={500} />
      <Skeleton height={500} />
      <Skeleton height={500} />
    </div>
  </div>
}>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<About />} />
          <Route path='products' element={<Products />} />
          <Route path='advantages' element={<Advantages />} />
          <Route path='club' element={<Club />} />
          <Route path='contact' element={<Contact />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;