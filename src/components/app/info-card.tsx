import { cn } from "@/lib/utils";

type InfoCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

export function InfoCard({
  icon,
  title,
  description,
  className,
  titleClassName,
  descriptionClassName,
}: InfoCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border p-3 text-center transition-transform hover:scale-105",
        className
      )}
    >
      <div className="mx-auto flex h-10 w-10 items-center justify-center">
        {icon}
      </div>
      <h3
        className={cn(
          "mt-2 text-sm font-bold",
          titleClassName
        )}
      >
        {title}
      </h3>
      <p className={cn("text-xs leading-tight", descriptionClassName)}>
        {description}
      </p>
    </div>
  );
}
