const BackgroundPattern = () => {
  return (
    <div
      className="fixed inset-0 opacity-10 pointer-events-none"
      style={{
        backgroundImage: "radial-gradient(#2D1E12 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    />
  );
};

export default BackgroundPattern;
