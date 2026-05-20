import { Location } from "../action";

export default function PathDrawer({Path} : {Path: Location[]}) {
  const getCoordinates = (row: number, col: number) => {
    const x = col * 52 + 18;
    const y = row * 52 + 18;
    return `${x},${y}`;
  };

  return (
    <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-10">
      <polyline
        points={Path.map(p => getCoordinates(p[0], p[1])).join(' ')}
        fill="none"
        stroke="#777777" 
        strokeWidth="30"  
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-90"
      />
    </svg>
  )
}