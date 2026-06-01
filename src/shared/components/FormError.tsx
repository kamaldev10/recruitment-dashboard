interface Props {
  message: string;
}

export function FormError({ message }: Props) {
  return (
    <div className="rounded-lg bg-destructive/10 border border-destructive/20 px-3 py-2.5 text-sm text-destructive">
      {message}
    </div>
  );
}
