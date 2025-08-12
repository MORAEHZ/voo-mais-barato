import React from 'react'
export default function WhatsAppFloatingButton({phone}){
  const link = `https://wa.me/${phone}`
  return (
    <a href={link} target="_blank" rel="noreferrer" aria-label="Fale no WhatsApp" className="fixed bottom-6 right-6 z-50">
      <button className="flex items-center justify-center w-14 h-14 rounded-full shadow-lg bg-green-500 text-white">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28"><path fill="currentColor" d="M20.52 3.48A11.94 11.94 0 0 0 12 0C5.373 0 0 5.373 0 12a11.95 11.95 0 0 0 1.65 6.01L0 24l6.12-1.59A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12 0-3.2-1.25-6.11-3.48-8.52zM12 21.5c-1.94 0-3.83-.52-5.46-1.5l-.39-.24-3.64.95.95-3.55-.25-.37A9.5 9.5 0 1 1 21.5 12 9.488 9.488 0 0 1 12 21.5z"/></svg>
      </button>
    </a>
  )
}
