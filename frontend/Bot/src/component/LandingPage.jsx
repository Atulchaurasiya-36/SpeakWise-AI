import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-20 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-xl flex items-center justify-center shadow-md">
                <span className="text-2xl">🤖</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">
                AI English Tutor
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate("/login")}
                className="hidden sm:block text-[#667eea] font-semibold hover:text-[#764ba2] transition duration-200"
              >
                Sign In
              </button>
              <button
                onClick={() => navigate("/register")}
                className="bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
              >
                Get Started Free
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="pt-20">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#667eea] via-[#764ba2] to-[#667eea]">
          {/* Background Patterns */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Your Intelligent AI<br />English Conversation Partner
              </h1>
              
              <p className="text-xl sm:text-2xl text-white/90 max-w-3xl mx-auto mb-10">
                Master English with personalized AI tutoring. Practice conversations, 
                get instant feedback, and improve fluency 24/7.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
                <button
                  onClick={() => navigate("/register")}
                  className="bg-white text-[#667eea] px-8 py-4 rounded-xl font-bold text-lg shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-200"
                >
                  Start Learning Free
                </button>
                <button
                  onClick={() => navigate("/login")}
                  className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition duration-200"
                >
                  Sign In
                </button>
              </div>
            </div>

            {/* Chat Preview Card */}
            <div className="mt-16 lg:mt-20 max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
                {/* Chat Header */}
                <div className="bg-gradient-to-r from-[#667eea] to-[#764ba2] p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-lg">🤖</span>
                      </div>
                      <div>
                        <h2 className="text-white text-xl font-semibold">AI English Tutor</h2>
                        <p className="text-white/80 text-sm">Online • Ready to help</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    </div>
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="p-4 sm:p-6 space-y-4">
                  {/* AI Message */}
                  <div className="flex space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">AI</span>
                      </div>
                    </div>
                    <div className="max-w-md bg-gray-50 p-4 rounded-2xl rounded-tl-none">
                      <p className="text-gray-800">Hello! I'm your AI English tutor. How can I help you practice today?</p>
                    </div>
                  </div>

                  {/* User Message */}
                  <div className="flex justify-end space-x-3">
                    <div className="max-w-md bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white p-4 rounded-2xl rounded-tr-none">
                      <p>Can you help me improve my business English for meetings?</p>
                    </div>
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-gray-600 text-sm">You</span>
                      </div>
                    </div>
                  </div>

                  {/* AI Response */}
                  <div className="flex space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">AI</span>
                      </div>
                    </div>
                    <div className="max-w-md bg-gray-50 p-4 rounded-2xl rounded-tl-none">
                      <p className="text-gray-800">Absolutely! Let's practice meeting phrases. Try this: "To kick off the meeting, I'd like to discuss..."</p>
                      <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                        <p className="text-blue-800 text-sm font-medium">AI Feedback:</p>
                        <p className="text-blue-700 text-sm">Great pronunciation! Remember to pause after key points.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Why Choose AI English Tutor?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need for effective English learning
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-[#667eea]/10 to-[#764ba2]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300">
                    <span className="text-3xl">{feature.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-16 sm:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                How It Works
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Start speaking English confidently in just 3 steps
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-100 text-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                      {step.number}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {step.title}
                    </h3>
                    <p className="text-gray-600">
                      {step.description}
                    </p>
                  </div>
                  {index < 2 && (
                    <div className="hidden md:block absolute top-1/2 right-0 w-8 h-0.5 bg-gradient-to-r from-[#667eea] to-[#764ba2] transform translate-x-1/2"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Loved by Learners Worldwide
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Join thousands of students improving their English with AI
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-100"
                >
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#667eea]/10 to-[#764ba2]/10 rounded-full flex items-center justify-center text-2xl">
                      {testimonial.emoji}
                    </div>
                    <div className="ml-4">
                      <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                      <p className="text-gray-600 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 italic">"{testimonial.quote}"</p>
                  <div className="flex mt-4">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-[#667eea] to-[#764ba2]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Speak English Confidently?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Join our community of learners and start your journey to English fluency today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate("/register")}
                className="bg-white text-[#667eea] px-8 py-4 rounded-xl font-bold text-lg shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-200"
              >
                Start Free Trial
              </button>
              <button
                onClick={() => navigate("/login")}
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition duration-200"
              >
                Sign In
              </button>
            </div>
            <p className="text-white/70 mt-8 text-sm">
              No credit card required • Cancel anytime • 14-day free trial
            </p>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-xl flex items-center justify-center">
                    <span className="text-2xl">🤖</span>
                  </div>
                  <h3 className="text-2xl font-bold">AI English Tutor</h3>
                </div>
                <p className="text-gray-400">
                  Your personal AI-powered English learning assistant, available 24/7.
                </p>
              </div>

              {footerLinks.map((column, index) => (
                <div key={index}>
                  <h4 className="font-bold text-lg mb-6">{column.title}</h4>
                  <ul className="space-y-3">
                    {column.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <a
                          href="#"
                          className="text-gray-400 hover:text-white transition duration-200"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} AI English Tutor. All rights reserved.
              </p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="text-gray-400 hover:text-white transition duration-200">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition duration-200">
                  Terms of Service
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition duration-200">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

// Data arrays for better organization
const features = [
  {
    icon: "⚡",
    title: "Instant Feedback",
    description: "Get real-time corrections and suggestions during conversations."
  },
  {
    icon: "🎯",
    title: "Personalized Lessons",
    description: "AI adapts to your level and learning goals for optimal progress."
  },
  {
    icon: "💬",
    title: "Natural Conversations",
    description: "Practice real-world dialogues with our advanced AI tutor."
  },
  {
    icon: "📊",
    title: "Progress Tracking",
    description: "Monitor your improvement with detailed analytics and reports."
  }
];

const steps = [
  {
    number: "1",
    title: "Sign Up Free",
    description: "Create your account in seconds. No credit card required."
  },
  {
    number: "2",
    title: "Set Your Goals",
    description: "Tell us your English level and what you want to achieve."
  },
  {
    number: "3",
    title: "Start Learning",
    description: "Begin your first AI-powered conversation lesson immediately."
  }
];

const testimonials = [
  {
    emoji: "🇯🇵",
    name: "Yuki Tanaka",
    role: "Business Professional, Tokyo",
    quote: "My business English improved dramatically in just 2 months. The AI conversations feel so real!"
  },
  {
    emoji: "🇧🇷",
    name: "Carlos Silva",
    role: "Student, São Paulo",
    quote: "As a student, I couldn't afford private tutors. This AI tutor is the perfect solution!"
  },
  {
    emoji: "🇩🇪",
    name: "Anna Schmidt",
    role: "Marketing Manager, Berlin",
    quote: "The instant feedback on pronunciation has been a game-changer for my confidence."
  }
];

const footerLinks = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Use Cases", "FAQ"]
  },
  {
    title: "Company",
    links: ["About Us", "Blog", "Careers", "Press"]
  },
  {
    title: "Support",
    links: ["Help Center", "Contact Us", "Status", "Documentation"]
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Security", "Cookies"]
  }
];

export default LandingPage;