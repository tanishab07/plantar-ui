const Center = () => {
  return (
    <div className='w-full h-auto md:h-2/4 p-5 md:p-10 flex flex-col md:flex-row gap-6 md:gap-10'>

      {/* Left section */}
      <div className='w-full md:w-full h-auto md:h-full ml-0 md:ml-10 p-2 md:p-5'>
        <h2 className='font-medium text-xl md:text-3xl text-neutral-500'>
          from the green
        </h2>

        <h1 className='uppercase text-4xl md:text-6xl font-bold text-green-900'>
          the world <br /> of plants
        </h1>

        <h3 className='mt-3 text-lg md:text-xl text-green-700'>
          Bestselling plants
        </h3>
      </div>

      {/* Right section */}
      <div className='w-full md:w-full h-auto md:h-full p-2 md:p-10 text-neutral-500 text-base md:text-xl ml-0 md:ml-6'>
        <p>
          Shade-loving plants are perfect for those
          <br className='hidden md:block' /> who like to decorate their home with lots of greenery.
          <br className='hidden md:block' /> Plus, varieties like snake plants, pothos, and
          <br className='hidden md:block' /> peace lilies require minimal maintenance while effortlessly
          <br className='hidden md:block' /> purifying your indoor air.
        </p>
      </div>

    </div>
  )
}

export default Center
