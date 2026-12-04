
import { Leaf, ShoppingCart, Search, Menu } from 'lucide-react';

const Navbar = () => {
  return (
    <div className='h-20 w-full p-3 md:p-5 flex justify-between items-center text-neutral-500 uppercase text-sm md:text-xl'>

      <h4 className='flex items-center w-auto md:w-230 font-semibold text-2xl md:text-3xl text-black ml-0 md:ml-10'>
        <Leaf size={30} />
        Plantar
      </h4>

      <h5 className='hidden md:block'>home</h5>
      <h5 className='hidden md:block'>about</h5>
      <h5 className='hidden md:block'>store</h5>
      <h5 className='hidden md:block'>contact</h5>

      <h5 className='text-black'><ShoppingCart /></h5>
      <h5 className='text-black'><Search /></h5>
      <h5 className='text-black md:hidden'><Menu /></h5>

    </div>
  )
}

export default Navbar
