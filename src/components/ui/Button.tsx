export default function Button({
  children,
  className = "",
  ...props
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      className={"px-4 py-2 rounded-md font-medium shadow-sm " + className}
      {...props}
    >
      {children}
    </button>
  );
}
