function Checkerboard() {
  return (
    <div
      className="
        absolute
        bottom-0
        left-[-45%]
        right-[-45%]
        h-[44%]
        origin-bottom
        animate-floor
      "
      style={{
        backgroundColor: "#ff45c8",
        backgroundImage: `
          linear-gradient(
            45deg,
            #bcd7ff 25%,
            transparent 25%,
            transparent 75%,
            #bcd7ff 75%
          ),
          linear-gradient(
            45deg,
            #bcd7ff 25%,
            transparent 25%,
            transparent 75%,
            #bcd7ff 75%
          )
        `,
        backgroundSize: "90px 90px",
        backgroundPosition: "0 0, 45px 45px",
        transform: "perspective(340px) rotateX(62deg)",
      }}
    />
  );
}

export default Checkerboard;