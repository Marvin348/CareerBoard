import { Button } from "@/components/ui/button";
import { MapPin, Search, X } from "lucide-react";
import { useState } from "react";
import { useSearchStore } from "@/store/search/useSearchStore";

const SearchBar = () => {
  const [jobInput, setJobInput] = useState<string>("");
  const [locationInput, setLocationInput] = useState<string>("");

  const setSearchParams = useSearchStore((state) => state.setSearchParams);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ job: jobInput, location: locationInput });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute left-2 top-1/2 -translate-y-1/2  text-gray-600"
        />
        <input
          type="text"
          className="border border-gray-600 rounded-full w-full px-10 p-2 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-0
          outline-none focus:border-transparent"
          placeholder="Jobtitel, Firma oder Keywords"
          value={jobInput}
          onChange={(e) => setJobInput(e.target.value)}
        />
        {jobInput && (
          <button
            className="absolute right-2 top-1/2 -translate-y-1/2"
            type="button"
            onClick={() => setJobInput("")}
          >
            <X size={18} className="text-xs text-gray-600" />
          </button>
        )}
      </div>

      <div className="relative flex-1">
        <MapPin
          size={18}
          className="absolute left-2 top-1/2 -translate-y-1/2 bottom-0 text-gray-600"
        />
        <input
          type="text"
          className="border border-gray-600 rounded-full w-full px-10 p-2 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-0
          outline-none focus:border-transparent"
          placeholder="Standort"
          value={locationInput}
          onChange={(e) => setLocationInput(e.target.value)}
        />
        {locationInput && (
          <button
            className="absolute right-2 top-1/2 -translate-y-1/2"
            type="button"
            onClick={() => setLocationInput("")}
          >
            <X size={18} className="text-xs text-gray-600" />
          </button>
        )}
      </div>

      <Button type="submit" className="w-full rounded-full bg-custom hover:bg-custom/95">
        Jobs finden
      </Button>
    </form>
  );
};
export default SearchBar;
