export default function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-white ${className}`}
      style={{
        backgroundImage: `
          repeating-linear-gradient(45deg, #e5e5e5 0, #e5e5e5 1px, transparent 1px, transparent 30px),
          repeating-linear-gradient(-45deg, #e5e5e5 0, #e5e5e5 1px, transparent 1px, transparent 30px)
        `,
      }}
    >
      <div className="bg-gradient-to-b from-white/0 to-white p-4">
        {children}
      </div>
    </div>
  );
}
