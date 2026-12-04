import Page1 from './component/page1/Page1'

const App = () => {

  const plants = [
    {
        image: "https://plus.unsplash.com/premium_photo-1673969608352-ec2d84279614?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        name: "Snake Plant"
    },
    {
        image: "https://images.unsplash.com/photo-1587565276451-50341f70b552?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        name: "Money Plant"
    },
    {
        image: "https://images.unsplash.com/photo-1763982533948-ad2fadb4c8d2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        name: "Cactus"
    },
    {
        image: "https://images.unsplash.com/photo-1567978581684-802453e2e2af?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        name: "Sunflower"
    },
    {
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        name: "Aloe Vera"
    },
    {
        image: "https://images.unsplash.com/photo-1604391659919-0cb8c6bb0966?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        name: "Rose"
    },
    {
        image: "https://images.unsplash.com/photo-1643659075097-6380a0981580?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        name: "Bamboo"
    },
    {
        image: "https://images.unsplash.com/photo-1580595999172-787970a962d8?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        name: "Peace Lily"
    },
    {
        image: "https://images.unsplash.com/photo-1593768409671-0d68c6255a48?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        name: "Rubber Plant"
    },
    {
        image: "https://plus.unsplash.com/premium_photo-1674237276510-6741fd42516f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        name: "Spider Plant"
    }
];

  return (
    <div>
        <Page1 plants={plants} />
    </div>
  )
}

export default App