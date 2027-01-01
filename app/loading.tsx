export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-primary" />
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
        Chargement...
      </p>
    </div>
  );
}
