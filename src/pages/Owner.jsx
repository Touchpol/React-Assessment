import myImg from '../assets/Pibble-dog.png'
const Owner = () => {
  return (
    <div className='flex flex-col items-center gap-10 mt-10 text-center'>
      <h2 className='font-extrabold text-4xl text-gray-700'>John Doe</h2>
      <img className='rounded-2xl w-1/3' src={myImg} alt="Happy Dog" />
      <div className='w-2/3'>
        <h3 className='font-bold mb-4'>Short Biology:</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas dicta aliquam maxime consectetur. Suscipit doloribus, saepe harum reiciendis iure totam minus magni dolores modi enim perspiciatis laborum, iste facere ullam veritatis officia fuga nihil ad. Atque sequi fugiat at vero similique animi eum, quibusdam, ad vitae doloremque sit quam numquam quo esse dicta sed ipsa nam, illo molestias? Error obcaecati dolor nisi totam corrupti quaerat iste doloremque asperiores qui nostrum eos tenetur, at placeat, rem dignissimos eligendi? Cupiditate deserunt repellendus tenetur accusantium odio enim sit ex nostrum neque, quidem ducimus modi expedita quas nobis repudiandae nam reiciendis, dolor ea. Tempora odio quis excepturi natus labore eaque, inventore quo nihil doloremque ipsum animi eius illo quos, necessitatibus in aliquid eum. Quam autem corrupti atque ducimus nostrum commodi reiciendis quas aut, officiis assumenda reprehenderit illum aperiam laboriosam excepturi voluptatem, architecto consequuntur magni libero dolor. Voluptas necessitatibus, eum nam quidem dolorum cupiditate magni.</p>
      </div>
    </div>
  )
}

export default Owner