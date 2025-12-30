type TopSearchesProps = {
  searchHistory: string[];
};

const TopSearches = ({ searchHistory }: TopSearchesProps) => {
  return (
    <>
      <h3 className="font-semibold text-lg">Deine häufigsten Suchen</h3>
      {searchHistory.length === 0 && (
        <div className="text-xs text-muted-foreground font-medium">
          Keine Daten vorhanden
        </div>
      )}
      <div className="mt-2 flex items-center gap-4">
        {searchHistory.map((j) => (
          <div key={j} className="border py-1.5 px-2 rounded-full">
            <p className="font-medium">{j}</p>
          </div>
        ))}
      </div>
    </>
  );
};
export default TopSearches;
