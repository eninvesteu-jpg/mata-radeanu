import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Ticket, CheckCircle2, CreditCard, Calendar as CalendarIcon, User, Lock, Loader2, Download, Mail, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type BookingStep = 'details' | 'payment' | 'ticket';

const MONTH_NAMES_RO = [
  "Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie",
  "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"
];

const WEEKDAYS_RO = ["Lu", "Ma", "Mi", "Jo", "Vi", "Sâ", "Du"];

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<BookingStep>('details');
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Calendar State
  const [showCalendar, setShowCalendar] = useState(false);
  const [viewDate, setViewDate] = useState(new Date());

  // Form Data State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    persons: 1
  });

  // Payment Data State (for visual preview)
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiry: '',
    cvc: '',
    cardName: ''
  });

  // Ticket Data for QR
  const [ticketData, setTicketData] = useState<null | string>(null);
  const [ticketId, setTicketId] = useState('');

  useEffect(() => {
    if (!isOpen) {
      // Reset state when modal closes
      setTimeout(() => {
        setStep('details');
        setFormData({ name: '', email: '', phone: '', date: '', persons: 1 });
        setPaymentData({ cardNumber: '', expiry: '', cvc: '', cardName: '' });
        setTicketData(null);
        setShowCalendar(false);
        setViewDate(new Date());
      }, 300);
    }
  }, [isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Calendar Logic
  const getDaysArray = () => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDayOfMonth = new Date(year, month, 1).getDay(); 
    // 0 is Sunday. We want Monday start. Mon(1)->0, ..., Sun(0)->6
    let startOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
    
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const days = [];
    for (let i = 0; i < startOffset; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);
    return days;
  };

  const handlePrevMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  const handleDateSelect = (day: number) => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const selected = new Date(year, month, day);
    
    // Format YYYY-MM-DD locally
    const y = selected.getFullYear();
    const m = String(selected.getMonth() + 1).padStart(2, '0');
    const d = String(selected.getDate()).padStart(2, '0');
    
    setFormData(prev => ({ ...prev, date: `${y}-${m}-${d}` }));
    setShowCalendar(false);
  };

  const isDateDisabled = (day: number) => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const dateToCheck = new Date(year, month, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return dateToCheck < today;
  };

  const isDateSelected = (day: number) => {
    if (!formData.date) return false;
    const current = new Date(formData.date);
    return current.getDate() === day && 
           current.getMonth() === viewDate.getMonth() && 
           current.getFullYear() === viewDate.getFullYear();
  };

  // Payment Logic
  const handlePaymentInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;

    // Simple formatting logic
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
    } else if (name === 'expiry') {
      formattedValue = value.replace(/\D/g, '').replace(/(.{2})/, '$1/').slice(0, 5);
    } else if (name === 'cvc') {
      formattedValue = value.replace(/\D/g, '').slice(0, 3);
    }

    setPaymentData(prev => ({ ...prev, [name]: formattedValue }));
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.date) {
      // Basic validation if HTML required attribute fails for custom input
      alert("Te rugăm să alegi o dată.");
      return;
    }
    setPaymentData(prev => ({ ...prev, cardName: formData.name })); // Pre-fill name
    setStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate API Payment Processing & Email Sending
    setTimeout(() => {
      const generatedId = 'TKT-' + Math.random().toString(36).substr(2, 9).toUpperCase();
      setTicketId(generatedId);
      
      const qrPayload = JSON.stringify({
        id: generatedId,
        name: formData.name,
        email: formData.email,
        date: formData.date,
        persons: formData.persons,
        type: 'PAID',
        location: 'Balta Mața Rădeanu'
      });
      
      setTicketData(qrPayload);
      setIsProcessing(false);
      setStep('ticket');
    }, 2000);
  };

  const totalAmount = formData.persons * 100;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden z-10 min-h-[600px] flex flex-col"
          >
            {/* Header */}
            <div className="bg-primary p-6 flex justify-between items-center text-white shrink-0">
              <h3 className="text-xl font-heading font-bold flex items-center gap-2">
                {step === 'details' && <><User className="w-5 h-5" /> Detalii Rezervare</>}
                {step === 'payment' && <><CreditCard className="w-5 h-5" /> Plată Securizată</>}
                {step === 'ticket' && <><Ticket className="w-5 h-5" /> Biletul Tău</>}
              </h3>
              <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full transition">
                <X size={24} />
              </button>
            </div>

            <div className="p-6 flex-grow overflow-y-auto">
              {/* STEP 1: DETAILS FORM */}
              {step === 'details' && (
                <motion.form 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onSubmit={handleDetailsSubmit} 
                  className="space-y-4 pb-4"
                >
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-1">Numele tău</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3.5 text-stone-400" size={18} />
                      <input 
                        required 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        type="text" 
                        className="w-full pl-10 p-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" 
                        placeholder="Ex: Popescu Andrei" 
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-1">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 text-stone-400" size={18} />
                      <input 
                        required 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        type="email" 
                        className="w-full pl-10 p-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" 
                        placeholder="exemplu@email.com" 
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-1">Telefon</label>
                    <input 
                      required 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      type="tel" 
                      className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" 
                      placeholder="07xx xxx xxx" 
                    />
                  </div>
                  
                  {/* Date & Persons Grid */}
                  <div className="grid grid-cols-2 gap-4 relative">
                    {/* Custom Date Picker */}
                    <div className="relative">
                      <label className="block text-sm font-semibold text-stone-700 mb-1">Data</label>
                      <div 
                        onClick={() => setShowCalendar(!showCalendar)}
                        className="flex items-center justify-between w-full p-3 bg-stone-50 border border-stone-200 rounded-lg cursor-pointer hover:border-primary hover:ring-1 hover:ring-primary transition-all group"
                      >
                        <span className={`text-sm ${formData.date ? "text-stone-800 font-medium" : "text-stone-400"}`}>
                            {formData.date ? new Date(formData.date).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Alege data'}
                        </span>
                        <CalendarIcon size={18} className="text-stone-400 group-hover:text-primary transition-colors" />
                      </div>

                      {/* CALENDAR POPUP */}
                      <AnimatePresence>
                        {showCalendar && (
                          <motion.div 
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className="absolute top-full left-0 mt-2 w-[280px] sm:w-[300px] bg-white border border-stone-100 rounded-xl shadow-2xl z-50 p-4"
                          >
                            <div className="flex justify-between items-center mb-4">
                              <button type="button" onClick={handlePrevMonth} className="p-1 hover:bg-stone-100 rounded-full">
                                <ChevronLeft size={20} className="text-stone-600" />
                              </button>
                              <div className="font-bold text-stone-800">
                                {MONTH_NAMES_RO[viewDate.getMonth()]} {viewDate.getFullYear()}
                              </div>
                              <button type="button" onClick={handleNextMonth} className="p-1 hover:bg-stone-100 rounded-full">
                                <ChevronRight size={20} className="text-stone-600" />
                              </button>
                            </div>
                            
                            {/* Weekdays Header */}
                            <div className="grid grid-cols-7 gap-1 mb-2 text-center">
                              {WEEKDAYS_RO.map(day => (
                                <div key={day} className="text-xs font-bold text-stone-400">{day}</div>
                              ))}
                            </div>

                            {/* Days Grid */}
                            <div className="grid grid-cols-7 gap-1">
                              {getDaysArray().map((day, i) => {
                                if (!day) return <div key={`empty-${i}`} />;
                                const disabled = isDateDisabled(day);
                                const selected = isDateSelected(day);
                                return (
                                  <button
                                    key={day}
                                    type="button"
                                    disabled={disabled}
                                    onClick={() => handleDateSelect(day)}
                                    className={`
                                      h-8 w-8 rounded-full flex items-center justify-center text-sm transition-all
                                      ${selected 
                                        ? 'bg-accent text-white font-bold shadow-md' 
                                        : disabled 
                                          ? 'text-stone-300 cursor-not-allowed' 
                                          : 'text-stone-700 hover:bg-primary/10 hover:text-primary font-medium'
                                      }
                                    `}
                                  >
                                    {day}
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-1">Persoane</label>
                      <input 
                        required 
                        name="persons"
                        value={formData.persons}
                        onChange={handleInputChange}
                        type="number" 
                        min="1" 
                        max="10" 
                        className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" 
                      />
                    </div>
                  </div>
                  
                  <div className="bg-primary/5 p-4 rounded-lg border border-primary/10 mt-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-stone-600 font-medium">Preț per persoană:</span>
                      <span className="font-semibold text-stone-800">100 RON</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-primary/10">
                      <span className="font-bold text-lg text-primary">Total de plată:</span>
                      <span className="font-bold text-xl text-accent">{totalAmount} RON</span>
                    </div>
                  </div>

                  <button type="submit" className="w-full py-3.5 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl flex justify-center items-center gap-2 mt-4">
                    Continuă la Plată <CreditCard size={18} />
                  </button>
                </motion.form>
              )}

              {/* STEP 2: PAYMENT FORM */}
              {step === 'payment' && (
                <motion.form 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onSubmit={handlePaymentSubmit}
                  className="space-y-5 pb-4"
                >
                  {/* Visual Credit Card */}
                  <div className="w-full aspect-[1.58/1] bg-gradient-to-br from-stone-800 to-black rounded-xl p-5 text-white shadow-2xl relative overflow-hidden flex flex-col justify-between mb-6 border border-stone-700">
                     {/* Card Chip */}
                     <div className="flex justify-between items-start">
                        <div className="w-12 h-9 bg-gradient-to-tr from-yellow-200 to-yellow-500 rounded-md opacity-90" />
                        <span className="font-bold italic text-lg opacity-80">VISA</span>
                     </div>
                     
                     {/* Card Number */}
                     <div className="mt-4">
                       <div className="text-2xl font-mono tracking-widest drop-shadow-md">
                         {paymentData.cardNumber || '•••• •••• •••• ••••'}
                       </div>
                     </div>

                     {/* Card Details */}
                     <div className="flex justify-between items-end mt-2">
                       <div>
                         <div className="text-[10px] uppercase opacity-70 tracking-wider mb-0.5">Titular Card</div>
                         <div className="font-medium tracking-wide uppercase truncate max-w-[160px]">
                           {paymentData.cardName || 'NUME PRENUME'}
                         </div>
                       </div>
                       <div>
                         <div className="text-[10px] uppercase opacity-70 tracking-wider mb-0.5 text-right">Expiră</div>
                         <div className="font-mono">
                           {paymentData.expiry || 'MM/YY'}
                         </div>
                       </div>
                     </div>
                     
                     {/* Glass effect overlay */}
                     <div className="absolute inset-0 bg-white/5 pointer-events-none"></div>
                  </div>

                  {/* Input Fields */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Număr Card</label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-3.5 text-stone-400" size={18} />
                        <input 
                          required 
                          name="cardNumber"
                          value={paymentData.cardNumber}
                          onChange={handlePaymentInputChange}
                          type="text" 
                          maxLength={19}
                          placeholder="0000 0000 0000 0000"
                          className="w-full pl-10 p-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none font-mono text-stone-700 transition-all" 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Expirare (MM/YY)</label>
                        <div className="relative">
                          <CalendarIcon className="absolute left-3 top-3.5 text-stone-400" size={18} />
                          <input 
                            required 
                            name="expiry"
                            value={paymentData.expiry}
                            onChange={handlePaymentInputChange}
                            type="text" 
                            placeholder="MM/YY"
                            maxLength={5}
                            className="w-full pl-10 p-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none font-mono text-stone-700 text-center transition-all" 
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Cod CVC</label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3.5 text-stone-400" size={18} />
                          <input 
                            required 
                            name="cvc"
                            value={paymentData.cvc}
                            onChange={handlePaymentInputChange}
                            type="password" 
                            placeholder="123"
                            maxLength={3}
                            className="w-full pl-10 p-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none font-mono text-stone-700 text-center transition-all" 
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                       <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Numele de pe Card</label>
                       <input 
                          required 
                          name="cardName"
                          value={paymentData.cardName}
                          onChange={handlePaymentInputChange}
                          type="text" 
                          placeholder="NUME PRENUME"
                          className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none uppercase text-sm font-medium text-stone-700 transition-all" 
                        />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button 
                      type="submit" 
                      disabled={isProcessing}
                      className="w-full py-3.5 bg-accent text-white font-bold rounded-lg hover:bg-orange-600 transition-all shadow-lg flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isProcessing ? (
                        <><Loader2 className="animate-spin" /> Procesare Plată...</>
                      ) : (
                        <>Plătește <span className="bg-white/20 px-2 py-0.5 rounded text-sm">{totalAmount} RON</span></>
                      )}
                    </button>
                    
                    <div className="flex items-center justify-center gap-2 mt-4 text-xs text-stone-400">
                      <ShieldCheck size={14} /> 
                      <span>Plată securizată SSL (Mod Simulare)</span>
                    </div>

                    <button 
                      type="button"
                      onClick={() => setStep('details')}
                      className="w-full mt-2 py-2 text-stone-500 text-sm hover:text-primary font-medium"
                    >
                      Înapoi la detalii
                    </button>
                  </div>
                </motion.form>
              )}

              {/* STEP 3: TICKET & QR */}
              {step === 'ticket' && ticketData && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-4"
                >
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border-4 border-white">
                    <CheckCircle2 size={36} />
                  </div>
                  
                  <h4 className="text-2xl font-bold text-primary mb-1">Plată Confirmată!</h4>
                  <p className="text-stone-500 text-sm mb-6">
                    Biletul a fost trimis și la <br/> <span className="font-semibold text-stone-800">{formData.email}</span>
                  </p>

                  <div className="bg-white border-2 border-stone-900 border-dashed rounded-xl p-6 mb-6 relative mx-auto max-w-[280px] shadow-lg transform rotate-1 hover:rotate-0 transition-transform duration-300">
                    {/* Cutout notches */}
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-r-2 border-stone-900 rounded-full"></div>
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-l-2 border-stone-900 rounded-full"></div>

                    <div className="text-[10px] text-stone-400 uppercase tracking-[0.2em] mb-3 font-bold">Bilet Acces</div>
                    <div className="font-mono font-bold text-stone-800 text-lg mb-4 bg-stone-100 py-1 px-2 rounded inline-block">{ticketId}</div>
                    
                    <div className="flex justify-center mb-4 bg-white p-1">
                      <QRCodeSVG value={ticketData} size={150} level="H" />
                    </div>
                    
                    <div className="text-left text-xs space-y-2 border-t border-stone-200 pt-3">
                      <div className="flex justify-between">
                        <span className="text-stone-500 font-medium">Locație:</span>
                        <span className="font-bold text-stone-800">Mața Rădeanu</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-500 font-medium">Data:</span>
                        <span className="font-bold text-stone-800">{formData.date}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-500 font-medium">Persoane:</span>
                        <span className="font-bold text-stone-800">{formData.persons}</span>
                      </div>
                       <div className="flex justify-between items-center pt-1">
                        <span className="text-stone-500 font-medium">Total:</span>
                        <span className="font-bold text-accent text-sm">{totalAmount} RON</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                     <button className="w-full py-2.5 bg-stone-100 text-stone-700 font-bold rounded-lg hover:bg-stone-200 transition flex items-center justify-center gap-2 border border-stone-200">
                      <Download size={18} /> Salvează Biletul
                    </button>
                    <button onClick={onClose} className="w-full py-2 text-primary font-bold hover:underline text-sm">
                      Închide Fereastra
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};