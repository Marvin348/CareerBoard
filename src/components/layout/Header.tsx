import { ChartCandlestick } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
const Header = () => {
  return (
    <header className="max-w-[1300px] mx-auto px-8">
      <nav className="flex items-center justify-between">
        <Link to="/">
          <h2 className="font-bold text-2xl">CareerBoard</h2>
        </Link>
        <div className="flex items-center gap-6">
          <Button className="bg-custom hover:bg-custom/95">
            <Link
              to="/analytics"
              className="flex items-center gap-1"
            >
              Analytics
              <ChartCandlestick />
            </Link>
          </Button>
          <Button className="hidden">Anmelden</Button>
        </div>
      </nav>
    </header>
  );
};
export default Header;
