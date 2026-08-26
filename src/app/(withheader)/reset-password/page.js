import React, { Suspense } from 'react'
import Resetpassword from './Resetpassword'

export default function page() {
  return (
    <Suspense fallback={<div className="min-h-screen flex justify-center items-center">Loading...</div>}>
      <Resetpassword/>
    </Suspense>
  )
}
