
import React from 'react';
import './App.css';
import Home from './component/Home';
import Navbar from './component/Navbar';
import Detail from './component/Detail';
import Movies from './component/Movies';
import Series from './component/Series';
import {  Route, Routes } from 'react-router-dom';

export default function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/detail/:id" element={<Detail />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/series" element={<Series />} />
        
        </Routes>
      
    </div>
  )
}


