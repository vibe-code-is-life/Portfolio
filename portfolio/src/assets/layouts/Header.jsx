import { useState } from "react"

import { Menu, X, Coffee } from "lucide-react"

export default function Header() {
  const menuList = { 
    about: "About me",
    services: "Services",
    contacts: "Contact me",
  }

  return (
    <>
      <header className="py-4 px-20">
        <div className="flex flex-row text-white">
          <div className="font-bold text-2xl">
            <h1>Hello World!</h1>
          </div>

          <nav className="flex flex-row gap-8 ml-auto">
            {Object.entries(menuList).map(([key, label]) => (
              <button 
                key={key}
                className="hover:text-yellow-300 transition-colors duration-75 cursor-pointer"  
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>
    </>
  )
}