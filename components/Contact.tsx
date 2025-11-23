import React from 'react';
import { Phone, MapPin, Mail } from 'lucide-react';

export const Contact = () => (
  <section id="contact" className="py-24 bg-stone-100">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">Contact & Locație</h2>
            <p className="text-stone-600 text-lg">
              Vă așteptăm cu drag la pescuit! Pentru detalii suplimentare sau organizări de evenimente private, nu ezitați să ne contactați.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full text-primary">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg text-stone-800">Telefon</h4>
                <p className="text-stone-600">07xx xxx xxx</p>
                <p className="text-xs text-stone-400">Luni - Duminică: 08:00 - 20:00</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full text-primary">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg text-stone-800">Adresa</h4>
                <p className="text-stone-600">Comuna Epureni / Rădeana, Județul Vaslui</p>
                <a href="#" className="text-accent hover:underline text-sm font-semibold">Deschide în Google Maps</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full text-primary">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg text-stone-800">Email</h4>
                <p className="text-stone-600">contact@baltamataradeanu.ro</p>
              </div>
            </div>
          </div>
        </div>

        {/* Map & Form */}
        <div className="space-y-8">
          <div className="h-64 w-full bg-stone-300 rounded-2xl overflow-hidden shadow-md relative">
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d87865.26344013239!2d27.9!3d46.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40ca725884064867%3A0x864f6f6387f9f64e!2sMata-C%C3%A2rja!5e0!3m2!1sro!2sro!4v1690000000000!5m2!1sro!2sro" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Harta Balta Mata"
              ></iframe>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-sm">
            <h3 className="font-bold text-xl mb-4 text-primary">Trimite un mesaj rapid</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Nume" className="w-full p-3 bg-stone-50 rounded border outline-none focus:border-accent" />
                    <input type="email" placeholder="Email" className="w-full p-3 bg-stone-50 rounded border outline-none focus:border-accent" />
                </div>
                <textarea placeholder="Mesajul tău..." rows={3} className="w-full p-3 bg-stone-50 rounded border outline-none focus:border-accent"></textarea>
                <button className="w-full py-3 bg-stone-800 text-white font-bold rounded hover:bg-black transition">Trimite Mesaj</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
);