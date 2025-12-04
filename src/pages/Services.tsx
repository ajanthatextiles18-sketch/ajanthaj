import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import silk from "../assets/Silk Sarees.jpg";
import georgette from "../assets/georgette.jpg";
import chiffon from "../assets/Chiffon.png";
import organza from "../assets/Organza.jpg";
import netSaree from "../assets/net.jpg";
import cotton from "../assets/Cotton.jpg";
import beforeImg from "../assets/before.jpeg";
import afterImg from "../assets/after.jpeg";



interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const faqs = [
    {
      q: 'How long does saree falls stitching take?',
      a: 'Usually 2-3 days for regular orders. We offer fast delivery for urgent requests.'
    },
    {
      q: 'What is the cost of saree falls stitching?',
      a: 'With Saree falls stitching costs ₹125 per saree.Without Saree falls stitching costs ₹161 per saree. Pricing may vary based on fabric type and customization.'
    },
    {
      q: 'Can you stitch falls for all types of sarees?',
      a: 'Yes! We handle silk, georgette, chiffon, organza, net, and cotton sarees with equal expertise.'
    },
    
    
    {
      q: 'Can you customize the falls color?',
      a: 'Absolutely! We color-match the falls to your saree for a seamless look.'
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="section-spacing px-6 bg-gradient-to-br from-pink-50 to-white pt-32">
        <div className="max-w-6xl mx-auto">
          <div className="animate-slide-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Perfect Saree <span className="text-gradient">Falls</span>
            </h1>
            <p className="text-2xl text-gray-600">
              Expert stitching for every type of saree
            </p>
          </div>
        </div>
      </section>

      {/* Saree Types */}
     <section className="section-spacing px-6 bg-white">
  <div className="max-w-6xl mx-auto">
    <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
      Sarees We <span className="text-gradient">Specialize In</span>
    </h2>

    <div className="grid md:grid-cols-3 gap-6">

     {[
   {
    title: "Silk Sarees",
    img: silk,
    desc: "Rich, traditional, and perfect for weddings and festive occasions."
  },
  {
    title: "Georgette",
    img: georgette,
    desc: "Lightweight, flowy sarees ideal for parties and modern styling."
  },
  {
    title: "Chiffon",
    img: chiffon,
    desc: "Soft, sheer fabric that drapes beautifully for an elegant look."
  },
  {
    title: "Organza",
    img: organza,
    desc: "Trendy, classy sarees with a crisp texture and luxurious feel."
  },
  {
    title: "Net Sarees",
    img: netSaree,
    desc: "Perfect for glamorous events with embroidery and stylish designs."
  },
  {
    title: "Soft Cotton & Daily Wear",
    img: cotton,
    desc: "Breathable, comfortable sarees crafted for everyday elegance."
  }
      ].map((item, idx) => (
        <div
          key={idx}
          className="card-hover bg-gradient-to-br from-pink-50 to-white p-6 rounded-2xl border-2 border-pink-200 text-center"
          style={{ animation: `slideInUp 0.6s ease-out ${idx * 0.1}s backwards` }}
        >
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-48 object-cover rounded-xl mb-4"
          />
          <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Our Process */}
      <section className="section-spacing px-6 bg-gradient-to-br from-pink-50 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
            Our <span className="text-gradient">5-Step Process</span>
          </h2>
          <div className="space-y-6">
            {[
              {
                num: '1',
                title: 'Prepare the Falls Material',
                details: ['Color-matched cotton falls', 'Pre-washed & ironed']
              },
              {
                num: '2',
                title: 'Measure & Mark Saree Length',
                details: ['Ensures pleats fall perfectly', 'Custom sizing for each saree']
              },
              {
                num: '3',
                title: 'Pin & Secure the Falls',
                details: ['Neat finishing', 'No wrinkles or imperfections']
              },
              {
                num: '4',
                title: 'Professional Stitching',
                details: ['1/4 inch precise stitching', 'Reinforced at edges']
              },
              {
                num: '5',
                title: 'Final Finishing & Ironing',
                details: ['Smooth, long-lasting edges', 'Ready to wear']
              }
            ].map((step, idx) => (
              <div
                key={idx}
                className="card-hover bg-white p-8 rounded-2xl border-2 border-pink-200 flex gap-8 items-start"
                style={{ animation: `slideInUp 0.6s ease-out ${idx * 0.1}s backwards` }}
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl text-white" style={{ backgroundColor: '#8B3A3A' }}>
                  {step.num}
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">{step.title}</h3>
                  <ul className="space-y-2">
                    {step.details.map((detail, i) => (
                      <li key={i} className="text-gray-600 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#D4AF37' }}></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section-spacing px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
            Simple <span className="text-gradient">Pricing</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { service: 'With Saree Falls Stitching', price: '₹125', note: 'Per saree' },
               { service: 'Without Saree Falls Stitching', price: '₹161', note: 'Per saree' }
            ].map((item, idx) => (
              <div
                key={idx}
                className="card-hover bg-gradient-to-br from-pink-50 to-white p-8 rounded-2xl border-2 border-pink-200 text-center"
                style={{ animation: `slideInUp 0.6s ease-out ${idx * 0.1}s backwards` }}
              >
                <p className="text-gray-600 mb-3">{item.service}</p>
                <p className="text-4xl font-bold text-gradient mb-2">{item.price}</p>
                <p className="text-sm text-gray-500">{item.note}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-600 mt-8 text-lg">
            Contact us for bulk orders and special customizations
          </p>
        </div>
      </section>

      {/* Before After */}
      <section className="section-spacing px-6 bg-gradient-to-br from-pink-50 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
            See the <span className="text-gradient">Difference</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">

  {/* BEFORE */}
  <div className="animate-slide-in-up">
    <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl h-90 flex items-center justify-center shadow-lg overflow-hidden">
      <img
        src={beforeImg}
        alt="Before Falls"
        className="w-full h-full object-cover rounded-2xl"
      />
    </div>
    <p className="text-center mt-4 text-gray-700 font-semibold text-lg">
      Before Falls
    </p>
  </div>

  {/* AFTER */}
  <div className="animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
    <div className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl h-90 flex items-center justify-center shadow-lg overflow-hidden">
      <img
        src={afterImg}
        alt="After Falls"
        className="w-full h-full object-cover rounded-2xl"
      />
    </div>
    <p className="text-center mt-4 text-gray-700 font-semibold text-lg">
      After Falls
    </p>
  </div>

</div>

        </div>
      </section>

      {/* FAQ */}
      <section className="section-spacing px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="card-hover bg-white border-2 border-pink-200 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === idx ? null : idx)}
                  className="w-full p-6 flex items-center justify-between hover:bg-pink-50 transition-colors"
                >
                  <p className="text-lg font-semibold text-gray-900 text-left">{faq.q}</p>
                  {expandedFAQ === idx ? (
                    <ChevronUp className="flex-shrink-0 ml-4" style={{ color: '#8B3A3A' }} />
                  ) : (
                    <ChevronDown className="flex-shrink-0 ml-4" style={{ color: '#8B3A3A' }} />
                  )}
                </button>
                {expandedFAQ === idx && (
                  <div className="px-6 pb-6 bg-pink-50 border-t-2 border-pink-200">
                    <p className="text-gray-700 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing px-6 bg-gradient-to-br from-pink-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            Ready to Transform Your Sarees?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Book your saree falls stitching today
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="btn-secondary text-lg px-10 py-4 hover:scale-105 transform transition-transform"
          >
            Book Now
          </button>
        </div>
      </section>
    </div>
  );
}
