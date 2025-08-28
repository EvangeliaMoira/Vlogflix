function Footer() {
  return (
    <div>
      <footer className="absolute bottom-0 left-0 w-full py-5 px-16 bg-black text-gray-900 flex flex-col md:flex-row justify-between items-center shadow mt-10">
        
        <nav className="mt-3 md:mt-0">
          <ul className="flex space-x-6 text-gray-400">
            <li>
              <a href="/about" className="hover:text-white transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-white transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </nav>
         <p className="text-gray-500">&copy; 2025 VlogFlix. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Footer;