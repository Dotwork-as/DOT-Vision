type Props = {
  message: string;
  description?: string;
  action?: React.ReactNode;
};

export default function EmptyState({ message, description, action }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      <p className="text-sm text-text/60">{message}</p>

      {description && (
        <p className="mt-1 text-xs text-text/40">{description}</p>
      )}

      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
