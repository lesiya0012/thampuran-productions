import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="bg-black text-white p-4 flex justify-between items-center">
    <h1 className="text-xl font-bold">Thampuran Productions</h1>
    <div className="space-x-4">
      <Link to="/" className="hover:text-yellow-400">Home</Link>
      <Link to="/works" className="hover:text-yellow-400">Works</Link>
      <Link to="/team" className="hover:text-yellow-400">Team</Link>
      <Link to="/testimonials" className="hover:text-yellow-400">Testimonials</Link>
      <Link to="/contact" className="hover:text-yellow-400">Contact</Link>
    </div>
  </nav>
);
export default Navbar;