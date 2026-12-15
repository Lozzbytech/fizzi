import clsx from "clsx";

type Props = {
  href: string;
  text: string;
  className?: string;
};

export default function Button({ href, text, className }: Props) {
  return (
    <a
      href={href}
      className={clsx(
        "rounded-xl bg-[#8C5A2B] px-5 py-4 text-center text-xl font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#6F4A2F] md:text-2xl",
        className,
      )}
    >
      {text}
    </a>
  );
}
