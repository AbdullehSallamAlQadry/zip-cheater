import { Location } from "../action";

export default function BarriesCell({ type, position, onChange, barrierBricks }: { type: 'H' | 'V', position: Location[], onChange: (val: Location[][]) => void, barrierBricks: Location[][] }) {
  const isActive = barrierBricks.some(b => 
    (b[0][0] === position[0][0] && b[0][1] === position[0][1] && b[1][0] === position[1][0] && b[1][1] === position[1][1]) ||
    (b[0][0] === position[1][0] && b[0][1] === position[1][1] && b[1][0] === position[0][0] && b[1][1] === position[0][1])
  );

  function BarriesCellHandler() {
    if (isActive) {
      const updatedBarriers = barrierBricks.filter(b => !(
        (b[0][0] === position[0][0] && b[0][1] === position[0][1] && b[1][0] === position[1][0] && b[1][1] === position[1][1]) ||
        (b[0][0] === position[1][0] && b[0][1] === position[1][1] && b[1][0] === position[0][0] && b[1][1] === position[0][1])
      ));
      onChange(updatedBarriers);
    } else {
      onChange([...barrierBricks, position]);
    }
  }
  
  return (
    <button 
      onClick={BarriesCellHandler}
      className={`${type === "H" ? "w-2 h-9" : "w-9 h-2"} ${isActive ? "bg-gray-950" : "bg-gray-400"} rounded-md cursor-pointer`}  
    />
  );
}