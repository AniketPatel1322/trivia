import FlexCarousel from '../Components/FlexCarousel';

const Projects = () => {

  const items = [
    { src: '/images/one.jpg', alt: 'A chrome sculpture', title: 'Iridescence' },
    { src: '/images/two.jpg', alt: 'A figure on a white set', title: 'White Room' },
    { src: '/images/three.jpg', alt: 'A clay bust in profile', title: 'Clay Study', subtitle: 'Studio 04' },
    { src: '/images/four.jpg', alt: 'A chrome sculpture', title: 'Iridescence' },
    { src: '/images/five.jpg', alt: 'A chrome sculpture', title: 'Iridescence' },
  ];

  return (
    <div id="projects" className=" scroll-mt-24 w-full py-10 flex flex-col justify-center items-center capitalize">
      <h1 className='text-2xl md:text-4xl'>scroll or grab to see projects</h1>
        <div className="project-carousel">
          <FlexCarousel
            items={items}
            preset="liquid"
            intro="rise"
            cardHeight={.55}
            gap={12}
            squeeze={0.2}
            focusOnClick
            captions
            fit="natural"
            radius={10}
            lensWidth={0.74}
            lensHeight={1.18}
            tilt={81}
            roundness={11}
            bend={0.34}
            reach={0.38}
            curl="twist"
            dispersion={0.45}
            liquid={1}
            followCursor={false}
            autoplay={true}
            interval={5}
            captureWheel={false}
          />
        </div>
    </div>
  )
}

export default Projects