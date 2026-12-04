import BottomContent from './BottomContent'

const BottomImg = (props) => {
  return (
    <div className='h-full w-64 sm:w-72 md:w-80 rounded-4xl overflow-hidden relative shrink-0'>
      <img
        className='object-cover h-full w-full'
        src={props.image}
        alt={props.name}
      />
      <BottomContent id={props.id} name={props.name} />
    </div>
  )
}

export default BottomImg


