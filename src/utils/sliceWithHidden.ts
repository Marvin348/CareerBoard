export type SliceResult<T> = {
  visible: T[];
  hiddenCount: number;
};

export const sliceWithHidden = <T>(arr: T[], limit: number) => {
  const visible = arr.slice(0, limit);

  return {
    visible,
    hiddenCount: arr.length - visible.length,
  };
};
