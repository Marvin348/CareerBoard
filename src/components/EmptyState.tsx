type EmptyStateProps = {
  label: string;
};

const EmptyState = ({ label }: EmptyStateProps) => {
  return (
    <div className="py-6 text-sm text-muted-foreground text-center">
      Keine {label} vorhanden
    </div>
  );
};
export default EmptyState;
