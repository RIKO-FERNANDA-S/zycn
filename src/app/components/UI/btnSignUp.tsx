"use client"
import Link from 'next/link'
import React from 'react'

function btnSignUp() {
  return (
    <div className="flex py-2 px-5 items-center border rounded-xl text-white bg-btnNavbar ">
      <Link href="/404">
    <button className="mr-2">Sign Up</button>
      </Link>
  </div>
  )
}

export default btnSignUp