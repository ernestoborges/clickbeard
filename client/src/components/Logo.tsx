export default function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className || ""}`}>
      <span className="imperial-font text-5xl text-black">ClickBeard</span>
    </div>
  );
}
