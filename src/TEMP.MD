        <FlipCard
          front={<img src="/images/four.jpg" alt="Wooded landscape" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
          back={
            <div className='flex flex-col justify-center items-center'>

              <img src="/images/four.jpg" alt="Wooded landscape" className='absolute inset-0 h-full w-full object-cover' />

              <div className='z-1 absolute inset-0 flex py-10 flex-col h-full w-full justify-between items-center'>
                
                <h3 className='z-1 text-2xl font-bold'>Wooded Landscape</h3>
                <div className='z-1 flex justify-between w-full px-7'>
                  <p>17th century</p>
                  <p>Rijksmuseum</p>
                </div>

              </div>

            </div>
          }
          axis="y"
          flipOnClick
          draggable
          dragDistance={0}
          tilt
          tiltMax={12}
          glare
          glareOpacity={0.22}
          hoverScale={1.03}
          perspective={1100}
          stiffness={170}
          damping={20}
          width={300}
          height={400}
          radius={22}
          background="#27272a"
          color="#f5f5f5"
          shadow
          shadowColor="#000000"
          shadowOpacity={0.45}
          onFlipChange={flipped => console.log(flipped)}
        />