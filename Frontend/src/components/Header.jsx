import React from "react";

const Header = ({onMenuClick}) => {
    return (
     <header className="flex bg-[var(--fanation-purple)] text-white p-4 shadow-md z-10 text-center">
        <button onClick={onMenuClick} className="md:hidden mr-4">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
        <svg width="30" height="25" viewBox="0 -4 63 56" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M36.5789 34.5071H62.805V27.6064H33.4727L36.5789 34.5071Z" fill="white"/>
            <path d="M30.366 20.7053H62.8046V13.8047H27.2598L30.366 20.7053Z" fill="white"/>
            <path d="M62.8062 0H21.0527L24.1552 6.90063H62.8062V0Z" fill="white"/>
            <path d="M21.7398 55.2123H28.6442L22.4317 41.411H39.6852L36.579 34.5067H19.3255L16.2193 27.606H33.4727L30.3665 20.7054H13.1131L10.0068 13.8048H27.2603L24.1541 6.90039H0L21.7398 55.2123Z" fill="white"/>
        </svg>
        <h1 className="px-2 text-xl font-bold">Fanation</h1>
     </header>
    );
}

export default Header;