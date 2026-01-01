import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="flex justify-center items-center">
      <Link to="/allPhones" className="bg-green-500 p-2">All Phones Route</Link>
    </div>
  );
};

export default Header;
