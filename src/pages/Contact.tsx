import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
 import { MapPin, Clock3 } from "lucide-react";
 import { FaWhatsapp } from "react-icons/fa";


interface ContactProps {
  onNavigate: (page: string) => void;
}

const WHATSAPP_NUMBER = '919962074422';

export default function Contact({ onNavigate }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    sareeCount: '',
    service: 'falls',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.sareeCount) {
      alert('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    const serviceMap: { [key: string]: string } = {
      'withfalls': 'With Saree Falls Stitching',
      'withoutfalls': 'Without Saree Falls Stitching',
      'rolling': 'Saree Rolling',
      'pico': 'Pico ',
      'blouse': 'Blouse Stitching',
      'kuchu': 'Saree Tassels / Kuchu Work',
      'alterations': 'Minor Alterations'
    };

   

    const message = `Hi! I want to book *${serviceMap[formData.service]}*

*My Details:*
Name: ${formData.name}
Phone: ${formData.phone}
Number of Sarees: ${formData.sareeCount}
Service: ${serviceMap[formData.service]}


${formData.message ? `Additional Notes: ${formData.message}` : ''}

Please confirm the booking and let me know the charges.`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank');
    setIsSubmitting(false);
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="section-spacing px-6 bg-gradient-to-br from-pink-50 to-white pt-32">
        <div className="max-w-6xl mx-auto">
          <div className="animate-slide-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Book Your <span className="text-gradient">Appointment</span>
            </h1>
            <p className="text-2xl text-gray-600">
              Quick & Easy Booking in 3 Simple Steps
            </p>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="section-spacing px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-white to-pink-50 p-8 md:p-12 rounded-3xl border-2 border-pink-200 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="animate-slide-in-up">
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-xl border-2 border-pink-200 focus:outline-none focus:border-rose-400 transition-colors bg-white text-gray-900"
                  required
                />
              </div>

              {/* Phone */}
              <div className="animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                  className="w-full px-4 py-3 rounded-xl border-2 border-pink-200 focus:outline-none focus:border-rose-400 transition-colors bg-white text-gray-900"
                  required
                />
              </div>

              {/* Saree Count */}
              <div className="animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Number of Sarees *
                </label>
                <input
                  type="number"
                  name="sareeCount"
                  value={formData.sareeCount}
                  onChange={handleChange}
                  placeholder="1"
                  min="1"
                  className="w-full px-4 py-3 rounded-xl border-2 border-pink-200 focus:outline-none focus:border-rose-400 transition-colors bg-white text-gray-900"
                  required
                />
              </div>

              {/* Service Type */}
              <div className="animate-slide-in-up" style={{ animationDelay: '0.3s' }}>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Service Needed
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border-2 border-pink-200 focus:outline-none focus:border-rose-400 transition-colors bg-white text-gray-900"
                >
                  <option value="withfalls">With Saree Falls Stitching (₹125)</option>
                   <option value="withoutfalls">Without Saree Falls Stitching (₹161)</option>
                  {/* <option value="rolling">Saree Rolling (₹40)</option> */}
                  {/* <option value="pico">Pico (₹35)</option> */}
                  {/* <option value="blouse">Blouse Stitching</option>
                  <option value="kuchu">Saree Tassels / Kuchu Work</option>
                  <option value="alterations">Minor Alterations</option> */}
                </select>
              </div>


              {/* Message */}
              <div className="animate-slide-in-up" style={{ animationDelay: '0.5s' }}>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Additional Notes (Optional)
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Any special requests or notes..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border-2 border-pink-200 focus:outline-none focus:border-rose-400 transition-colors bg-white text-gray-900 resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="animate-slide-in-up flex justify-center" style={{ animationDelay: '0.6s' }}>
  <button
    type="submit"
    disabled={isSubmitting}
className="w-90 btn-secondary text-lg py-4 flex items-center justify-center gap-2 
               hover:scale-105 transform transition-transform 
               disabled:opacity-50 disabled:cursor-not-allowed"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="26"
      height="26"
      viewBox="0 0 32 32"
      fill="#25D366"
    >
      <path d="M16.001 2.667c-7.363 0-13.334 5.97-13.334 13.333 0 2.352.617 4.648 1.786 6.667L2.667 29.333l6.864-1.75a13.28 13.28 0 0 0 6.47 1.7h.001c7.363 0 13.333-5.97 13.333-13.333S23.364 2.667 16.001 2.667zM16 26.667h-.001a10.98 10.98 0 0 1-5.606-1.55l-.4-.238-4.073 1.037 1.086-3.97-.26-.408a10.96 10.96 0 0 1-1.72-5.873c0-6.042 4.93-10.973 10.974-10.973 2.933 0 5.69 1.144 7.76 3.214a10.92 10.92 0 0 1 3.214 7.76c0 6.044-4.93 10.974-10.974 10.974zm5.88-8.212c-.323-.162-1.91-.945-2.206-1.053-.297-.108-.513-.162-.729.162-.216.323-.837 1.053-1.027 1.27-.189.216-.378.243-.7.081-.323-.162-1.363-.503-2.597-1.604-.959-.855-1.606-1.91-1.795-2.232-.189-.323-.02-.498.143-.66.147-.147.323-.378.485-.567.162-.189.216-.324.324-.54.108-.216.054-.405-.027-.567-.081-.162-.729-1.755-1-2.403-.262-.628-.527-.544-.729-.553-.189-.009-.405-.011-.621-.011s-.567.081-.864.405c-.297.323-1.135 1.108-1.135 2.7 0 1.594 1.162 3.135 1.324 3.351.162.216 2.286 3.492 5.532 4.9 3.246 1.405 3.246.937 3.832.878.586-.054 1.91-.778 2.181-1.53.27-.756.27-1.405.189-1.54-.081-.135-.297-.216-.62-.378z" />
    </svg>

    {isSubmitting ? 'Opening WhatsApp...' : 'Send on WhatsApp'}
  </button>
</div>


              <p className="text-center text-gray-600 text-sm mt-6">
                Your details will be sent directly to our WhatsApp. We'll confirm your booking within 1-2 hours.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="section-spacing px-6 bg-gradient-to-br from-pink-50 to-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            How It <span className="text-gradient">Works</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                num: '1',
                title: 'Fill the Form',
                desc: 'Enter your details and service preferences'
              },
              {
                num: '2',
                title: 'Send to WhatsApp',
                desc: 'Your details go directly to our team'
              },
             
            ].map((step, idx) => (
              <div
                key={idx}
                className="card-hover bg-white p-8 rounded-2xl border-2 border-pink-200 text-center"
                style={{ animation: `slideInUp 0.6s ease-out ${idx * 0.1}s backwards` }}
              >
                <div className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-2xl text-white mx-auto mb-4" style={{ backgroundColor: '#8B3A3A' }}>
                  {step.num}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info */}
   

<section className="section-spacing px-6 bg-white">
  <div className="max-w-4xl mx-auto">
    <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
      Or Contact Us Directly
    </h2>

    <div className="grid md:grid-cols-2 gap-8">

      {/* Locations Section */}
<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

  {/* T Nagar */}
  <div className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-2xl border-2 border-pink-200 text-center">
    <MapPin size={52} className="mx-auto mb-4 text-pink-700" />
    <p className="text-gray-600 mb-2">T Nagar – Pondy Bazaar</p>
    <p className="text-lg font-semibold text-gray-900 leading-relaxed">
      10, Deena Dayalu St,<br />
      Opp. Hotel Balaji Bhavan,<br />
      Pondy Bazaar, Chennai – 600017 <br />
      <span className="block mt-2 text-pink-700 font-bold">+91 99620 74422</span>
    </p>
  </div>

  {/* Palavakkam – ECR */}
  <div className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-2xl border-2 border-pink-200 text-center">
    <MapPin size={52} className="mx-auto mb-4 text-pink-700" />
    <p className="text-gray-600 mb-2">Palavakkam – ECR</p>
    <p className="text-lg font-semibold text-gray-900 leading-relaxed">
      4/152, ECR Road,<br />
      Palavakkam,<br />
      Chennai – 600041 <br />
      <span className="block mt-2 text-pink-700 font-bold">+91 99620 74477</span>
    </p>
  </div>

  {/* Besant Nagar */}
  <div className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-2xl border-2 border-pink-200 text-center">
    <MapPin size={52} className="mx-auto mb-4 text-pink-700" />
    <p className="text-gray-600 mb-2">Besant Nagar</p>
    <p className="text-lg font-semibold text-gray-900 leading-relaxed">
      39/3 (L70/C), MG Road,<br />
      Anna Colony,<br />
      Chennai – 600090 <br />
      <span className="block mt-2 text-pink-700 font-bold">9600084918</span>
    </p>
  </div>

  {/* Madipakkam */}
  <div className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-2xl border-2 border-pink-200 text-center">
    <MapPin size={52} className="mx-auto mb-4 text-pink-700" />
    <p className="text-gray-600 mb-2">Madipakkam</p>
    <p className="text-lg font-semibold text-gray-900 leading-relaxed">
      923, Bazaar Main Rd,<br />
      Ram Nagar South,<br />
      Chennai – 600091 <br />
      <span className="block mt-2 text-pink-700 font-bold">9941338948</span>
    </p>
  </div>

</div>


      {/* Working Hours Box */}
      <div className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-2xl border-2 border-pink-200 text-center">
        <Clock3 size={52} className="mx-auto mb-4 text-pink-700" />

        <p className="text-gray-600 mb-2">Working Hours</p>

        <p className="text-lg font-semibold text-gray-900">
          10:00 AM - 9:00 PM <br />
          All Days Open
        </p>
      </div>

    </div>

   {/* 🌍 Pondy Bazaar – T Nagar */}
<div className="mt-12">
  <h2 className="text-2xl font-bold text-gray-900 mb-4">Pondy Bazaar – T Nagar</h2>

  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.925383763072!2d80.23523977454764!3d13.040421413366754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526653f81c46d7%3A0xa5b58c1055945df5!2sAjantha%20Textiles!5e0!3m2!1sen!2sin!4v1764647058705!5m2!1sen!2sin"
    className="w-full h-72 rounded-2xl border-0 shadow-md"
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
{/* 🌍 Madipakkam */}
<div className="mt-12">
  <h2 className="text-2xl font-bold text-gray-900 mb-4">Madipakkam</h2>

  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.110085348492!2d80.20651907484121!3d12.96480698734998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525dc00ba0b6eb%3A0x155e012935c8ff52!2sAjantha%20Textiles!5e0!3m2!1sen!2sin!4v1764773461383!5m2!1sen!2sin"
    className="w-full h-72 rounded-2xl border-0 shadow-md"
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
{/* 🌍 Palavakkam – ECR */}
<div className="mt-12">
  <h2 className="text-2xl font-bold text-gray-900 mb-4">Palavakkam – ECR</h2>

  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.18977949194!2d80.25347347484116!3d12.95970488735452!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d3d963bbbb3%3A0x3df79591521aa237!2sAjantha%20Creations!5e0!3m2!1sen!2sin!4v1764773601498!5m2!1sen!2sin"
    className="w-full h-72 rounded-2xl border-0 shadow-md"
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
{/* 🌍 Besant Nagar */}
<div className="mt-12">
  <h2 className="text-2xl font-bold text-gray-900 mb-4">Besant Nagar</h2>

  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.6270309471165!2d80.2639089748418!3d12.995690487321916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267c2e0e20877%3A0x3794b01a1ec73881!2sAjantha%20Textiles!5e0!3m2!1sen!2sin!4v1764773629460!5m2!1sen!2sin"
    className="w-full h-72 rounded-2xl border-0 shadow-md"
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>

  </div>
</section>

    </div>
  );
}
