export default function WoodMartEmblem({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Wood Mart Emblem"
    >
      <circle cx="50" cy="50" r="48" fill="#800020" />
      <circle
        cx="50"
        cy="50"
        r="41"
        stroke="#F7E6C4"
        strokeWidth="2.5"
        fill="none"
      />
      {/* Top log */}
      <circle cx="50" cy="31" r="9.5" fill="#C69560" stroke="#5E3A1E" strokeWidth="1.5" />
      <circle cx="50" cy="31" r="5" stroke="#7A4E28" strokeWidth="1.2" fill="none" />
      <circle cx="50" cy="31" r="1.8" fill="#5E3A1E" />

      {/* Middle 2 logs */}
      <circle cx="40.5" cy="48" r="9.5" fill="#C69560" stroke="#5E3A1E" strokeWidth="1.5" />
      <circle cx="40.5" cy="48" r="5" stroke="#7A4E28" strokeWidth="1.2" fill="none" />
      <circle cx="40.5" cy="48" r="1.8" fill="#5E3A1E" />

      <circle cx="59.5" cy="48" r="9.5" fill="#C69560" stroke="#5E3A1E" strokeWidth="1.5" />
      <circle cx="59.5" cy="48" r="5" stroke="#7A4E28" strokeWidth="1.2" fill="none" />
      <circle cx="59.5" cy="48" r="1.8" fill="#5E3A1E" />

      {/* Bottom 3 logs */}
      <circle cx="31" cy="65" r="9.5" fill="#C69560" stroke="#5E3A1E" strokeWidth="1.5" />
      <circle cx="31" cy="65" r="5" stroke="#7A4E28" strokeWidth="1.2" fill="none" />
      <circle cx="31" cy="65" r="1.8" fill="#5E3A1E" />

      <circle cx="50" cy="65" r="9.5" fill="#C69560" stroke="#5E3A1E" strokeWidth="1.5" />
      <circle cx="50" cy="65" r="5" stroke="#7A4E28" strokeWidth="1.2" fill="none" />
      <circle cx="50" cy="65" r="1.8" fill="#5E3A1E" />

      <circle cx="69" cy="65" r="9.5" fill="#C69560" stroke="#5E3A1E" strokeWidth="1.5" />
      <circle cx="69" cy="65" r="5" stroke="#7A4E28" strokeWidth="1.2" fill="none" />
      <circle cx="69" cy="65" r="1.8" fill="#5E3A1E" />
    </svg>
  );
}
