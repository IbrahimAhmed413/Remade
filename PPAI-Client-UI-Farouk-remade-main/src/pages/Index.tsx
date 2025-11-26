import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Star, Brain, TrendingUp, Users, Award, MessageCircle, FileStack, ChevronDown, Download, Check, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

import ppaiLogo from "@/assets/ppai-new-logo.png";
import testimonial1 from "@/assets/testimonial-1.png";  
import testimonial2 from "@/assets/testimonial-2.png";
import testimonial3 from "@/assets/testimonial-3.png";
import testimonial4 from "@/assets/testimonial-4.png";
import testimonial5 from "@/assets/testimonial-5.png";
import testimonial6 from "@/assets/testimonial-6.png";
import testimonial7 from "@/assets/testimonial-7.png";
import testimonial8 from "@/assets/testimonial-8.png";
import { useNavigate } from "react-router-dom";
import { SupportBot } from "@/components/SupportBot";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi
} from "@/components/ui/carousel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Index = () => {
  const navigate = useNavigate();
  const [carouselApi, setCarouselApi] = React.useState<CarouselApi>();
  const [isVideoDialogOpen, setIsVideoDialogOpen] = useState(false);

  useEffect(() => {
    if (!carouselApi) return;

    const intervalId = setInterval(() => {
      if (carouselApi.canScrollNext()) {
        carouselApi.scrollNext();
      } else {
        carouselApi.scrollTo(0);
      }
    }, 5000);

    return () => clearInterval(intervalId);
  }, [carouselApi]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(215,50%,8%)] via-[hsl(215,45%,12%)] to-[hsl(200,50%,18%)] text-white">
      <SupportBot />
      {/* Navigation */}
      <nav className="border-b border-white/10 backdrop-blur-md sticky top-0 z-50 bg-[hsl(215,50%,8%)]/90">
        <div className="container mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
          <div className="flex items-center">
            <img src={ppaiLogo} alt="PP AI Logo" className="h-12 md:h-16 opacity-100" />
          </div>
          <div className="flex gap-2 md:gap-3">
            <Button variant="ghost" className="text-white hover:bg-white/10 text-sm md:text-base px-3 md:px-4" onClick={() => { navigate('/login') }} >Login</Button>
            <Button className="bg-gradient-to-r from-[hsl(189,95%,52%)] to-[hsl(200,95%,45%)] hover:opacity-90 glow-box-hover border-0 text-sm md:text-base px-3 md:px-4" onClick={() => { navigate('/register') }}>
              Register
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 md:py-20 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(189,95%,52%,0.15)_0%,transparent_70%)]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 md:space-y-8 animate-fade-in">
            <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold leading-tight">
              BECAUSE AT A-LEVEL,
              <br />
              <span className="gradient-text glow-text-md">
                ONE EXTRA MARK CAN CHANGE EVERYTHING
              </span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-white/80">
              Practise like it's the real thing, every time.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[hsl(189,95%,52%)] to-[hsl(200,95%,45%)] hover:opacity-90 text-base md:text-lg px-6 md:px-8 py-5 md:py-6 glow-box-hover border-0 w-48 sm:w-auto"
                onClick={() => navigate('/sales')}
              >
                Join Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-emerald-500 hover:bg-emerald-600 border-0 text-white text-base md:text-lg px-6 md:px-8 py-5 md:py-6 w-48 sm:w-auto"
              >
                <span className="flex items-center gap-2">
                  <Star className="h-4 w-4 md:h-5 md:w-5 fill-white" />
                  <span className="md:hidden">Trustpilot 4.7/5 stars</span>
                  <span className="hidden md:inline">4.7/5 Rating • Trustpilot</span>
                </span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-12 md:py-20 bg-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-12">What We Offer</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 max-w-4xl mx-auto">
            <Card className="bg-gradient-to-br from-[hsl(215,45%,15%)] to-[hsl(215,40%,18%)] border-white/10 p-4 md:p-6 glow-box-hover">
              <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-[hsl(189,95%,52%)] to-[hsl(200,95%,45%)] glow-box">
                  <FileText className="h-4 md:h-6 w-4 md:w-6" />
                </div>
              </div>
              <h3 className="text-base md:text-lg font-bold mb-2 text-white">Full Papers</h3>
              <p className="text-xs md:text-sm text-white/80">
                Practice with complete AI-generated papers that match real exam standards.
              </p>
            </Card>

            <Card className="bg-gradient-to-br from-[hsl(215,45%,15%)] to-[hsl(215,40%,18%)] border-white/10 p-4 md:p-6 glow-box-hover">
              <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-[hsl(189,95%,52%)] to-[hsl(200,95%,45%)] glow-box">
                  <FileStack className="h-4 md:h-6 w-4 md:w-6" />
                </div>
              </div>
              <h3 className="text-base md:text-lg font-bold mb-2 text-white">Centralised Resource Documents</h3>
              <p className="text-xs md:text-sm text-white/80">
                Access all your study materials in one place.
              </p>
            </Card>

            <Card className="bg-gradient-to-br from-[hsl(215,45%,15%)] to-[hsl(215,40%,18%)] border-white/10 p-4 md:p-6 glow-box-hover">
              <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-[hsl(189,95%,52%)] to-[hsl(200,95%,45%)] glow-box">
                  <MessageCircle className="h-4 md:h-6 w-4 md:w-6" />
                </div>
              </div>
              <h3 className="text-base md:text-lg font-bold mb-2 text-white">Private A-level Discord Community</h3>
              <p className="text-xs md:text-sm text-white/80">
                Join our exclusive community of A-level students. Share tips, get support, and succeed together.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-3 md:mb-4">Why Choose Past Paper AI</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 mt-8 md:mt-12 max-w-4xl mx-auto">
            {[
              { stat: "9%", label: "Of students miss both of their university choices" },
              { stat: "1/2 a grade", label: "Minimum increase in grades doing practice papers (across 744 studies)" },
              { stat: "71%", label: "Of students out of 14000 claimed practice papers caused a jump in their grades" },
              { stat: "100%", label: "Of students sitting PPAI papers found perfect difficulty on average" }
            ].map((item, idx) => (
              <Card
                key={idx}
                className="bg-gradient-to-br from-[hsl(189,95%,52%)] to-[hsl(200,95%,45%)] border-0 p-3 md:p-6 text-center glow-box-hover hover:scale-105 transition-transform"
              >
                <div className="text-2xl md:text-4xl lg:text-5xl font-bold h-10 md:h-16 flex items-center justify-center">{item.stat}</div>
                <p className="text-[10px] md:text-sm text-white/90 mt-2 md:mt-4">{item.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Video */}
      <section className="py-12 md:py-20 bg-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-12">How It Works</h2>
          <div className="max-w-6xl mx-auto">
            <Dialog open={isVideoDialogOpen} onOpenChange={setIsVideoDialogOpen}>
              <DialogTrigger asChild>
                <div className="relative aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-[hsl(215,45%,15%)] to-[hsl(215,40%,18%)] border border-[hsl(189,95%,52%)]/30 glow-box-hover cursor-pointer hover:scale-[1.02] transition-transform">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="w-20 h-20 md:w-28 md:h-28 mx-auto rounded-full bg-gradient-to-r from-[hsl(189,95%,52%)] to-[hsl(200,95%,45%)] flex items-center justify-center glow-box">
                        <svg className="w-10 h-10 md:w-14 md:h-14 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <p className="text-white/70 text-lg md:text-xl">Video Coming Soon</p>
                    </div>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-6xl w-[95vw] p-0 bg-gradient-to-br from-[hsl(215,45%,15%)] to-[hsl(215,40%,18%)] border-[hsl(189,95%,52%)]/30">
                <div className="relative aspect-video rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center space-y-6">
                      <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-[hsl(189,95%,52%)] to-[hsl(200,95%,45%)] flex items-center justify-center glow-box">
                        <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <p className="text-white/70 text-2xl">Video Coming Soon</p>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </section>

      {/* Founder's Message Section */}
      <section className="py-12 md:py-20 bg-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 md:mb-6">Founder's Message</h2>
          <p className="text-center text-white/70 max-w-4xl mx-auto text-sm md:text-base lg:text-lg mb-8 md:mb-12">
            Past Paper AI was made by a student, for students. I designed this software for my own studies and used it to secure A*A*A*A.
            The best way to succeed is through consistent practice—so let's break free from the notion that practice has limits.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-12">What Members Say About Past Paper AI</h2>
          <div className="max-w-5xl mx-auto">
            <Carousel
              className="w-full"
              setApi={setCarouselApi}
              opts={{
                loop: true,
                align: "start",
              }}
            >
              <CarouselContent>
                {[
                  {
                    text: "Past Paper AI Beta transformed my A-level preparation, delivering questions that challenge my understanding to the perfect depth. It definitely proved helpful with getting my dream grades!",
                    badge: "A-Level",
                    image: testimonial1,
                    stars: 5
                  },
                  {
                    text: "Chemistry is just pattern recognition !!! All I wanted was practice and Past Paper AI gave me the magic wand I needed.",
                    badge: "A-Level",
                    image: testimonial2,
                    stars: 4.5
                  },
                  {
                    text: "Incorporating Past Paper AI into my study routine has been a game changer. Its questions elevate my learning experience, giving me a competitive edge during my revision! Never felt so confident since seeing 90%+ on all my papers.",
                    badge: "A-Level",
                    image: testimonial3,
                    stars: 5
                  },
                  {
                    text: "These questions were actually a really high quality. I was sceptical at first but, the formatting is so accurate it feels like any other past paper. Now tutor students in the year below and it really helps me provide them with good practice.",
                    badge: "A-Level",
                    image: testimonial4,
                    stars: 4.5
                  },
                  {
                    text: "I started using Past Paper AI during my revision and it changed the game. I've become so familiar with how to answer questions. If you aren't using this you're making a mistake.",
                    badge: "A-Level",
                    image: testimonial5,
                    stars: 5
                  },
                  {
                    text: "Using Past Paper AI made a huge difference in how I prepared for my A-levels. The questions are challenging but fair, and they helped me tackle inorganic chemistry problems much quicker every time I did a paper I was getting faster which made me feel great in the lead up to exams.",
                    badge: "A-Level",
                    image: testimonial6,
                    stars: 5
                  },
                  {
                    text: "The AI-generated papers are indistinguishable from the real thing. The quality and formatting are spot on, and practicing with them gave me the confidence I needed to excel.",
                    badge: "A-Level",
                    image: testimonial8,
                    stars: 5
                  }
                ].map((testimonial, idx) => (
                  <CarouselItem key={idx} className="md:basis-1/2">
                    <div className="p-2 md:p-4">
                      <Card className="bg-gradient-to-br from-[hsl(215,45%,15%)] to-[hsl(215,40%,18%)] border-[hsl(189,95%,52%)]/30 p-6 md:p-8 glow-box-hover h-full">
                        <div className="flex flex-col items-center text-center">
                          <div className="w-full mb-3 md:mb-4 flex items-center justify-center">
                            <img src={testimonial.image} alt={`Testimonial ${idx + 1}`} className="max-w-full h-auto rounded-lg" />
                          </div>
                          <div className="flex gap-1 mb-3 md:mb-4">
                            {[...Array(5)].map((_, i) => {
                              if (i < Math.floor(testimonial.stars)) {
                                return <Star key={i} className="w-4 md:w-6 h-4 md:h-6 fill-yellow-400 text-yellow-400" />;
                              } else if (i < testimonial.stars) {
                                return (
                                  <div key={i} className="relative w-4 md:w-6 h-4 md:h-6">
                                    <Star className="w-4 md:w-6 h-4 md:h-6 text-yellow-400 absolute" />
                                    <div className="overflow-hidden w-2 md:w-3 absolute">
                                      <Star className="w-4 md:w-6 h-4 md:h-6 fill-yellow-400 text-yellow-400" />
                                    </div>
                                  </div>
                                );
                              } else {
                                return <Star key={i} className="w-4 md:w-6 h-4 md:h-6 text-yellow-400" />;
                              }
                            })}
                          </div>
                          <p className="text-white/80 italic text-sm md:text-base lg:text-lg mb-3 md:mb-4">"{testimonial.text}"</p>
                          <Badge className="bg-[hsl(189,95%,52%)] hover:bg-[hsl(189,95%,52%)]/90 border-0 text-xs md:text-sm">
                            {testimonial.badge}
                          </Badge>
                        </div>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </Carousel>
          </div>

          {/* Trustpilot */}
          <div className="mt-8 md:mt-12 bg-emerald-50 py-6 md:py-8 rounded-xl mx-4 md:mx-0">
            <div className="text-center">
              <div className="flex justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 md:h-8 w-6 md:w-8 fill-emerald-500 text-emerald-500" />
                ))}
              </div>
              <p className="text-lg md:text-xl font-bold text-gray-900 mb-1">Rated 4.7/5.0</p>
              <p className="text-sm md:text-base text-gray-700 px-4">
                See our reviews at <span className="font-semibold">Past Paper AI</span> on Trustpilot.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Download Sample Paper */}
      <section className="py-8 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-center mb-4 md:mb-8">Download a Sample Paper</h2>
          <div className="max-w-lg mx-auto">
            <div className="relative flex flex-col items-center gap-3 md:gap-6">
              {/* Arrows pointing down */}
              <div className="flex gap-4 md:gap-12 animate-float">
                <ChevronDown className="w-4 h-4 md:w-10 md:h-10 text-[hsl(189,95%,52%)] glow-text-md" />
                <ChevronDown className="w-4 h-4 md:w-10 md:h-10 text-[hsl(189,95%,52%)] glow-text-md" />
                <ChevronDown className="w-4 h-4 md:w-10 md:h-10 text-[hsl(189,95%,52%)] glow-text-md" />
              </div>

              {/* Paper image with download */}
              <div className="relative group w-full max-w-[200px] md:max-w-xs">
                <a
                  href="/chem-edexcel-sample-questions.pdf"
                  download="chem-edexcel-sample-questions.pdf"
                  className="relative overflow-hidden rounded-xl border-2 border-[hsl(189,95%,52%)]/50 glow-box-hover hover:scale-105 transition-all duration-300 cursor-pointer block"
                  aria-label="Download Chem Edexcel sample questions PDF"
                >
                  <div className="w-full aspect-[8.5/11] bg-gradient-to-br from-[hsl(215,45%,15%)] to-[hsl(215,40%,18%)] flex items-center justify-center">
                    <div className="text-center space-y-2 md:space-y-3">
                      <FileText className="w-8 h-8 md:w-16 md:h-16 mx-auto text-[hsl(189,95%,52%)] glow-text-md" />
                      <div className="flex items-center gap-1 md:gap-2 justify-center">
                        <Download className="w-3 h-3 md:w-4 md:h-4 text-[hsl(189,95%,52%)]" />
                        <span className="text-[10px] md:text-xs text-[hsl(189,95%,52%)] font-semibold">Click to Download</span>
                      </div>
                    </div>
                  </div>
                </a>
              </div>

              {/* Description */}
              <p className="text-center text-white/70 text-xs md:text-sm lg:text-base max-w-md px-4">
                Download a free sample paper to experience the quality and formatting of our AI-generated practice papers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Offered */}
      <section className="py-12 md:py-20 bg-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-12">Subjects Offered</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
            {[
              { name: "Chemistry", icon: "🧪", boards: ["Edexcel", "OCR"] },
              { name: "Biology", icon: "🧬", boards: ["Edexcel B", "OCR"] },
              { name: "Mathematics", icon: "✏️", boards: ["Edexcel", "OCR"] }
            ].map((subject, idx) => (
              <Card
                key={idx}
                className="bg-gradient-to-br from-[hsl(215,45%,15%)] to-[hsl(215,40%,18%)] border-[hsl(189,95%,52%)]/30 p-6 md:p-8 text-center glow-box-hover hover:scale-105 transition-transform"
              >
                <div className="text-5xl md:text-6xl mb-4 md:mb-6">{subject.icon}</div>
                <Badge className="bg-[hsl(189,95%,52%)] hover:bg-[hsl(189,95%,52%)]/90 border-0 mb-2 md:mb-3 text-xs md:text-sm">
                  A-Level
                </Badge>
                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">{subject.name}</h3>
                <div className="flex gap-2 md:gap-3 justify-center flex-wrap">
                  {subject.boards.map((board) => (
                    <Badge key={board} className="bg-gradient-to-r from-[hsl(189,95%,52%)] to-[hsl(200,95%,45%)] hover:opacity-90 border-0 text-sm md:text-base font-semibold px-2 md:px-3 py-0.5 md:py-1">
                      {board}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-center mb-6 md:mb-8">Coming Soon</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {[
              { name: "Physics", icon: "⚛️", level: "GCSE" },
              { name: "Mathematics", icon: "✏️", level: "GCSE" },
              { name: "English", icon: "☁️", level: "GCSE" },
              { name: "Psychology", icon: "🧠", level: "A-Level" },
              { name: "Economics", icon: "💰", level: "A-Level" },
              { name: "English Literature", icon: "☁️", level: "A-Level" }
            ].map((subject, idx) => (
              <Card
                key={idx}
                className="bg-gradient-to-br from-[hsl(200,95%,45%)]/20 to-[hsl(189,95%,52%)]/20 border-white/10 p-4 md:p-6 text-center opacity-70"
              >
                <div className="text-2xl md:text-3xl mb-2 h-8 md:h-12 flex items-center justify-center">{subject.icon}</div>
                <h4 className="font-bold mb-2 h-10 md:h-6 flex items-center justify-center text-xs md:text-base">{subject.name}</h4>
                <Badge className={subject.level === "GCSE" ? "bg-yellow-500 hover:bg-yellow-600 border-0 text-xs" : "bg-[hsl(189,95%,52%)] hover:bg-[hsl(189,95%,52%)]/90 border-0 text-xs"}>
                  {subject.level}
                </Badge>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-12">Pricing Plan</h2>

          <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6 max-w-2xl mx-auto">
            {[
              {
                name: "Standard",
                price: "£ 16.99",
                description: "Per month for 12 papers any subject",
                features: [
                  "Ideal value for families committed to steady improvement",
                  "Ensuring you have enough practice to get your dream grades !"
                ],
                dark: true
              },
              {
                name: "Premium",
                price: "£ 24.99",
                description: "Per month for 25 papers any subject",
                features: [
                  "Best for learners who need fast growth",
                  "Enough practice to walk into the exam confident you'll be at your aspirational university next september"
                ],
                dark: false
              }
            ].map((plan, idx) => (
              <Card
                key={idx}
                className={`p-6 md:p-8 glow-box-hover hover:scale-105 transition-transform w-full sm:w-72 ${plan.dark
                    ? 'bg-gradient-to-br from-[hsl(215,50%,8%)] to-[hsl(215,45%,12%)] border-[hsl(189,95%,52%)]'
                    : 'bg-white text-gray-900 border-gray-200'
                  }`}
              >
                <Badge className={plan.dark ? "bg-yellow-500 hover:bg-yellow-600 border-0 mb-2 md:mb-3 text-xs md:text-sm" : "bg-gray-200 text-gray-900 hover:bg-gray-300 border-0 mb-2 md:mb-3 text-xs md:text-sm"}>
                  {plan.name}
                </Badge>
                <div className={`text-2xl md:text-3xl font-bold mb-2 ${plan.dark ? 'text-white' : 'text-gray-900'}`}>
                  {plan.price}
                </div>
                <p className={`text-xs md:text-sm mb-4 md:mb-6 ${plan.dark ? 'text-white/80' : 'text-gray-600'}`}>
                  {plan.description}
                </p>
                <ul className="space-y-2 md:space-y-3">
                  {plan.features.map((feature, fidx) => (
                    <li key={fidx} className={`flex items-start gap-2 text-xs md:text-sm ${plan.dark ? 'text-white/80' : 'text-gray-700'}`}>
                      <Award className="h-3 w-3 md:h-4 md:w-4 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>
                 {/* Comparison Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">Why Choose Past Paper AI?</h2>
            <p className="text-base md:text-lg text-white/80">
              See how we compare to other revision platforms
            </p>
          </div>
          
          <div className="max-w-6xl mx-auto overflow-x-auto">
            <div className="min-w-[600px]">
              <div className="grid grid-cols-5 gap-2 md:gap-4">
                {/* Header Row */}
                <div className="col-span-1"></div>
                <div className="text-center p-3 md:p-4 bg-gradient-to-br from-[hsl(189,95%,52%)] to-[hsl(200,95%,45%)] rounded-t-lg glow-box">
                  <h3 className="font-bold text-sm md:text-base text-white">Past Paper AI</h3>
                </div>
                <div className="text-center p-3 md:p-4 bg-white/5 rounded-t-lg">
                  <h3 className="font-semibold text-sm md:text-base text-white/70">Medly</h3>
                </div>
                <div className="text-center p-3 md:p-4 bg-white/5 rounded-t-lg">
                  <h3 className="font-semibold text-sm md:text-base text-white/70">SaveMyExams</h3>
                </div>
                <div className="text-center p-3 md:p-4 bg-white/5 rounded-t-lg">
                  <h3 className="font-semibold text-sm md:text-base text-white/70">Uplearn</h3>
                </div>

                {/* Feature Rows */}
                {[
                  {
                    feature: "Authentic exam-day experience with realistic simulations",
                    ppai: true,
                    medly: false,
                    savemyexams: false,
                    uplearn: false
                  },
                  {
                    feature: "Independent learning - no AI assistance during practice",
                    ppai: true,
                    medly: false,
                    savemyexams: false,
                    uplearn: false
                  },
                  {
                    feature: "Self-marking system to reinforce understanding of mark schemes",
                    ppai: true,
                    medly: false,
                    savemyexams: false,
                    uplearn: false
                  },
                  {
                    feature: "Exclusive community access with peer support",
                    ppai: true,
                    medly: false,
                    savemyexams: false,
                    uplearn: false
                  },
                  {
                    feature: "100% unseen questions matching official exam structure and difficulty",
                    ppai: true,
                    medly: false,
                    savemyexams: false,
                    uplearn: false
                  }
                ].map((row, idx) => (
                  <React.Fragment key={idx}>
                    <div className="p-3 md:p-4 flex items-center bg-white/5 rounded-lg">
                      <p className="text-xs md:text-sm font-medium text-white/90">{row.feature}</p>
                    </div>
                    <div className="flex items-center justify-center p-3 md:p-4 bg-[hsl(189,95%,52%)]/10 rounded-lg">
                      {row.ppai ? (
                        <Check className="h-5 w-5 md:h-6 md:w-6 text-[hsl(189,95%,52%)]" />
                      ) : (
                        <X className="h-5 w-5 md:h-6 md:w-6 text-red-400" />
                      )}
                    </div>
                    <div className="flex items-center justify-center p-3 md:p-4 bg-white/5 rounded-lg">
                      {row.medly ? (
                        <Check className="h-5 w-5 md:h-6 md:w-6 text-[hsl(189,95%,52%)]" />
                      ) : (
                        <X className="h-5 w-5 md:h-6 md:w-6 text-red-400/50" />
                      )}
                    </div>
                    <div className="flex items-center justify-center p-3 md:p-4 bg-white/5 rounded-lg">
                      {row.savemyexams ? (
                        <Check className="h-5 w-5 md:h-6 md:w-6 text-[hsl(189,95%,52%)]" />
                      ) : (
                        <X className="h-5 w-5 md:h-6 md:w-6 text-red-400/50" />
                      )}
                    </div>
                    <div className="flex items-center justify-center p-3 md:p-4 bg-white/5 rounded-lg">
                      {row.uplearn ? (
                        <Check className="h-5 w-5 md:h-6 md:w-6 text-[hsl(189,95%,52%)]" />
                      ) : (
                        <X className="h-5 w-5 md:h-6 md:w-6 text-red-400/50" />
                      )}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-12 md:py-20 bg-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">Frequently Asked Questions</h2>
            <p className="text-base md:text-lg text-[hsl(189,95%,52%)]">
              Find answers to common questions about Past Paper AI
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3 md:space-y-4">
              <AccordionItem value="item-1" className="bg-[hsl(189,95%,52%)]/20 border border-[hsl(189,95%,52%)]/30 rounded-lg px-4 md:px-6">
                <AccordionTrigger className="text-base md:text-lg font-semibold text-white hover:no-underline">
                  Where do these questions come from?
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-base text-white/80">
                  They are generated by AI completely. There are a series of AI systems which work together to make the questions extremely accurate.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="bg-[hsl(189,95%,52%)]/20 border border-[hsl(189,95%,52%)]/30 rounded-lg px-4 md:px-6">
                <AccordionTrigger className="text-base md:text-lg font-semibold text-white hover:no-underline">
                  What should I do if I find a mistake?
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-base text-white/80">
                  If you find a markscheme mistake we will give you a proportional refund for that paper. For example on a £24.99 subscription we can refund you £1 if you find a crucial mistake and email it to support@pastpaperai.com
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="bg-[hsl(189,95%,52%)]/20 border border-[hsl(189,95%,52%)]/30 rounded-lg px-4 md:px-6">
                <AccordionTrigger className="text-base md:text-lg font-semibold text-white hover:no-underline">
                  I have a billing issue who should I contact?
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-base text-white/80">
                  Please converse with our AI bot first then your query will be forwarded to an appropriate member of staff to handle the billing issue.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="bg-[hsl(189,95%,52%)]/20 border border-[hsl(189,95%,52%)]/30 rounded-lg px-4 md:px-6">
                <AccordionTrigger className="text-base md:text-lg font-semibold text-white hover:no-underline">
                  Where do I get images from, I've just seen 'see image 0096' in my paper?
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-base text-white/80">
                  Just navigate to resources and the google doc found there contains all images. Use cmd or ctrl F to find your image. There are also helpful resources such as classic datasheets and some extras so you have all your information in one place. Keep in mind for chemistry specifically some images can give the answer to other questions.
                  <br /><br />
                  We do this to ensure that images are rendered correctly, within the papers they can unfortunately be inserted in unreadable formats.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="bg-[hsl(189,95%,52%)]/20 border border-[hsl(189,95%,52%)]/30 rounded-lg px-4 md:px-6">
                <AccordionTrigger className="text-base md:text-lg font-semibold text-white hover:no-underline">
                  I want a different subject or exam board:
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-base text-white/80">
                  Please see our Google Form link. We are working on many new subjects in sync and can expand as required.
                  <br />
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSdog3eQ1imNpJOGa8-UpNFp1gfAQ7bhTrGakKRkQHxiUTmgnQ/viewform"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[hsl(189,95%,52%)] hover:underline"
                  >
                    Submit your request here
                  </a>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="bg-[hsl(189,95%,52%)]/20 border border-[hsl(189,95%,52%)]/30 rounded-lg px-4 md:px-6">
                <AccordionTrigger className="text-base md:text-lg font-semibold text-white hover:no-underline">
                  I have a formatting issue.
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-base text-white/80">
                  This can occasionally happen due to the nature of our database. The AI constantly generates questions, among 1000s of questions older questions may have followed slightly different outdated formatting prompts. If it affects your ability to complete the paper please contact support via our bot who will forward your message to a member of the team.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[hsl(215,50%,8%)] py-6 md:py-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-center mb-3 md:mb-4">
            <img src={ppaiLogo} alt="PP AI Logo" className="h-12 md:h-16 rounded-lg" />
          </div>
          <div className="flex justify-center gap-4 md:gap-6 mb-3 md:mb-4">
            <a href="https://www.tiktok.com/@pastpaperai" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
              <svg className="h-5 w-5 md:h-6 md:w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </a>
            <a href="https://www.instagram.com/pastpaper.ai/" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
              <svg className="h-5 w-5 md:h-6 md:w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a href="https://www.youtube.com/@pastpaper_ai/shorts" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
              <svg className="h-5 w-5 md:h-6 md:w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
          <p className="text-center text-white/60 text-xs md:text-sm">
            2025 Copyright - Past Paper AI
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
