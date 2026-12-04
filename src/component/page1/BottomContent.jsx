const BottomContent = (props) => {
    console.log(props.name);
    console.log(props.id);
    
  return (
    <div className='absolute left-0 top-0 h-full w-full flex justify-center p-3'>
        <h2 className='text-green-800 text-3xl font-bold mt-50'>{props.name}</h2>
    </div>
  )
}

export default BottomContent