

import React from 'react'
import { Outlet } from 'react-router-dom'

const AuthLayout = () => {
  return (
    <div className="bg-[url('/src/assets/bg-auth.png')] bg-cover bg-center bg-no-repeat min-h-screen flex items-center justify-center lg:justify-end text-white">
        <Outlet></Outlet>
    </div>
  )
}

export default AuthLayout