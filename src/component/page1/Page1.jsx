import Navbar from './Navbar'
import Center from './Center'
import Bottom from './Bottom'

const Page1 = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full flex flex-col justify-between items-center bg-neutral-300'>
      <Navbar />
      <Center />
      <Bottom plants={props.plants}/>
    </div>
  )
}

export default Page1