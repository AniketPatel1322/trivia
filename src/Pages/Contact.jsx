import FlipCard from '../Components/FlipCard';

const contactCards = [
  {
    id: 'digital-products',
    frontImage: '/cards/b1f.png',
    // frontAlt: 'Trivia digital products card',
    backImage: '/cards/b1b.png',
    // backAlt: 'Trivia digital products information card',
  },
  {
    id: 'digital-marketing',
    frontImage: '/cards/b2f.png',
    // frontAlt: 'Trivia digital marketing card',
    backImage: '/cards/b2b.png',
    // backAlt: 'Trivia digital marketing information card',
  },
];

const Contact = () => {
  return (
    <div id="contact" className="h-screen scroll-mt-24 w-full">

      <div className='h-1/1 w-full flex capitalize font-semibold text-gray-800'>
        <form onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); const body = Array.from(data.entries()).map(([key, value]) => `${key}: ${value}`).join("\n"); window.location.href = `mailto:${import.meta.env.VITE_CONTACT_EMAIL}?subject=Website%20inquiry&body=${encodeURIComponent(body)}`; }} className='contact-copy flex flex-col gap-2 h-full w-1/2 pl-25 pr-10'>
          <h2 className='text-3xl'>where quality meets trust</h2>
          <h1 className='mt-2 text-6xl font-semibold'>local care.</h1>
          <h1 className='text-6xl font-semibold'>lasting connections.</h1>
          <h3 className='mt-5 font-semibold text-xl w-[75%]'>commercial websites accross southeast michigan. tell us about space-we'll talk care of the rest.</h3>
          <div className="grid grid-cols-2 mt-5 gap-5 ">
            <div className="">
              <label htmlFor="name">Your name</label>
            <input className='bg-white px-3 pt-3 mt-3 border-b-2 border-gray-400 pb-3.5 text-2xl capitalize' placeholder='Patel Radhike' type="text" name="name" id="name" autoComplete="name" maxLength={150} required /></div>
            <div className="">
              <label htmlFor="email">email address</label>
              <input className='bg-white px-3 pt-3 mt-3 border-b-2 border-gray-400 pb-3.5  text-2xl capitalize' placeholder='you@company.com' type="email" name="email" id="email" autoComplete="email" maxLength={150} required /></div>
            <div className="">
              <label htmlFor="phone">phone number</label>
              <input className='bg-white px-3 pt-3 mt-3 border-b-2 border-gray-400 pb-3.5  text-2xl capitalize' placeholder='(91)12345-67890' type="tel" name="phone" id="phone" autoComplete="tel" maxLength={150} /></div>
            <div className="">
              <label htmlFor="city">your city</label>
              <input className='bg-white px-3 pt-3 mt-3 border-b-2 border-gray-400 pb-3.5  text-2xl capitalize' placeholder='city' type="text" name="city" id="city" autoComplete="address-level2" maxLength={150} /></div>
          </div>


            <div className='w-full'>
              <label htmlFor="message">How can i help ?</label>
              <input className='bg-white w-[90%] mt-3 border-b-2 border-gray-400 pb-7.5 px-3 pt-3 text-xl capitalize' placeholder='tell us about your space and cleaning needs..' type="text" name="message" id="message" autoComplete="off" maxLength={1000} required /></div>

          <div className='contact-actions mt-7 flex items-center gap-10'>
            <button type="submit" disabled={!import.meta.env.VITE_CONTACT_EMAIL} className='bg-black px-8 py-2.5 rounded-full shrink-0 text-white'> submit</button>
            <h1 className='flex flex-col normal-case'><span>Prefer a call ?</span><span>(91)&nbsp;99099-51068</span></h1>
            <h1 className='normal-case text-gray-400'>{import.meta.env.VITE_CONTACT_EMAIL ? "Opens your email app" : "Email delivery not configured"}</h1>
            <h1>you can flip these cards like real one</h1>
          </div>

        </form>
        <div className='contact-art flex flex-col gap-10 justify-center items-center h-full w-1/2'>
          {contactCards.map((card) => (
            <FlipCard
              key={card.id}
              front={<img src={card.frontImage} alt={card.frontAlt} className='h-full w-full object-cover' />}
              back={<img src={card.backImage} alt={card.backAlt} className='h-full w-full object-cover' />}
              axis="y"
              flipOnClick
              dragDistance={0}
              tilt
              tiltMax={12}
              glare
              glareOpacity={0.22}
              hoverScale={1.03}
              perspective={1100}
              stiffness={170}
              damping={20}
              width={420}
              height={280}
              radius={22}
              background="#27272a"
              color="#f5f5f5"
              shadow
              shadowColor="#000000"
              shadowOpacity={0.45}
            />
          ))}
        </div>
      </div>

    </div>
  )
}

export default Contact