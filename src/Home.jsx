import { useState } from 'react';
import './App.css';
import TrendingNow from './components/TrendingNow';
import Footer from './components/Footer';

function App() {
  const [count, setCount] = useState(0);

  const[email, setEmail] = useState('');

  const handleGetStarted = () => {
  if (!email) return alert('Please enter your email!');
  console.log('Email submitted:', email);
  // Add API call here
};

  return (
<div className="text-center text-white my-6 px-4">
  <h1 className="text-3xl md:text-4xl font-bold">
    Upload, share, and discover amazing vlogs
  </h1>

  <p className="text-lg md:text-xl mt-3 text-gray-300">
    Start for free. Grow your audience anytime.
  </p>

  <p className="text-base md:text-lg mt-2 text-gray-400">
    Ready to share your story? Enter your email to create or restart your account.
  </p>

  <div className="flex flex-col md:flex-row justify-center mt-6 gap-3">
    <input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="px-4 py-2 rounded-lg w-full md:w-1/3 bg-white text-black focus:outline-none focus:ring-2 focus:ring-pink-500"
/>
    <button 
     onClick={handleGetStarted}
    className="cursor-pointer px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 text-white font-bold hover:scale-105 transition-transform duration-200">
      Get Started
    </button>
  </div>
  <TrendingNow/>
  <Footer />
</div>

  );
}

export default App;
