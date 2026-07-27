'use client'

import React from 'react'
import Header from './Header'
import Footer from './Footer'
import ProductCart from './ProductCart'
import { Provider } from 'react-redux'
import { store } from '@/ReduxToolKit/ReduxStore'
import { ToastContainer } from 'react-toastify'

export default function MainLayout({ children }) {
  return (
    <>
      <ToastContainer/>
      <Provider store={ store }>
        <Header />

        {children}

        <Footer />

      </Provider>

    </>
  )
}
