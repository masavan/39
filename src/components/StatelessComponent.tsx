import {useState} from "react";
import  {P, Div} from "./ClassComponent.tsx"


const Parant = () => {
    const [textto, setTextto] = useState("як ти маж");
    const [messag, setMessag ] = useState("Привіт ")

    function handleTexttoChange() {
        setTextto("fhd ty e5ns 5e6w4a")
        setMessag("fjnjn  stgsrsrhrtrudtyu t ")
    }
    return (
        <>
            <button onClick={handleTexttoChange}>
                Змінити тексти!
            </button>
            <Div textto={textto}/>
            <P text={messag}/>
            <Div textto={'h hnniin iniuj'}/>


        </>

    )
}




export default Parant