/*
   EnhancedChatBot — Ember & Velvet Design
   Circular floating chatbot with hover animation revealing chat interface
   ============================================================ */
import { useState, useRef, useEffect } from "react";
import { MessageCircle, Send, X, ChevronLeft } from "lucide-react";

type Message = {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
};

const branches = [
  { name: "Westlands", phone: "+254712123456" },
  { name: "Kilimani", phone: "+254715414141" },
  { name: "Mombasa", phone: "+254701111444" },
];

const getBotResponse = (userMessage: string): string => {
  const msg = userMessage.toLowerCase();

  if (msg.includes("reserve") || msg.includes("booking") || msg.includes("table")) {
    return "I'd be happy to help you reserve a table! Which branch would you like to book at?\n\n1. Westlands\n2. Kilimani\n3. Mombasa\n\nOr you can click the WhatsApp button above to chat directly with our team.";
  }

  if (msg.includes("menu") || msg.includes("food") || msg.includes("price")) {
    return "Our menu features premium grilled meats, seafood, salad bar, desserts, and signature cocktails. The Rodízio experience is KES 3,500 per person. Would you like to know more about specific items?";
  }

  if (msg.includes("hour") || msg.includes("open") || msg.includes("time")) {
    return "We're open Monday - Sunday from 12:00 PM to Late. All three branches have the same operating hours. Is there anything else you'd like to know?";
  }

  if (msg.includes("delivery") || msg.includes("order") || msg.includes("takeaway")) {
    return "Yes! We offer dine-in, takeaway, and contactless delivery. You can order online through our website or call us directly. Which branch would you like to order from?";
  }

  if (msg.includes("special") || msg.includes("offer") || msg.includes("discount")) {
    return "We have amazing weekly specials! Check out our Picanha Paradise (29% OFF), Seafood Extravaganza (31% OFF), Wine & Dine Combo (31% OFF), and Sunset Happy Hour (50% OFF daily 5-7 PM).";
  }

  if (msg.includes("location") || msg.includes("address") || msg.includes("where")) {
    return "We have three locations:\n\n🌍 Westlands: Viking House, Ground Floor, Off Waiyaki Way\n🌍 Kilimani: Galana Plaza, Ground Floor, Off Argwings Khodhek Road\n🌍 Mombasa: Mombasa Road, Nairobi\n\nWhich location interests you?";
  }

  if (msg.includes("contact") || msg.includes("phone") || msg.includes("call")) {
    return "You can reach us at:\n📞 Westlands: +254 712 123456\n📞 Kilimani: +254 715 414141\n📞 Mombasa: +254 701 111444\n\nOr use WhatsApp for instant messaging!";
  }

  if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey")) {
    return "Hello! 👋 Welcome to Fogo Gaucho Brazilian Steakhouse. How can I help you today? I can assist with reservations, menu info, hours, delivery, or any other questions!";
  }

  return "Thanks for your message! I'm here to help with reservations, menu questions, hours, delivery, specials, locations, and contact info. What can I assist you with?";
};

export default function EnhancedChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content: "Hello! 👋 Welcome to Fogo Gaucho. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: getBotResponse(input),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Chat Window */}
      {isOpen && (
        <div
          className="absolute bottom-20 right-0 w-80 h-96 rounded-lg shadow-2xl flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-300"
          style={{ background: "oklch(0.13 0.018 45)", border: "1px solid oklch(0.72 0.12 75 / 0.3)" }}
        >
          {/* Header */}
          <div
            className="p-4 flex items-center justify-between rounded-t-lg"
            style={{ background: "oklch(0.72 0.12 75)", color: "oklch(0.10 0.015 45)" }}
          >
            <div>
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  margin: 0,
                }}
              >
                Fogo Gaucho Chat
              </h3>
              <p
                style={{
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: "0.75rem",
                  margin: 0,
                  opacity: 0.9,
                }}
              >
                We typically reply instantly
              </p>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-black/20 rounded transition">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className="max-w-xs px-4 py-2 rounded-lg"
                  style={{
                    background:
                      msg.type === "user"
                        ? "oklch(0.72 0.12 75)"
                        : "oklch(0.18 0.02 45)",
                    color:
                      msg.type === "user"
                        ? "oklch(0.10 0.015 45)"
                        : "oklch(0.93 0.02 80)",
                    fontFamily: "'Source Serif 4', Georgia, serif",
                    fontSize: "0.9rem",
                    lineHeight: 1.4,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div
                  className="px-4 py-2 rounded-lg"
                  style={{ background: "oklch(0.18 0.02 45)", color: "oklch(0.93 0.02 80)" }}
                >
                  <span className="animate-pulse">Typing...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div
            className="p-3 border-t flex gap-2"
            style={{ borderColor: "oklch(0.72 0.12 75 / 0.2)" }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Type your message..."
              className="flex-1 px-3 py-2 rounded text-sm"
              style={{
                background: "oklch(0.10 0.015 45)",
                border: "1px solid oklch(0.72 0.12 75 / 0.2)",
                color: "oklch(0.85 0.02 80)",
              }}
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !input.trim()}
              className="p-2 rounded transition disabled:opacity-50"
              style={{
                background: "oklch(0.72 0.12 75)",
                color: "oklch(0.10 0.015 45)",
              }}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Main Circular Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-2xl"
        style={{
          background: "oklch(0.72 0.12 75)",
          color: "oklch(0.10 0.015 45)",
        }}
        title="Chat with us"
      >
        {/* Circular Hover Reveal */}
        <div
          className={`absolute inset-0 rounded-full transition-all duration-300 flex items-center justify-center ${
            isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
          style={{
            background: "oklch(0.72 0.12 75)",
          }}
        >
          <ChevronLeft size={24} />
        </div>

        {/* Icon */}
        <MessageCircle
          size={24}
          className={`transition-all duration-300 ${isOpen ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
        />

        {/* Hover Text Reveal (Left Side) */}
        <div
          className={`absolute right-full mr-3 whitespace-nowrap transition-all duration-300 ${
            isOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2 pointer-events-none"
          }`}
          style={{
            color: "oklch(0.93 0.02 80)",
            fontFamily: "'Raleway', sans-serif",
            fontWeight: 600,
            fontSize: "0.85rem",
          }}
        >
          Chat with me
        </div>
      </button>
    </div>
  );
}
