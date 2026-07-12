'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { companyInfo } from '@/lib/data/site-data';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  subject: z.string().min(1, 'Please select a subject'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const contactInfoItems = [
  {
    icon: MapPin,
    label: 'Address',
    value: companyInfo.address,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: companyInfo.phone,
    href: `tel:${companyInfo.phone.replace(/[^+\d]/g, '')}`,
  },
  {
    icon: Mail,
    label: 'Email',
    value: companyInfo.email,
    href: `mailto:${companyInfo.email}`,
  },
  {
    icon: Clock,
    label: 'Working Hours',
    value: companyInfo.workingHours,
  },
];

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        toast({
          title: 'Message Sent!',
          description: 'Thank you for reaching out. We will get back to you shortly.',
        });
        reset();
      } else {
        toast({
          title: 'Error',
          description: 'Something went wrong. Please try again later.',
          variant: 'destructive',
        });
      }
    } catch {
      toast({
        title: 'Network Error',
        description: 'Unable to send message. Please check your connection.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-muted/40" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground gold-underline inline-block mb-3">
              Get In Touch
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg mb-8 max-w-md">
              Let&apos;s discuss your project. Fill out the form and our team will get
              back to you within 24 hours.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="contact-name" className="text-sm font-medium">
                  Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="contact-name"
                  placeholder="Your full name"
                  {...register('name')}
                  className="h-11 bg-card border-border focus:border-[#D4AF37] focus:ring-[#D4AF37]/20"
                />
                {errors.name && (
                  <p className="text-xs text-destructive">{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="contact-email" className="text-sm font-medium">
                  Email <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="your@email.com"
                  {...register('email')}
                  className="h-11 bg-card border-border focus:border-[#D4AF37] focus:ring-[#D4AF37]/20"
                />
                {errors.email && (
                  <p className="text-xs text-destructive">{errors.email.message}</p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="contact-phone" className="text-sm font-medium">
                  Phone
                </Label>
                <Input
                  id="contact-phone"
                  type="tel"
                  placeholder="+977-xxxxxxxxxx"
                  {...register('phone')}
                  className="h-11 bg-card border-border focus:border-[#D4AF37] focus:ring-[#D4AF37]/20"
                />
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <Label htmlFor="contact-subject" className="text-sm font-medium">
                  Subject <span className="text-destructive">*</span>
                </Label>
                <Select
                  onValueChange={(value) => setValue('subject', value, { shouldValidate: true })}
                >
                  <SelectTrigger className="h-11 w-full bg-card border-border focus:border-[#D4AF37] focus:ring-[#D4AF37]/20">
                    <SelectValue placeholder="Select a subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General Inquiry</SelectItem>
                    <SelectItem value="consultation">Project Consultation</SelectItem>
                    <SelectItem value="estimate">Cost Estimate</SelectItem>
                    <SelectItem value="career">Career</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                {errors.subject && (
                  <p className="text-xs text-destructive">{errors.subject.message}</p>
                )}
              </div>

              {/* Message */}
              <div className="space-y-2">
                <Label htmlFor="contact-message" className="text-sm font-medium">
                  Message <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="contact-message"
                  placeholder="Tell us about your project or inquiry..."
                  rows={5}
                  {...register('message')}
                  className="bg-card border-border focus:border-[#D4AF37] focus:ring-[#D4AF37]/20 resize-none"
                />
                {errors.message && (
                  <p className="text-xs text-destructive">{errors.message.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 bg-[#D4AF37] hover:bg-[#B8961F] text-white font-semibold text-base transition-all duration-300 hover:shadow-lg hover:shadow-[#D4AF37]/25"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="size-4 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Right Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col gap-6"
          >
            {/* Map Placeholder */}
            <div className="relative h-56 sm:h-64 lg:h-72 rounded-xl overflow-hidden bg-[#1C1C1C] flex items-center justify-center border">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0D1117] via-[#1C1C1C] to-[#0D1117]" />
              <div className="relative text-center z-10">
                <MapPin className="size-10 text-[#D4AF37] mx-auto mb-3 animate-float" />
                <p className="text-white/90 font-heading font-semibold text-sm sm:text-base">
                  Google Maps
                </p>
                <p className="text-white/50 text-xs sm:text-sm mt-1">
                  Koteshwor, Kathmandu, Nepal
                </p>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-[#D4AF37]/10 blur-3xl" />
              </div>
              {/* Decorative grid lines */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-1/4 left-0 right-0 h-px bg-white" />
                <div className="absolute top-2/4 left-0 right-0 h-px bg-white" />
                <div className="absolute top-3/4 left-0 right-0 h-px bg-white" />
                <div className="absolute left-1/4 top-0 bottom-0 w-px bg-white" />
                <div className="absolute left-2/4 top-0 bottom-0 w-px bg-white" />
                <div className="absolute left-3/4 top-0 bottom-0 w-px bg-white" />
              </div>
            </div>

            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfoItems.map((item) => (
                <Card
                  key={item.label}
                  className="py-0 gap-0 hover:border-[#D4AF37]/40 transition-colors duration-300"
                >
                  <CardContent className="p-4 flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center">
                      <item.icon className="size-4.5 text-[#D4AF37]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-0.5">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm font-medium text-foreground hover:text-[#D4AF37] transition-colors duration-200 truncate block"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-foreground truncate">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Floating WhatsApp Button */}
            <a
              href={`https://wa.me/${companyInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/30 hover:shadow-xl hover:shadow-[#25D366]/40 hover:scale-110 transition-all duration-300 whatsapp-pulse"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle className="size-6 text-white" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}