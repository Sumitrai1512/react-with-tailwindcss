export default function Navbar() {
  return (
    <nav className="flex flex-col md:flex-row bg-gray-800 text-white p-4 gap-2 md:gap-6">
      <a href="#" className="hover:text-gray-300">Home</a>
      <a href="#" className="hover:text-gray-300">About</a>
      <a href="#" className="hover:text-gray-300">Contact</a>
    </nav>
  );
}
