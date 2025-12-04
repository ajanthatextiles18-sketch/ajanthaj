import { CheckCircle, Zap, Shield, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import SareeImg from "../assets/product.jpeg";
import FallsImg from "../assets/Generate service images.png";
import PicoImg from "../assets/PicoImg.png";






interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  window.addEventListener('scroll', () => {
    setIsScrolled(window.scrollY > 50);
  });

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20 md:py-0 bg-gradient-to-br from-white via-pink-50 to-white">
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in-up">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-gray-900">
              Saree Falls <span className="text-gradient">Stitching</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-4 leading-relaxed">
              Fast, Neat & Professional
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Get your sarees stitched with perfect falls for a graceful drape, long life & elegant pleats. Trusted by hundreds of customers in T Nagar, Chennai.
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="btn-secondary text-lg px-8 py-4 w-full sm:w-auto flex items-center justify-center gap-2 hover:scale-105 transform transition-transform"
            >
              <Zap size={20} />
              Book Saree Falls Stitching
            </button>
          </div>
        <div className=" md:block animate-fade-in">
  <div className="relative bg-gradient-to-br from-pink-100 to-rose-100 rounded-3xl h-96 shadow-xl ">

    {/* Full-cover image */}
    <img
      src={SareeImg}
      alt="Saree"
      className="absolute inset-0 w-full h-full object-cover"
    />

    {/* Text on top of image */}
    <div className="absolute inset-0 flex items-center justify-center">
      <p className="text-white font-bold text-xl drop-shadow-lg">
        {/* Beautiful Saree Drapes */}
      </p>
    </div>
  </div>
</div>

        </div>
      </section>

      {/* Why Saree Falls Matter */}
      <section className="section-spacing px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
            Why Saree <span className="text-gradient">Falls</span> Matter
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: CheckCircle,
                title: 'Elegant Pleats',
                desc: 'Makes pleats fall neatly and symmetrically'
              },
              {
                icon: Shield,
                title: 'Long Life',
                desc: 'Protects saree from wear & tear'
              },
              {
                icon: AlertCircle,
                title: 'Reinforcement',
                desc: 'Prevents loose edges while walking'
              },
              {
                icon: Zap,
                title: 'Perfect Shape',
                desc: 'Adds shape & weight to lightweight fabrics'
              }
            ].map((feature, idx) => (
              <div
                key={idx}
                className="card-hover bg-gradient-to-br from-white to-pink-50 p-8 rounded-2xl border border-pink-200 text-center"
                style={{ animation: `slideInUp 0.6s ease-out ${idx * 0.1}s backwards` }}
              >
                <feature.icon className="w-12 h-12 text-maroon mx-auto mb-4" style={{ color: '#8B3A3A' }} />
                <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
  <section className="section-spacing px-6 bg-gradient-to-br from-pink-50 to-white">
  <div className="max-w-6xl mx-auto">
    <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
      Our <span className="text-gradient">Services</span>
    </h2>

    <div className="grid md:grid-cols-2 gap-4">
      {[
        {
          title: " With Saree Falls Stitching",
          img: FallsImg,
          content: "Neat & durable fall stitching to enhance saree drape and longevity."
        },
        {
          title: "Without Saree Falls Stitching",
          img: PicoImg,
          content: "Neat, professional edges that prevent fraying and give a premium look."
        }
      ].map((service, idx) => (
        <div
          key={idx}
          className="card-hover bg-white p-6 rounded-2xl border-2 border-transparent hover:border-rose-300 shadow-md"
          style={{
            animation: `slideInUp 0.6s ease-out ${idx * 0.1}s backwards`
          }}
        >
          <div className="flex flex-col items-start gap-4">

            {/* IMAGE */}
            <img
              src={service.img}
              alt={service.title}
              className="w-full h-60 object-cover rounded-xl"
            />

            {/* TEXT CONTENT */}
            <div className="flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "#F9DDE2" }}
              >
                <CheckCircle size={20} style={{ color: "#8B3A3A" }} />
              </div>

              <div>
                <p className="text-lg font-semibold text-gray-900">
                  {service.title}
                </p>
                <p className="text-sm text-gray-600 mt-1">{service.content}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Quick Booking CTA */}
      <section className="section-spacing px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            Ready to Stitch Your Sarees?
          </h2>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            Send your details on WhatsApp, we'll take care of the rest.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="btn-secondary text-lg px-10 py-4 mx-auto block hover:scale-105 transform transition-transform"
          >
             Book Now
          </button>
        </div>
      </section>

      {/* Trust Section */}
      <section className="section-spacing px-6 bg-gradient-to-br from-pink-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
            Trusted by Hundreds
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { number: '231+', label: 'Happy Customers' },
              { number: '4.1★', label: 'Average Rating' },
              { number: '75+', label: 'Years Experience' }
            ].map((stat, idx) => (
              <div key={idx} className="animate-fade-in">
                <p className="text-4xl font-bold text-gradient mb-2">{stat.number}</p>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
