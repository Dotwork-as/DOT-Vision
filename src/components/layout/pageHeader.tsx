type Props = {
  title: string;
  description?: string;
  action?: React.ReactNode;
};

export default function PageHeader({ title, description, action }: Props) {
  return (
    <header className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-semibold">{title}</h1>

        {description && <p className="text-sm text-text/60">{description}</p>}
      </div>

      {action}
    </header>
  );
}
