
import React, { useState } from 'react';
import PageHeader from './PageHeader';

interface ContactPageProps {
  lang: any;
  direction: 'ltr' | 'rtl';
}

const ContactPage: React.FC<ContactPageProps> = ({ lang, direction }) => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', formState);
    alert('Thank you for your message. We will get back to you shortly.');
    setFormState({ name: '', email: '', subject: '', message: '' });
  };

  const inputClass = "w-full px-4 py-3 text-sm bg-white border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black focus:border-black";

  return (
    <div className="bg-white">
      <PageHeader title={lang.contactUsTitle} />
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-medium tracking-widest uppercase">{lang.getInTouch}</h2>
              <div className="w-16 h-px bg-gray-300 my-4"></div>
              <p className="text-gray-600 leading-relaxed mb-8">{lang.getInTouchSubtitle}</p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <input type="text" name="name" placeholder={lang.formName} value={formState.name} onChange={handleChange} className={inputClass} required />
                <input type="email" name="email" placeholder={lang.formEmail} value={formState.email} onChange={handleChange} className={inputClass} required />
                <input type="text" name="subject" placeholder={lang.formSubject} value={formState.subject} onChange={handleChange} className={inputClass} required />
                <textarea name="message" placeholder={lang.formMessage} value={formState.message} onChange={handleChange} className={`${inputClass} h-32`} required />
                <button type="submit" className="px-8 py-3 bg-black text-white text-sm font-semibold tracking-widest uppercase hover:bg-gray-800 transition-colors duration-300">
                  {lang.sendMessage}
                </button>
              </form>
            </div>
            <div>
              <h2 className="text-2xl font-medium tracking-widest uppercase">{lang.contactInfo}</h2>
              <div className="w-16 h-px bg-gray-300 my-4"></div>
              <div className="space-y-4 text-gray-600">
                <div>
                  <h3 className="font-semibold text-black uppercase tracking-wider">{lang.address}</h3>
                  <p>{lang.addressValue}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-black uppercase tracking-wider">{lang.phone}</h3>
                  <p>{lang.phoneValue}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-black uppercase tracking-wider">{lang.email}</h3>
                  <p>{lang.emailValue}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
