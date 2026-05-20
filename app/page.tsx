"use client"

import { useState } from "react";
import zipSolver, { Location } from "./action";
import BarriesCell from "./components/BarriesCell";
import BoxCell from "./components/BoxCell";
import PathDrawer from "./components/PathDrawer";

export default function Home() {
  const [zipArray, setZipArray] = useState<(number | null)[][]>([]);
  const [arraySize, setArraySize] = useState<(number | null)[]>([null, null]);
  const [barrierBricks, setBarrierBricks] = useState<Location[][]>([]);
  
  const [isSized, setIsSized] = useState<boolean>(false);
  const [isSolving, setIsSolving] = useState<boolean>(false);
  const [noSolution, setNoSolution] = useState<boolean>(false);
  
  const [path, setPath] = useState<Location[]>([]);

  function zipSizeHandler() {
    const height = arraySize[0];
    const width = arraySize[1];
    
    if (height && width) {
      const initialGrid = Array.from({ length: height }, () =>
        Array.from({ length: width }, () => null)
      );
      
      setZipArray(initialGrid);
      setIsSized(true);
      setPath([]);
      setBarrierBricks([]);
    }
  }

  function zipArrayHandler(position: Location, value: any) {
    const nextGrid = zipArray.map(row => [...row]); 
    
    const numValue = Number(value);
    if (value !== "" && !isNaN(numValue)) {
      nextGrid[position[0]][position[1]] = numValue;
    } else {
      nextGrid[position[0]][position[1]] = null;
    }
    setZipArray(nextGrid);
  }

  function zipResultHandler() {
    setNoSolution(false); 
    setIsSolving(true);

    setTimeout(() => {
      const grid: (number | null)[][] = zipArray;
      const result = zipSolver(grid, barrierBricks);
      
      if (result){
        setPath(result);
      } else {
        setNoSolution(true);
      }
      
      setIsSolving(false);
    }, 50)
  }

  return (
    <div className="w-full h-full flex justify-center items-center px-50 py-10">
      <div className="bg-white w-full h-full rounded-md shadow-md flex justify-center items-center">
        { !isSized ? <GetSizeLayout arraySize={arraySize} setArraySize={setArraySize} zipSizeHandler={zipSizeHandler}/> 
         : 
          <div className="flex flex-col gap-2 relative">
            {path.length > 0 && <PathDrawer Path={path} />}

            <div className="flex flex-col gap-1">
              {zipArray.map((zArray, upper_idx) => (
                <div className="flex gap-1" key={upper_idx}>
                  {zArray.map((z, lower_idx) => (
                    <div className="flex flex-col gap-1 items-start" key={`${upper_idx} ${lower_idx}`}>
                      <div className="flex gap-1">
                        <BoxCell 
                          value={zipArray[upper_idx][lower_idx]}
                          onChange={(e) => { zipArrayHandler([upper_idx, lower_idx], e.target.value) }}
                        />
                        {(lower_idx + 1 !== arraySize[1]) && (
                          <BarriesCell
                            type="H"
                            position={[[upper_idx, lower_idx], [upper_idx, lower_idx + 1]]}
                            onChange={setBarrierBricks}
                            barrierBricks={barrierBricks}
                          />
                        )}
                      </div>
                      {(upper_idx + 1 !== arraySize[0]) && (
                        <BarriesCell
                          type="V"
                          position={[[upper_idx, lower_idx], [upper_idx + 1, lower_idx]]}
                          onChange={setBarrierBricks}
                          barrierBricks={barrierBricks}
                        />
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="flex flex-col-reverse w-full gap-2"> {
            (path.length !> 0 || noSolution) && <button
              className="bg-gray-700 px-3 py-2 rounded-lg text-white cursor-pointer"
              onClick={() => setIsSized(false)}
            >
              مره اخرى
            </button> }
            { (path.length === 0) && <button
                className={`px-6 py-2 rounded-lg font-bold transition-all text-white ${
                  isSolving 
                    ? "bg-gray-400 cursor-not-allowed animate-pulse" 
                    : "bg-gray-700 cursor-pointer"
                }`}
                onClick={zipResultHandler}
                disabled={isSolving}
              >
                {isSolving ? "جاري الحل وبحث المسارات..." : "رسم مسار الحل"}
              </button>}
          </div>
        </div>}
      </div>
      {noSolution && <div className="bg-red-100 text-red-700 absolute w-full text-center bottom-0 px-4 py-2 rounded-md font-medium border border-red-200">
        لا يوجد حل لهذه المصفوفة، أو أنها معقدة جداً (تجاوزت الحد الأقصى للمحاولات).
      </div>}
    </div>
  );
}

function GetSizeLayout({arraySize, setArraySize, zipSizeHandler} : {arraySize: (number | null)[], setArraySize: (val: (number | null)[]) => void, zipSizeHandler: () => void}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-gray-800">اختر مقاس المصفوفة</p>
      <div className="flex items-center gap-2 w-full justify-center">
        <BoxCell 
          value={arraySize[0]}
          onChange={(e) => {
            setArraySize(prev => {
              const val = e.target.value;
              if (val !== "" && !isNaN(Number(val))) {
                return [Number(val), prev[1]];
              }
              return [null, prev[1]]; 
            });
          }}
        />
        <p className="text-gray-800">×</p>
        <BoxCell 
          value={arraySize[1]}
          onChange={(e) => {
            setArraySize(prev => {
              const val = e.target.value;
              if (val !== "" && !isNaN(Number(val))) {
                return [prev[0], Number(val)];
              }
              return [prev[0], null]; 
            });
          }}
        />
      </div>
      <button 
        className="bg-gray-700 px-3 py-2 rounded-lg text-white cursor-pointer"
        onClick={zipSizeHandler}
      >
          موافق
      </button>
    </div>
  )
}