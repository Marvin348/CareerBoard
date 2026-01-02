import EmptyState from "../EmptyState";

type TopSearchesProps = {
  searchHistory: string[];
};

const TopSearches = ({ searchHistory }: TopSearchesProps) => {
  return (
    <>
      <h3 className="font-bold text-lg">Deine häufigsten Suchen</h3>
      {searchHistory.length === 0 ? (
        <EmptyState label="Historie" />
      ) : (
        <div className="mt-2 flex flex-wrap items-center gap-4">
          {searchHistory.map((j) => (
            <div
              key={j}
              className="border py-1.5 px-2 rounded-full text-center"
            >
              <p className="font-medium">{j}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
};
export default TopSearches;
