import { ChartCandlestick } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppliedStore } from "@/store/applied/useAppliedStore";
import { useBookmarkStore } from "@/store/bookmark/useBookmarkStore";
import { useNotesStore } from "@/store/notes/useNotesStore";
import logo from "@/assets/CareerBoard.svg"
const Header = () => {
  const applied = useAppliedStore((s) => s.applied);
  const bookmark = useBookmarkStore((s) => s.bookmark);
  const jobNotes = useNotesStore((s) => s.jobNotes);

  const totalCount = applied.length + bookmark.length + jobNotes.length;

  return (
    <header>
      <nav className="flex items-center justify-between">
        <Link to="/">
          <img src={logo} alt="CareerBoard" className="w-40" />
        </Link>
        <div className="flex items-center gap-6">
          <Link
            to="/analytics"
            className="relative flex flex-col items-center p-2 rounded-xl text-sm font-medium hover:bg-gray-100"
          >
            <ChartCandlestick size="20" />
            Analytics
            {totalCount > 0 && (
              <span className="absolute top-2 left-2 flex items-center justify-center size-5 rounded-full bg-custom text-white text-xs font-semibold">
                {totalCount}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
};
export default Header;
