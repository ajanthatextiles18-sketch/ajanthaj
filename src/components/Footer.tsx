
 import { MapPin, Clock3, Star } from "lucide-react";
 export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Ajantha Textiles</h3>
            <p className="text-gray-400 leading-relaxed">
             ✨ 75+ Years of Expert Saree Stitching & Alterations| Trusted Craftsmanship.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>With Saree Falls Stitching</li>
              <li>Without Saree Falls Stitching</li>
            </ul>
          </div>

          {/* Contact Info */}
       

<div>
  <h4 className="text-lg font-bold mb-4 text-white">Contact</h4>

 {/* Location */}

{/* Branch Contacts */}
<div className="text-gray-300 space-y-1">
  <p>• Pondy Bazaar – T Nagar: +91 99620 74422</p>
  <p>• Palavakkam – ECR: +91 99620 74477</p>
  <p>• Besant Nagar: 9600084918</p>
  <p>• Madipakkam: 9941338948</p>
</div>



  {/* Working Hours */}
  <p className="flex items-start gap-2 text-gray-300 mb-3">
    <Clock3 size={20} className="text-white mt-1" />
    <span>
      10:00 AM - 9:00 PM <br />
      Daily
    </span>
  </p>

  {/* Rating */}
  <p className="flex items-center gap-2 text-gray-300">
 <Star
  size={20}
  className="text-yellow-500"
  fill="currentColor"
/>


    <span>4.1 Rating (231+ Reviews)</span>
  </p>
</div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-gray-400">
            © {currentYear} Ajantha Textiles. All rights reserved. | Expert Saree Stitching Service
          </p>
        </div>
      </div>
    </footer>
  );
}
