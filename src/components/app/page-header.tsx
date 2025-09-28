import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type PageHeaderProps = {
  title: string;
  backLink?: string;
};

export function PageHeader({ title, backLink }: PageHeaderProps) {
  return (
    <div className="bg-primary text-primary-foreground h-14 flex items-center px-4 gap-4 shrink-0">
      {backLink && (
        <Link href={backLink} className="text-primary-foreground/80 hover:text-primary-foreground">
          <ArrowLeft size={20} />
        </Link>
      )}
      <h2 className="text-lg font-headline font-semibold">{title}</h2>
    </div>
  );
}
