/*
   ChatBot — Ember & Velvet Design
   Floating chatbot for customer support with branch routing
   ============================================================ */
import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { toast } from "sonner";

type Message = {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
};

const branches = [
  { name: "Westlands", phone: "+254712123456" },
  { name: "Kilimani", phone: "+254715414141" },
  { name: "Mombasa", phone: "+254701111444" },
];

const botResponses: { [key: string]: string } = {
  greeting: "Hello! 👋 Welcome to Fogo Gaucho. How can I help you today? You can ask about:\n• Reservations\n• Menu & Pricing\n• Opening Hours\n• Delivery & Takeaway\n• Special Offers",
  reservation: "To make a reservation, please:\n1. Visit our Reservations section\n2. Fill in your details\n3. Select your preferred branch\n\nOr contact us directly via WhatsApp!",
  menu: "Our menu includes:\n• 15+ Grilled Meats (Picanha, Fraldinha, Costela)\n• Fresh Seafood (Prawns, Lobster, Fish)\n• Salad Bar with fresh vegetables\n• Authentic Brazilian Desserts\n• Signature Cocktails\n\nView our full menu in the Menu section!",
  hours: "We're open Monday - Sunday from 12:00 PM to Late (10:30 PM)\n\nWe recommend booking 24-48 hours in advance, especially for weekends!",
  delivery: "We offer:\n• Dine-in at our locations\n• Takeaway\n• Contactless Delivery\n\nAvailable on: Glovo, Jumia Food, Bolt Food",
  offers: "Check out our Weekly Specials:\n• Picanha Paradise (29% OFF)\n• Seafood Extravaganza (31% OFF)\n• Wine & Dine Combo (31% OFF)\n• Sunset Happy Hour (50% OFF)\n\nVisit our Specials section for more details!",
  contact: "Which branch would you like to contact?\n1. Westlands\n2. Kilimani\n3. Mombasa\n\nOr reply with the branch name!",
  default: "I'm here to help! Could you rephrase your question? You can ask about reservations, menu, hours, delivery, or special offers.",
};

const getResponse = (userMessage: string): string => {
  const msg = userMessage.toLowerCase();
  
  if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey")) {
    return botResponses.greeting;
  } else if (msg.includes("reserv") || msg.includes("book")) {
    return botResponses.reservation;
  } else if (msg.includes("menu") || msg.includes("food") || msg.includes("price")) {
    return botResponses.menu;
  } else if (msg.includes("hour") || msg.includes("open") || msg.includes("time")) {
    return botResponses.hours;
  } else if (msg.includes("deliver") || msg.includes("takeaway") || msg.includes("order")) {
    return botResponses.delivery;
  } else if (msg.includes("offer") || msg.includes("special") || msg.includes("discount")) {
    return botResponses.offers;
  } else if (msg.includes("contact") || msg.includes("phone") || msg.includes("whatsapp")) {
    return botResponses.contact;
  } else if (msg.includes("westlands")) {
    return `Westlands Branch\n📍 Viking House, Ground Floor, Off Waiyaki Way\n📱 +254 712 123456\n⏰ Mon - Sun: 12:00 PM - 10:30 PM\n\nWould you like to chat with them on WhatsApp?`;
  } else if (msg.includes("kilimani")) {
    return `Kilimani Branch\n📍 Galana Plaza, Ground Floor, Off Argwings Khodhek Road\n📱 +254 715 414141\n⏰ Mon - Sun: 12:00 PM - 10:30 PM\n\nWould you like to chat with them on WhatsApp?`;
  } else if (msg.includes("mombasa")) {
    return `Mombasa Road Branch\n📍 Mombasa Road, Nairobi\n📱 +254 701 111444\n⏰ Mon - Sun: 12:00 PM - 10:30 PM\n\nWould you like to chat with them on WhatsApp?`;
  }
  
  return botResponses.default;
};

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: botResponses.greeting,
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    // Simulate bot thinking time
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getResponse(inputValue),
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsLoading(false);
    }, 500);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg"
        style={{ background: "oklch(0.72 0.12 75)" }}
        title="Chat with us"
      >
        {isOpen ? (
          <X size={24} className="text-white" />
        ) : (
          <MessageCircle size={24} className="text-white" />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-2rem)] rounded-lg shadow-2xl flex flex-col z-40 overflow-hidden"
          style={{ background: "oklch(0.12 0.018 45)", border: "1px solid oklch(0.72 0.12 75 / 0.3)", height: "600px" }}
        >
          {/* Header */}
          <div
            className="p-4 flex items-center justify-between"
            style={{ background: "oklch(0.72 0.12 75)" }}
          >
            <div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "1.1rem", color: "white", margin: 0 }}>
                Fogo Gaucho Support
              </h3>
              <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.8)", margin: "0.25rem 0 0 0" }}>
                We typically reply instantly
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:opacity-80 transition"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg whitespace-pre-wrap break-words text-sm`}
                  style={{
                    background: msg.sender === "user" ? "oklch(0.72 0.12 75)" : "oklch(0.18 0.02 45)",
                    color: msg.sender === "user" ? "white" : "oklch(0.85 0.02 80)",
                    fontFamily: "'Source Serif 4', Georgia, serif",
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div
                  className="px-4 py-2 rounded-lg"
                  style={{ background: "oklch(0.18 0.02 45)" }}
                >
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-[oklch(0.72_0.12_75)] animate-bounce" />
                    <div className="w-2 h-2 rounded-full bg-[oklch(0.72_0.12_75)] animate-bounce" style={{ animationDelay: "0.1s" }} />
                    <div className="w-2 h-2 rounded-full bg-[oklch(0.72_0.12_75)] animate-bounce" style={{ animationDelay: "0.2s" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-[oklch(0.72_0.12_75/0.2)]">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 rounded text-sm"
                style={{
                  background: "oklch(0.18 0.02 45)",
                  border: "1px solid oklch(0.72 0.12 75 / 0.2)",
                  color: "oklch(0.85 0.02 80)",
                }}
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="p-2 rounded transition hover:opacity-80 disabled:opacity-50"
                style={{ background: "oklch(0.72 0.12 75)" }}
              >
                <Send size={18} className="text-white" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
