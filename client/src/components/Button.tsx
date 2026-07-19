import { CgSpinner } from "react-icons/cg";

export default function Button({
  className = "",
  type = "button",
  text,
  isLoading,
  onClick,
}: {
  className?: string;
  text: string;
  type?: "button" | "submit" | "reset";
  isLoading?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type={type}
      disabled={isLoading}
      onClick={onClick}
      className={`w-full flex items-center justify-center border border-black bg-black text-white tracking-widest cursor-pointer hover:bg-white hover:text-black disabled:opacity-60 disabled:cursor-not-allowed transition ${className}`}
    >
      <span className={`${isLoading ? "opacity-0" : "opacity-100"} `}>
        {text}
      </span>
      {isLoading && <CgSpinner className="absolute animate-spin" />}
    </button>
  );
}
