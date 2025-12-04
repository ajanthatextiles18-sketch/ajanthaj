import { Star, Award, Clock, Users } from 'lucide-react';
 import { Clock3, MapPin } from "lucide-react";


interface AboutProps {
  onNavigate: (page: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="section-spacing px-6 bg-gradient-to-br from-pink-50 to-white pt-32">
        <div className="max-w-6xl mx-auto">
          <div className="animate-slide-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Ajantha <span className="text-gradient">Textiles</span>
            </h1>
            <p className="text-2xl text-gray-600 mb-4">
              Your Trusted Tailor in T Nagar, Chennai
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-spacing px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="animate-slide-in-up bg-gradient-to-br from-white to-pink-50 p-8 md:p-12 rounded-3xl border border-pink-200 shadow-lg mb-12">
           <p className="text-xl text-gray-700 leading-relaxed mb-6">
  Located near Hotel Balaji Bhavan in the heart of T Nagar, Ajantha Textiles has been delivering 
  high-quality saree stitching and alteration services for over <strong>75+ years (Since 1947)</strong>. 
  Known for precision, fine craftsmanship, and perfect finishing, we continue to exceed customer expectations.
</p>

<p className="text-xl text-gray-700 leading-relaxed mb-6">
  With an impressive <strong>4.1-star rating from 231+ reviews</strong>, we are one of the most trusted and 
  preferred tailoring shops in T Nagar, Chennai. Our attention to detail, professional service, and 
  commitment to customer satisfaction set us apart.
</p>

<p className="text-xl text-gray-700 leading-relaxed mb-2 font-semibold">
  Our Branches:
</p>

<ul className="text-xl text-gray-700 leading-relaxed space-y-1">
  <li>• Pondy Bazaar (Mobile): <br><strong>+91 99620 74422</strong></br></li>
  <li>• Palavakkam – ECR: <br><strong>+91 87784 51706</strong></br></li>
  <li>• Besant Nagar: <br><strong>+91 63744 71801</strong></br></li>
  <li>• Madipakkam: <br><strong>+91 90801 38306</strong></br></li>
</ul>

          </div>

          {/* Why Choose Us */}
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            What Makes Us <span className="text-gradient">Special</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {[
              {
                icon: Award,
                title: '75+ Years Experience',
                desc: 'Expert craftsmanship honed over decades'
              },
              {
                icon: Star,
                title: '100% Neat Finishing',
                desc: 'Precision stitching with meticulous attention to detail'
              },
              {
                icon: Clock,
                title: 'Fast Delivery',
                desc: 'Quick turnaround without compromising quality'
              },
              {
                icon: Users,
                title: 'Friendly Service',
                desc: 'Warm, welcoming, and customer-focused approach'
              }
            ].map((feature, idx) => (
              <div
                key={idx}
                className="card-hover bg-gradient-to-br from-white to-pink-50 p-8 rounded-2xl border border-pink-200"
                style={{ animation: `slideInUp 0.6s ease-out ${idx * 0.1}s backwards` }}
              >
                <feature.icon className="w-12 h-12 mb-4" style={{ color: '#8B3A3A' }} />
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 text-lg">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* Extra Features */}
          <div className="bg-white border-2 border-pink-200 rounded-2xl p-8 mb-12">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              <span className="font-bold text-gray-900">Affordable Pricing:</span> We believe quality tailoring should be accessible to everyone. Our competitive rates don't compromise on quality.
            </p>
          </div>
        </div>
      </section>

      {/* Hours Section */}
      <section className="section-spacing px-6 bg-gradient-to-br from-pink-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12 text-gray-900">
            Working <span className="text-gradient">Hours</span>
          </h2>
        
<div className="bg-white p-8 md:p-12 rounded-3xl border-2 border-pink-200 shadow-lg inline-block w-full md:w-auto">
  
  {/* Working Hours */}
  <div className="flex items-center justify-center gap-4 mb-4">
    <Clock3 size={32} className="text-red-600" />
    <div>
      <p className="text-3xl font-bold text-gray-900">10:00 AM - 9:00 PM</p>
      <p className="text-xl text-gray-600 mt-2">Daily (All Days Open)</p>
    </div>
  </div>


</div>

        </div>
      </section>

      {/* Stats */}
      <section className="section-spacing px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '231+', label: 'Happy Customers' },
              { number: '4.1★', label: 'Google Rating' },
              { number: '75+', label: 'Years in Business' },
              { number: '100%', label: 'Quality Assured' }
            ].map((stat, idx) => (
              <div
                key={idx}
                className="text-center animate-fade-in"
                style={{ animation: `fadeIn 0.8s ease-out ${idx * 0.15}s backwards` }}
              >
                <p className="text-5xl font-bold text-gradient mb-2">{stat.number}</p>
                <p className="text-lg text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing px-6 bg-gradient-to-br from-pink-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            Experience Premium Tailoring
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Bring your sarees to Ajantha Textiles for expert stitching
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="btn-secondary text-lg px-10 py-4 hover:scale-105 transform transition-transform"
          >
             Book Appointment
          </button>
        </div>
      </section>
    </div>
  );
}
