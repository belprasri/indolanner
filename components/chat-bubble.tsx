interface ChatBubbleProps {
  message: string
  sender: 'user' | 'ai'
  isLoading?: boolean
}

export default function ChatBubble({ message, sender, isLoading }: ChatBubbleProps) {
  const isUser = sender === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-xs md:max-w-md lg:max-w-lg px-5 py-3 border-4 border-border rounded-2xl font-semibold ${
          isUser
            ? 'bg-primary text-primary-foreground shadow-md'
            : 'bg-card text-card-foreground shadow-sm'
        }`}
      >
        {isLoading ? (
          <div className="flex gap-2 py-1">
            <div className="w-2 h-2 bg-current rounded-full animate-bounce" />
            <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
            <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
          </div>
        ) : (
          message
        )}
      </div>
    </div>
  )
}
