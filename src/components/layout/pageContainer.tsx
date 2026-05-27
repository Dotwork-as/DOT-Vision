type Props = {
  children: React.ReactNode;
};

export default function PageContainer({
  children,
}: Props) {
  return (
    <main className="min-h-screen bg-background text-text">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        {children}
      </div>
    </main>
  );
}