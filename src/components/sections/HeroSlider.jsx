import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import { Link } from 'react-router-dom'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
// import '../../../styles/swiper.css'


const HeroSlider = () => {
  const slides = [
    {
      id: 1,
      title: "Keep Your Pets Cozy This Winter",
      subtitle: "Professional winter care services for your furry friends",
      image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1200&h=600&fit=crop",
      buttonText: "Explore Services",
      buttonLink: "/services"
    },
    {
      id: 2,
      title: "Winter-Ready Pet Clothing",
      subtitle: "Custom fittings and warm outfits for cold days",
      image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=1200&h=600&fit=crop",
      buttonText: "Shop Now",
      buttonLink: "/services"
    },
    {
      id: 3,
      title: "Expert Winter Pet Care",
      subtitle: "Trusted by thousands of pet owners nationwide",
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=1200&h=600&fit=crop",
      buttonText: "Learn More",
      buttonLink: "/services"
    }
  ]

  return (
    <section className="relative h-96 md:h-[500px] rounded-xl overflow-hidden shadow-2xl">
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div 
              className="h-full bg-cover bg-center flex items-center justify-center relative"
              style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${slide.image})` }}
            >
              <div className="text-center text-white px-4 max-w-4xl" data-aos="fade-up">
                <h1 className="text-4xl md:text-6xl font-bold mb-4 animate__animated animate__fadeInDown">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl mb-8 animate__animated animate__fadeInUp">
                  {slide.subtitle}
                </p>
                <Link 
                  to={slide.buttonLink}
                  className="bg-blue-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-600 transition-colors duration-300 animate__animated animate__bounceIn"
                >
                  {slide.buttonText}
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}

export default HeroSlider;