import React, { useState, useRef, useEffect } from 'react'

const quickReplies = [
    { text: 'How to book an appointment?', answer: 'Go to the "All Doctors" page, choose your specialist, pick a date and time slot, and confirm your booking. You can pay online or choose cash.' },
    { text: 'How to order medicines?', answer: 'Visit the "Medicines" page, browse or search for your medicine, add it to cart, proceed to checkout with your delivery address, and place your order!' },
    { text: 'Where are my prescriptions?', answer: 'Your prescriptions are available in "My Appointments". For completed appointments, click "View Prescription" to see the medicines your doctor prescribed.' },
    { text: 'How to track my order?', answer: 'Go to "My Orders" from the profile dropdown. You\'ll see the status of each order with a progress bar showing: Ordered → Approved → Processing → Shipped → Delivered.' },
    { text: 'Payment methods?', answer: 'We accept online payments via Stripe and Razorpay. You can also choose Cash on Delivery when booking appointments.' },
    { text: 'How to cancel appointment?', answer: 'Go to "My Appointments", find the appointment you want to cancel, and click the "Cancel appointment" button. Note: completed appointments cannot be cancelled.' },
]

const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [messages, setMessages] = useState([
        { type: 'bot', text: 'Hello! 👋 Welcome to DoctorCare Support. How can I help you today?' }
    ])
    const [inputText, setInputText] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const messagesEndRef = useRef(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const sendMessage = (text) => {
        if (!text.trim()) return

        // Add user message
        setMessages(prev => [...prev, { type: 'user', text }])
        setInputText('')
        setIsTyping(true)

        // Find matching quick reply or give default response
        const match = quickReplies.find(q => q.text.toLowerCase() === text.toLowerCase())

        setTimeout(() => {
            setIsTyping(false)
            if (match) {
                setMessages(prev => [...prev, { type: 'bot', text: match.answer }])
            } else {
                setMessages(prev => [...prev, {
                    type: 'bot',
                    text: `Thanks for your message! For specific queries, please contact us at support@doctorcare.com or call +91 98765 43210. You can also try the quick replies below! 😊`
                }])
            }
        }, 800 + Math.random() * 500)
    }

    const endChat = () => {
        setMessages([
            { type: 'bot', text: 'Chat ended. Thank you for contacting DoctorCare Support! 🙏 Have a great day!' }
        ])
        setTimeout(() => {
            setMessages([
                { type: 'bot', text: 'Hello! 👋 Welcome to DoctorCare Support. How can I help you today?' }
            ])
            setIsOpen(false)
        }, 2000)
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            sendMessage(inputText)
        }
    }

    return (
        <>
            {/* Chat FAB Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-primary text-white shadow-glow flex items-center justify-center z-50 hover:scale-110 transition-all duration-300 ${isOpen ? 'rotate-0' : 'animate-bounce-subtle'}`}
                style={{animationDuration: '3s'}}
            >
                {isOpen
                    ? <i className='fas fa-times text-lg'></i>
                    : <i className='fas fa-comment-dots text-lg'></i>
                }
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className='fixed bottom-24 right-6 w-[360px] max-w-[calc(100vw-48px)] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden border border-gray-100 animate-scale-in'
                    style={{maxHeight: 'calc(100vh - 140px)'}}>

                    {/* Header */}
                    <div className='bg-gradient-primary px-5 py-4 flex items-center justify-between relative overflow-hidden'>
                        <div className='absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2'></div>
                        <div className='flex items-center gap-3 relative z-10'>
                            <div className='w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center'>
                                <i className='fas fa-headset text-white'></i>
                            </div>
                            <div>
                                <p className='text-white font-semibold text-sm'>DoctorCare Support</p>
                                <p className='text-white/60 text-xs flex items-center gap-1'>
                                    <span className='w-2 h-2 bg-emerald-400 rounded-full'></span> Online
                                </p>
                            </div>
                        </div>
                        <button onClick={endChat} className='text-white/70 hover:text-white text-xs bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm transition-colors relative z-10'>
                            End Chat
                        </button>
                    </div>

                    {/* Messages */}
                    <div className='h-72 overflow-y-auto p-4 bg-gray-50/50 flex flex-col gap-3'>
                        {messages.map((msg, i) => (
                            <div key={i} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                                    msg.type === 'user'
                                        ? 'bg-gradient-primary text-white rounded-br-md'
                                        : 'bg-white border border-gray-100 text-gray-700 rounded-bl-md shadow-sm'
                                }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className='flex justify-start'>
                                <div className='bg-white border border-gray-100 px-4 py-3 rounded-2xl rounded-bl-md shadow-sm'>
                                    <div className='flex gap-1'>
                                        <span className='w-2 h-2 bg-gray-300 rounded-full animate-bounce' style={{animationDelay: '0ms'}}></span>
                                        <span className='w-2 h-2 bg-gray-300 rounded-full animate-bounce' style={{animationDelay: '150ms'}}></span>
                                        <span className='w-2 h-2 bg-gray-300 rounded-full animate-bounce' style={{animationDelay: '300ms'}}></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Replies */}
                    <div className='px-4 py-2 border-t border-gray-100 bg-white'>
                        <div className='flex gap-2 overflow-x-auto pb-2'>
                            {quickReplies.slice(0, 3).map((q, i) => (
                                <button
                                    key={i}
                                    onClick={() => sendMessage(q.text)}
                                    className='whitespace-nowrap px-3 py-1.5 bg-primary/5 text-primary text-xs rounded-full hover:bg-primary/10 transition-colors font-medium flex-shrink-0'
                                >
                                    {q.text}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Input */}
                    <div className='px-4 py-3 border-t border-gray-100 bg-white'>
                        <div className='flex items-center gap-2'>
                            <input
                                type='text'
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder='Type your message...'
                                className='flex-1 bg-gray-50 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all border border-gray-100'
                            />
                            <button
                                onClick={() => sendMessage(inputText)}
                                disabled={!inputText.trim()}
                                className='w-10 h-10 bg-gradient-primary text-white rounded-xl flex items-center justify-center hover:shadow-glow transition-all disabled:opacity-40 disabled:hover:shadow-none flex-shrink-0'
                            >
                                <i className='fas fa-paper-plane text-sm'></i>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default ChatWidget
