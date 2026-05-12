export default function PageWrapper({ children, className = "" }) {
  return (
    <div className={`max-w-4xl mx-auto px-4 py-6 ${className}`.trim()}>
      {children}
    </div>
  );
}
