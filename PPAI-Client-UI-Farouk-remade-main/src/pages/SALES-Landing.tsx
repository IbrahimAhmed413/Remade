import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Star, Zap, TrendingUp } from "lucide-react";
import ppaiLogo from "@/assets/ppai-logo.jpg";
import { useNavigate } from "react-router-dom";

const Sales = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(215,50%,8%)] via-[hsl(215,45%,12%)] to-[hsl(200,50%,18%)] text-white">
      {/* Navigation */}
      <nav className="border-b border-white/10 backdrop-blur-sm sticky top-0 z-50 bg-[hsl(215,50%,8%)]/80">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center cursor-pointer" onClick={() => navigate('/')}>
            <img src={ppaiLogo} alt="PP AI Logo" className="h-12 rounded-lg" />
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" className="text-white hover:bg-white/10">Login</Button>
            <Button className="bg-gradient-to-r from-[hsl(189,95%,52%)] to-[hsl(200,95%,45%)] hover:opacity-90 glow-box-hover border-0">
              Register
            </Button>
          </div>
        </div>
      </nav>

      {/* Flash Sale Banner */}
      <section className="bg-gradient-to-r from-red-600 to-orange-600 py-4 animate-pulse">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Zap className="h-6 w-6 fill-white" />
            <p className="text-xl font-bold text-white">
              🔥 FLASH SALE: 40% OFF ALL PLANS - LIMITED TIME ONLY!
            </p>
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
              <Clock className="h-5 w-5" />
              <span className="font-bold">Ends in 23:45:12</span>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(189,95%,52%,0.15)_0%,transparent_70%)]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <Badge className="bg-yellow-500 hover:bg-yellow-600 text-black text-lg px-6 py-2 mb-4">
              LIMITED TIME OFFER
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              BOOST YOUR GCSE/ALEVEL PERFORMANCE BY UP TO 3 GRADES AND SAVE
              <br />
              <span className="gradient-text glow-text-md">
                40% ON YOUR FIRST MONTH
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80">
              Join thousands of students already securing their dream grades with AI-powered practice papers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-[hsl(189,95%,52%)] to-[hsl(200,95%,45%)] hover:opacity-90 text-xl px-12 py-8 glow-box-hover border-0"
              >
                Claim 40% Off Now
              </Button>
            </div>
            <div className="flex items-center justify-center gap-2 pt-4">
              <Star className="h-6 w-6 fill-emerald-500 text-emerald-500" />
              <span className="text-lg font-semibold">4.7/5 on Trustpilot • 2,000+ Happy Students</span>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section - Positioned Higher */}
      <section className="py-12 bg-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">See How It Works</h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-[hsl(215,45%,15%)] to-[hsl(215,40%,18%)] border border-[hsl(189,95%,52%)]/30 glow-box-hover">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-[hsl(189,95%,52%)] to-[hsl(200,95%,45%)] flex items-center justify-center glow-box">
                    <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <p className="text-white/70 text-lg">Video Coming Soon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { number: "2,000+", label: "Students Already Enrolled" },
              { number: "50,000+", label: "Practice Papers Generated" },
              { number: "94%", label: "Got Their Target Grades" }
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-5xl font-bold gradient-text mb-2">{stat.number}</div>
                <p className="text-white/80 text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing with Flash Sale */}
      <section className="py-16 bg-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Flash Sale Pricing</h2>
          <p className="text-center text-white/70 text-lg mb-12">Get 40% off your first month - No commitment required!</p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Basic",
                originalPrice: "£9.99",
                salePrice: "£4.99",
                description: "Per month for 4 papers",
                features: ["4 Papers per month", "All subjects available", "Instant PDF download"],
                popular: false
              },
              {
                name: "Standard",
                originalPrice: "£16.99",
                salePrice: "£11.99",
                description: "Per month for 12 papers",
                features: ["12 Papers per month", "Priority support", "All exam boards", "Perfect for serious students"],
                popular: true
              },
              {
                name: "Premium",
                originalPrice: "£24.99",
                salePrice: "£19.99",
                description: "Per month for 25 papers",
                features: ["25 Papers per month", "VIP support", "Early access to new subjects", "Best value for ambitious learners"],
                popular: false
              }
            ].map((plan, idx) => (
              <Card 
                key={idx}
                className={`p-8 glow-box-hover hover:scale-105 transition-transform relative ${
                  plan.popular 
                    ? 'bg-gradient-to-br from-[hsl(189,95%,52%)] to-[hsl(200,95%,45%)] border-0 scale-105' 
                    : 'bg-gradient-to-br from-[hsl(215,45%,15%)] to-[hsl(215,40%,18%)] border-white/10'
                }`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-black border-0">
                    MOST POPULAR
                  </Badge>
                )}
                <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                <div className="mb-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">{plan.salePrice}</span>
                    <span className="text-xl text-white/50 line-through">{plan.originalPrice}</span>
                  </div>
                  <p className="text-sm text-white/70 mt-1">{plan.description}</p>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-start gap-2">
                      <TrendingUp className="h-5 w-5 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-white text-[hsl(189,95%,52%)] hover:bg-white/90' 
                      : 'bg-gradient-to-r from-[hsl(189,95%,52%)] to-[hsl(200,95%,45%)] hover:opacity-90 border-0'
                  }`}
                >
                  Get Started Now
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Urgency Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <Card className="max-w-4xl mx-auto bg-gradient-to-r from-red-600/20 to-orange-600/20 border-red-500/50 p-12 text-center">
            <Zap className="h-16 w-16 mx-auto mb-4 text-yellow-400 fill-yellow-400" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Don't Miss Out!</h2>
            <p className="text-xl text-white/90 mb-6">
              This 40% discount ends soon. Join now and start your journey to A*A*A*
            </p>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-[hsl(189,95%,52%)] to-[hsl(200,95%,45%)] hover:opacity-90 text-xl px-12 py-8 glow-box-hover border-0"
            >
              Claim Your Discount Now
            </Button>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[hsl(215,50%,8%)] py-8">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center mb-4">
            <img src={ppaiLogo} alt="PP AI Logo" className="h-16 rounded-lg" />
          </div>
          <p className="text-center text-white/60 text-sm">
            2025 Copyright - Past Paper AI
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Sales;
