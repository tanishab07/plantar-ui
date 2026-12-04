const BottomContent = (props) => {
  return (
    <div className='absolute inset-0 flex justify-center p-3'>
      <h2 className='text-green-800 text-2xl md:text-3xl font-bold mt-20 md:mt-50'>
        {props.name}
      </h2>
    </div>
  )
}

export default BottomContent