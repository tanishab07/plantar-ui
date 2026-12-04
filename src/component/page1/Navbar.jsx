import { Leaf } from 'lucide-react';
import { ShoppingCart } from 'lucide-react';
import { Search } from 'lucide-react';

const Navbar = () => {
  return (
    <div className='h-20 w-full p-5 flex justify-between text-neutral-500 uppercase text-xl'>
        <h4 className='flex w-230 font-semibold text-3xl text-black ml-10'><Leaf size={35}/>Plantar</h4>
        <h5>home</h5>
        <h5>about</h5>
        <h5>store</h5>
        <h5>contact</h5>
        <h5 className='text-black'><ShoppingCart /></h5>
        <h5 className='text-black'><Search /></h5>
    </div>
  )
}

export default Navbar