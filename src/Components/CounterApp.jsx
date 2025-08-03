import { useState } from "react";


function CounterApp(){
    const [count,setCount] = useState(0);
    function increaseCounter(){
        setCount(count + 1)
    }

    function decreaseCount(){
        setCount(count - 1)
    }
    return(
        <div className="bg-white w-full min-h-screen flex items-center justify-center">
            <div className="w-[200px] h-[300px] bg-amber-400 rounded flex items-center justify-center flex-col">
                <div className="w-[150px] h-[170px] text-4xl bg-white relative flex items-center justify-center fontfamily">
                {count}
                </div>
                <div className="mt-10 flex justify-around w-full">
                    <button className="text-2xl bg-amber-50 w-10 cursor-pointer hover:bg-green-600 hover:text-white" onClick={increaseCounter}>+</button>
                    <button className="text-3xl bg-amber-50 w-10 cursor-pointer hover:bg-orange-600 hover:text-white" onClick={decreaseCount}>-</button>
                </div>
            </div>
        </div>
    )
}

export default CounterApp;