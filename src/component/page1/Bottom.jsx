import BottomImg from "./BottomImg";

const Bottom = (props) => {
    
  return (
    <div id="bottom" className='h-full w-full p-5 flex flex-nowrap overflow-x-auto gap-10'>

       {props.plants.map(function(elem,idx){
            return <BottomImg key={idx} id={idx} image={elem.image} name={elem.name} />
       })}
    </div>
  )
}

export default Bottom
