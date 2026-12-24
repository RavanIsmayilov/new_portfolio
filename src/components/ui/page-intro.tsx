type PageIntroProps = {
  title: string;
  description: string;
};

export function PageIntro({ title, description }: PageIntroProps) {
  return (
    <div className="max-w-3xl pt-20 pb-16 md:pt-32">
      <h1 className="text-balance font-serif text-display">{title}</h1>
      <p className="mt-6 max-w-2xl text-body text-muted">{description}</p>
    </div>
  );
}
