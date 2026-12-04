const Center = () => {
  return (
    <div className='h-2/4 w-full p-10 flex gap-10'>
        <div className='h-full w-full ml-10 p-5'>
                <h2 className='font-medium text-3xl text-neutral-500'>from the green</h2>
                <h1 className='uppercase text-6xl font-bold text-green-900'>the world <br />of plants</h1>
                <h3 className='mt-3 text-xl text-green-700'>Bestselling plants</h3>
            </div>
            <div className='h-full w-full p-10 text-neutral-500 text-xl ml-6'>
                <p>Shade-loving plants are perfect for those<br /> who like to decorate their home with lots of greenery.<br /> Plus, varieties like snake plants, pothos, and<br /> peace lilies require minimal maintenance while effortlessly<br /> purifying your indoor air.</p>
            </div>
    </div>
  )
}

export default Center