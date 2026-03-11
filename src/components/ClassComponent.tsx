const P = ({text}: {text: string})=>{
    return (
        <>
            <p>{text}</p>
        </>
    )
}

const Div = ({textto}:{textto:string}) =>{
    return (
        <>
            <div >
                <P text={textto}/>
            </div>

        </>
    )
}

export {P , Div};