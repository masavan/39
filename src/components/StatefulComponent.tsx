import {useState} from 'react';
import {sculptureList} from "./data.tsx";



export default function Gallery() {

    const [state, setState] = useState<number>(0)
    const [show, setShow] = useState<boolean>(false)


    function handlet(){
        setState(state => {
            if(state === 0){
                return sculptureList.length-1
            }
          return state-1;
        })
    }

    function handMorSlide(){
        setState(state => (state + 1) % sculptureList.length)
    }
    function handleShow() {
        setShow(!show);
    }

    const sculp = sculptureList[state];



    return (
        <>

            <div className="gallery">
                <h3>{state+1 + '  з  ' + sculptureList.length}</h3>
                <button onClick={handlet}>
                    nazat
                </button>
                <button onClick={handMorSlide}>
                    Next
                </button>


                <h1>{sculp.name}</h1>
                <img src={sculp.url} alt="{sculp.name}"/>
                <p>{show && sculp.description}</p>
                <button onClick={handleShow}>
                    {show ? 'Hide' : 'Show'}
                </button>
            </div>

        </>
    )
};