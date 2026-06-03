import React, { useState, useEffect } from 'react';
import {
  Scale,
  Gavel,
  Briefcase,
  Building2,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  CheckCircle,
  ArrowRight,
  Award,
  Users,
  Facebook,
  Instagram,
  Linkedin,
  Loader2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

import fotoEquipo from './assets/IMG_0807.JPG';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    area: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, success, error

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');

    try {
      const response = await fetch('/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.status === 'success') {
        setFormStatus('success');
        setFormData({ name: '', phone: '', email: '', area: '', message: '' });
        // Reset status after 5 seconds
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        throw new Error(result.message || 'Error al enviar el mensaje');
      }
    } catch (error) {
      console.error('Error sending form:', error);
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const services = [
    {
      title: "Derecho Penal",
      desc: "Defensa técnica especializada en el Sistema Penal Acusatorio, representación de víctimas, audiencias preliminares y juicio oral. Protegemos su libertad y debido proceso.",
      icon: <Gavel className="text-green-900 w-8 h-8 group-hover:text-amber-400" />
    },
    {
      title: "Derecho Civil",
      desc: "Asesoría en contratos, responsabilidad civil contractual y extracontractual, procesos de pertenencia, sucesiones, divorcios y régimen de familia bajo el Código Civil Colombiano.",
      icon: <Scale className="text-green-900 w-8 h-8 group-hover:text-amber-400" />
    },
    {
      title: "Derecho Laboral",
      desc: "Defensa en litigios laborales, liquidaciones, reintegros, acoso laboral, seguridad social y pensiones. Representación ante jueces laborales y el Ministerio del Trabajo.",
      icon: <Users className="text-green-900 w-8 h-8 group-hover:text-amber-400" />
    },
    {
      title: "Derecho Comercial",
      desc: "Constitución de sociedades (SAS, Limitadas), recuperación de cartera, insolvencia empresarial, títulos valores y trámites ante Cámaras de Comercio.",
      icon: <Briefcase className="text-green-900 w-8 h-8 group-hover:text-amber-400" />
    },
    {
      title: "Propiedad Intelectual",
      desc: "Registro de marcas y lemas comerciales ante la SIC (Superintendencia de Industria y Comercio), derechos de autor y protección contra competencia desleal.",
      icon: <Award className="text-green-900 w-8 h-8 group-hover:text-amber-400" />
    }
  ];

  return (
    <div className="font-sans text-slate-800 antialiased bg-slate-50">

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 bg-green-950 shadow-md border-b border-green-900 ${isScrolled ? 'py-2' : 'py-4'}`}>
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-2 text-white">
            <img src="/vite.svg" alt="Sierra Abogados Logo" className="w-20 h-20 object-contain rounded-full bg-white/10 p-1" />
            <div className="leading-tight">
              <h1 className="font-serif text-lg md:text-xl font-bold tracking-wide uppercase">SIERRA</h1>
              <p className="text-[10px] md:text-xs text-amber-400 tracking-widest uppercase">ABOGADOS Y ASOCIADOS</p>
            </div>
          </div>

          <div className="hidden md:flex space-x-8 text-sm font-medium text-white/90">
            {['Inicio', 'Áreas de Práctica', 'Sobre Nosotros', 'Contacto'].map((item, index) => {
              const ids = ['home', 'services', 'about', 'contact'];
              return (
                <button
                  key={item}
                  onClick={() => scrollToSection(ids[index])}
                  className="hover:text-amber-400 transition-colors uppercase tracking-wide"
                >
                  {item}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => scrollToSection('contact')}
            className="hidden md:block bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-sm font-medium transition-all shadow-md border border-amber-500"
          >
            Consulta Gratis
          </button>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-green-900 absolute top-full left-0 w-full border-t border-green-800 shadow-xl">
            <div className="flex flex-col p-4 space-y-4">
              {['Inicio', 'Áreas de Práctica', 'Sobre Nosotros', 'Contacto'].map((item, index) => {
                const ids = ['home', 'services', 'about', 'contact'];
                return (
                  <button
                    key={item}
                    onClick={() => scrollToSection(ids[index])}
                    className="text-white text-left py-2 border-b border-green-800 hover:text-amber-400"
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Oficina Legal y Justicia"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-green-950 opacity-40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-green-950 via-transparent to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center md:text-left pt-10">
          <div className="md:max-w-2xl">
            <div className="inline-block bg-amber-500/20 text-amber-400 px-4 py-1 rounded-full text-sm font-semibold mb-6 border border-amber-500/50 backdrop-blur-sm">
              Estudio Jurídico en Riohacha
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              Defendemos sus derechos con <span className="text-amber-500">Excelencia</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 font-light leading-relaxed">
              Firma líder en Derecho Penal, Civil, Laboral y Comercial. Protegemos su empresa y su marca personal con estrategias legales sólidas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-sm font-semibold text-lg transition-all shadow-lg flex items-center justify-center gap-2"
              >
                Agenda tu Asesoría <ArrowRight size={20} />
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-900 px-8 py-4 rounded-sm font-semibold text-lg transition-all flex items-center justify-center"
              >
                Nuestras Áreas
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Strip */}
      <section aria-label="Estadísticas del Despacho" className="bg-white shadow-lg relative z-20 -mt-10 mx-4 md:mx-8 rounded-lg p-6 md:p-10 max-w-6xl lg:mx-auto border-b-4 border-amber-500">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 p-2 text-center sm:text-left">
            <div className="flex-shrink-0">
              <Award className="text-amber-600 w-12 h-12 mx-auto sm:mx-0" />
            </div>
            <div>
              <p className="text-3xl font-bold text-green-900">3+</p>
              <p className="text-sm text-slate-500 uppercase tracking-wide">Años de Experiencia</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 p-2 text-center sm:text-left">
            <div className="flex-shrink-0">
              <Users className="text-amber-600 w-12 h-12 mx-auto sm:mx-0" />
            </div>
            <div>
              <p className="text-3xl font-bold text-green-900">10+</p>
              <p className="text-sm text-slate-500 uppercase tracking-wide">Clientes Satisfechos</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 p-2 text-center sm:text-left">
            <div className="flex-shrink-0">
              <CheckCircle className="text-amber-600 w-12 h-12 mx-auto sm:mx-0" />
            </div>
            <div>
              <p className="text-3xl font-bold text-green-900">98%</p>
              <p className="text-sm text-slate-500 uppercase tracking-wide">Casos Exitosos</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

            <div className="w-full lg:w-1/3 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-xs lg:max-w-full">
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-amber-500 rounded-tl-3xl -z-0"></div>
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-green-900 rounded-br-3xl -z-0"></div>
                <div className="relative z-10 rounded-sm overflow-hidden shadow-2xl border-8 border-white">
                  <img
                    src={fotoEquipo}
                    alt="Equipo Sierra Abogados"
                    className="w-full h-auto align-middle"
                  />
                </div>
              </div>
            </div>

            <div className="w-full lg:w-2/3 text-center lg:text-left">
              <div className="lg:max-w-2xl">
                <h4 className="text-amber-600 font-bold tracking-widest uppercase mb-2">Sobre Nosotros</h4>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-green-950 mb-6">
                  Sierra Abogados y Asociados
                </h2>

                <p className="text-slate-600 mb-6 leading-relaxed text-lg text-justify">
                  Somos un estudio jurídico con sede en Riohacha, Colombia, comprometidos con la defensa de los intereses de nuestros clientes. Nos caracterizamos por un servicio personalizado, ético y eficiente.
                </p>
                <p className="text-slate-600 mb-8 leading-relaxed text-lg text-justify">
                  Entendemos las dinámicas legales locales y nacionales. Ya sea que enfrente un proceso penal, una disputa civil o necesite proteger la propiedad intelectual de su marca ante la SIC, estamos capacitados para representarlo con rigor.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left w-fit mx-auto md:w-full md:mx-0">
                  {['Atención Personalizada', 'Estrategia Legal Integral', 'Transparencia Total', 'Resultados Comprobados'].map((feature) => (
                    <div key={feature} className="flex items-center space-x-2 justify-start">
                      <div className="w-2 h-2 bg-amber-500 rounded-full flex-shrink-0"></div>
                      <span className="text-green-900 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-100 relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-amber-600 font-bold tracking-widest uppercase mb-2">Áreas de Práctica</h4>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-green-950 mb-6">Soluciones Legales Integrales</h2>
            <p className="text-slate-600 text-lg text-center">
              Nos especializamos en ramas clave del derecho para ofrecerle protección completa a usted y a su empresa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-sm shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-transparent hover:border-amber-500 group"
              >
                <div className="bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-green-900 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold text-green-950 mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                  {service.desc}
                </p>
                <a href="#contact" className="text-amber-600 font-semibold flex items-center hover:gap-2 transition-all">
                  Consultar <ArrowRight size={16} className="ml-1" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
            ¿Tiene un negocio o marca personal?
          </h2>
          <p className="text-slate-300 text-xl mb-10 max-w-2xl mx-auto">
            Registre su marca y protéjala legalmente. Evite riesgos y asegure el futuro de su emprendimiento hoy mismo.
          </p>
          <a
            href="https://wa.me/573013540692"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-green-950 px-8 py-4 rounded-sm font-bold text-lg transition-all shadow-xl transform hover:scale-105"
          >
            <Phone size={20} /> Contactar por WhatsApp
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Contact Info */}
            <div className="lg:w-1/3 space-y-8">
              <div>
                <h4 className="text-amber-600 font-bold tracking-widest uppercase mb-2">Contáctenos</h4>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-950 mb-6">Estamos para servirle</h2>
                <p className="text-slate-600 mb-8">
                  Agende su cita hoy mismo. Nuestro equipo está listo para escuchar su caso y ofrecerle la mejor estrategia legal.
                </p>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-green-50 p-3 rounded-full text-green-900">
                  <Phone size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-green-950">Teléfono</h5>
                  <p className="text-slate-600">+57 301-354-0692</p>
                  <p className="text-slate-500 text-sm">Lunes a Viernes, 8am - 6pm</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-green-50 p-3 rounded-full text-green-900">
                  <MapPin size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-green-950">Ubicación</h5>
                  <p className="text-slate-600">Riohacha, Colombia</p>
                  <p className="text-slate-500 text-sm">Atención presencial y virtual</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-green-50 p-3 rounded-full text-green-900">
                  <Mail size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-green-950">Email</h5>
                  <p className="text-slate-600">contacto@marlonsierra.com</p>
                </div>
              </div>

              <div className="pt-6">
                <h5 className="font-bold text-green-950 mb-4">Síganos en redes</h5>
                <div className="flex space-x-4">
                  <a
                    href="https://www.instagram.com/marlonsierra_abogados?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-900 text-white p-2 rounded-full hover:bg-amber-500 transition-colors"
                  >
                    <Instagram size={20} />
                  </a>
                  <a href="#" className="bg-green-900 text-white p-2 rounded-full hover:bg-amber-500 transition-colors"><Facebook size={20} /></a>
                  <a href="#" className="bg-green-900 text-white p-2 rounded-full hover:bg-amber-500 transition-colors"><Linkedin size={20} /></a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            {/* Contact Form */}
            <div className="lg:w-2/3 bg-slate-50 p-8 md:p-12 rounded-sm border border-slate-200 shadow-sm relative">
              {formStatus === 'success' ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/90 z-20 rounded-sm p-8 text-center animate-in fade-in duration-300">
                  <CheckCircle2 className="w-16 h-16 text-green-600 mb-4" />
                  <h3 className="text-2xl font-bold text-green-950 mb-2">¡Mensaje Enviado!</h3>
                  <p className="text-slate-600">Gracias por contactarnos. Nos pondremos en contacto con usted a la mayor brevedad posible.</p>
                  <button
                    onClick={() => setFormStatus('idle')}
                    className="mt-6 bg-amber-500 text-green-950 font-bold py-2 px-6 rounded-sm hover:bg-amber-600 transition-colors"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : null}

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-green-950 mb-2">Nombre Completo</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full p-3 border border-slate-300 rounded-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
                      placeholder="Juan Pérez"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-green-950 mb-2">Teléfono</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full p-3 border border-slate-300 rounded-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
                      placeholder="+57 300..."
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-green-950 mb-2">Correo Electrónico</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 border border-slate-300 rounded-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
                    placeholder="juan@ejemplo.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-green-950 mb-2">Área de Interés</label>
                  <select
                    name="area"
                    value={formData.area}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 border border-slate-300 rounded-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all text-slate-600"
                  >
                    <option value="">Seleccione una opción</option>
                    <option value="Derecho Penal">Derecho Penal</option>
                    <option value="Derecho Civil">Derecho Civil</option>
                    <option value="Derecho Laboral">Derecho Laboral</option>
                    <option value="Derecho Comercial">Derecho Comercial</option>
                    <option value="Propiedad Intelectual">Propiedad Intelectual</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-green-950 mb-2">Mensaje</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="4"
                    className="w-full p-3 border border-slate-300 rounded-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
                    placeholder="Describa brevemente su caso..."
                  ></textarea>
                </div>

                {formStatus === 'error' && (
                  <div className="bg-red-50 text-red-800 p-4 rounded-sm flex items-start gap-2 border border-red-200">
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <p className="text-sm">Hubo un error al enviar el mensaje. Por favor intente nuevamente o contáctenos por WhatsApp.</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className={`w-full bg-green-900 text-white font-bold py-4 px-8 rounded-sm hover:bg-green-800 transition-all shadow-lg uppercase tracking-wider flex items-center justify-center gap-2 ${formStatus === 'submitting' ? 'opacity-80 cursor-not-allowed' : ''}`}
                >
                  {formStatus === 'submitting' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" /> Enviando...
                    </>
                  ) : 'Enviar Consulta'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-950 text-slate-300 py-12 border-t border-green-900 text-center md:text-left">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex flex-col items-center md:flex-row md:items-center md:justify-start space-y-2 md:space-y-0 md:space-x-2 mb-4">
                <img src="/vite.svg" alt="Sierra Abogados Logo" className="w-16 h-16 object-contain rounded-full bg-white/10 p-1" />
                <div className="leading-tight text-center md:text-left">
                  <h3 className="font-serif text-lg font-bold text-white tracking-wide uppercase">Sierra</h3>
                  <p className="text-[10px] text-amber-400 tracking-widest uppercase">ABOGADOS Y ASOCIADOS</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
                Firma líder en Riohacha, Colombia. Brindamos soluciones jurídicas efectivas con un alto estándar ético y profesional.
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-widest">Enlaces</h4>
              <ul className="space-y-2 text-sm mx-auto w-fit md:mx-0">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-amber-400 transition-colors">Inicio</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-amber-400 transition-colors">Sobre Nosotros</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-amber-400 transition-colors">Servicios</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-amber-400 transition-colors">Contacto</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-widest">Legal</h4>
              <ul className="space-y-2 text-sm mx-auto w-fit md:mx-0">
                <li><a href="/privacidad" className="hover:text-amber-400 transition-colors">Política de Privacidad</a></li>
                <li><a href="/terminos" className="hover:text-amber-400 transition-colors">Términos de Uso</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-green-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} Sierra Abogados y Asociados. Todos los derechos reservados.</p>
            <p className="mt-2 md:mt-0">Diseñado con excelencia.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;