export default function Container({ className = "", children, ...rest }) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-6 ${className}`} {...rest}>
      {children}
    </div>
  );
}
