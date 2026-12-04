import BottomContent from './BottomContent'

const BottomImg = (props) => {
  return (
    <div className='h-full w-80 rounded-4xl overflow-hidden relative shrink-0'>
            <img className='object-fit h-full w-full' src={props.image}></img>
            <BottomContent name={props.name}/>
        </div>
  )
}

export default BottomImg