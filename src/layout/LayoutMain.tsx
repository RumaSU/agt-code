// import { useState, useRnf } from 'react'
// import { useLocation } from 'react-router'
import '@/index.css'
import MainFooter from '@/layout/Footer';
import MainHeader from '@/layout/Header';
import { Outlet, ScrollRestoration } from 'react-router';

export default function MainLayout() {
  return (
    <>
      <MainHeader />
      <main className="flex-1 mt-8 py-4 px-4 sm:px:8 md:px-12">
        <Outlet />
      </main>
      <MainFooter />
      
      <ScrollRestoration />
    </>
  );
}