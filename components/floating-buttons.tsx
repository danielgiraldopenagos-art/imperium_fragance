"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface FloatingButtonsProps {
  whatsappNumber: string
  instagramHandle: string
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export function FloatingButtons({
  whatsappNumber,
  instagramHandle,
}: FloatingButtonsProps) {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      "¡Hola! Me gustaría obtener más información sobre sus productos."
    )
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank")
  }

  const handleInstagramClick = () => {
    window.open(`https://instagram.com/${instagramHandle}`, "_blank")
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <Button
        size="icon"
        onClick={handleInstagramClick}
        className="h-14 w-14 rounded-full bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#F77737] shadow-lg transition-transform hover:scale-110"
        aria-label="Ir a Instagram"
      >
        <InstagramIcon className="h-6 w-6 text-white" />
      </Button>
      <Button
        size="icon"
        onClick={handleWhatsAppClick}
        className="h-14 w-14 rounded-full bg-[#25D366] shadow-lg transition-transform hover:scale-110 hover:bg-[#20BD5A]"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="h-6 w-6 text-white" />
      </Button>
    </div>
  )
}
