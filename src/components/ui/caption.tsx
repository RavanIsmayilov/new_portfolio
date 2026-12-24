type CaptionProps = {
  title: string;
  detail: string;
};

export function Caption({ title, detail }: CaptionProps) {
  return (
    <p className="flex flex-wrap gap-x-1.5 pt-2.5">
      <span className="font-medium transition-colors group-hover:text-accent">
        {title}
      </span>
      <span aria-hidden className="text-muted/50">
        /
      </span>
      <span className="text-muted">{detail}</span>
    </p>
  );
}
