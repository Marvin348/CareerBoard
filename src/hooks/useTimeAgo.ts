type Data = {
  createdAt: string;
};

export const useTimeAgo = (data: Data[]) => {
  const now = new Date();

  const lastNote =
    data.length === 0
      ? null
      : data.reduce((latest, current) => {
          return new Date(current.createdAt) > new Date(latest.createdAt)
            ? current
            : latest;
        });

  if (!lastNote) return null;

  const lastDate = new Date(lastNote.createdAt);

  const diffInMs = now.getTime() - lastDate.getTime();

  const minutes = Math.floor(diffInMs / (1000 * 60));
  const hours = Math.floor(diffInMs / (1000 * 60 * 60));
  const days = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (days >= 1) {
    return `${days} Tag${days > 1 ? "e" : ""}`;
  } else if (hours >= 1) {
    return `${hours} Stunde${hours > 1 ? "n" : ""}`;
  } else {
    return `${minutes} Minute${minutes > 1 ? "n" : ""}`;
  }
};
