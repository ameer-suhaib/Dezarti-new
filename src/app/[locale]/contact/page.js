import { getDictionary } from '../../../lib/get-dictionary';
import ContactForm from '../../../components/ContactForm';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default async function ContactPage({ params }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const isAr = locale === 'ar';

  const boutiqueDetails = [
    {
      icon: MapPin,
      label: dict.contact.details,
      value: dict.contact.address
    },
    {
      icon: Phone,
      label: isAr ? "الهاتف والمبيعات" : "Phone & Private Sales",
      value: dict.contact.phone
    },
    {
      icon: Mail,
      label: isAr ? "البريد الإلكتروني للدار" : "Corporate Enquiries",
      value: "concierge@dezarti.com"
    },
    {
      icon: Clock,
      label: isAr ? "ساعات العمل" : "Salon Hours",
      value: dict.contact.workingHours
    }
  ];

  return (
    <div className="w-full bg-[#f3efe8] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-stone-400 mb-2">
            {dict.contact.subtitle}
          </p>
          <h1 className="font-serif text-4xl font-light tracking-[0.1em] md:text-5xl uppercase text-black">
            {dict.contact.title}
          </h1>
          <div className="w-16 h-[1px] bg-black mx-auto mt-6" />
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          
          {/* Column 1: Validated Form */}
          <div className="lg:col-span-7">
            <ContactForm dict={dict} locale={locale} />
          </div>

          {/* Column 2: Details & Map Frame */}
          <div className="lg:col-span-5 space-y-10">
            
            {/* Salon Details List */}
            <div className="space-y-8 rounded-sm border border-stone-200/60 bg-white/60 p-8">
              <h2 className="font-serif text-xl font-light uppercase tracking-wider text-black pb-3 border-b border-stone-200">
                {isAr ? 'صالون دوزارتي' : 'The Dezarti Salon'}
              </h2>
              
              <div className="space-y-6">
                {boutiqueDetails.map((detail, idx) => {
                  const IconComp = detail.icon;
                  return (
                    <div key={idx} className="flex gap-4 items-start">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-[#f3efe8] mt-0.5">
                        <IconComp className="h-4 w-4 stroke-[1.5]" />
                      </div>
                      <div>
                        <h4 className="text-[10px] font-bold tracking-widest text-stone-400 uppercase mb-1">
                          {detail.label}
                        </h4>
                        <p className="text-xs leading-relaxed text-stone-700 font-light">
                          {detail.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Stylized Editorial Map Placeholder */}
            <div className="relative aspect-video w-full overflow-hidden bg-white p-3 border border-stone-200/50 rounded-sm">
              <div className="relative h-full w-full bg-stone-100 flex items-center justify-center flex-col text-center border border-stone-200">
                {/* Visual grid lines for styling */}
                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:14px_24px]" />
                <MapPin className="h-8 w-8 text-stone-400 stroke-[1] mb-2 animate-bounce" />
                <p className="text-[10px] font-bold tracking-widest text-stone-500 uppercase">
                  {isAr ? 'خريطة الموقع التفاعلية' : 'Interactive Salon Location'}
                </p>
                <p className="text-[9px] text-stone-400 uppercase tracking-widest mt-1">
                  Downtown Boulevard, Dubai
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
