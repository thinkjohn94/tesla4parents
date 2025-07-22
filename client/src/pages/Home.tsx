import { useState } from "react";
import { Link } from "wouter";
import { Shield, Zap, BookOpen, CheckCircle, ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SEOHead from "@/components/SEOHead";

export default function Home() {
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleNewsletterSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribing(true);
    
    // TODO: Integrate with email service provider
    setTimeout(() => {
      alert("Thank you for subscribing! You'll receive our weekly Tesla family tips.");
      setEmail("");
      setIsSubscribing(false);
    }, 1000);
  };

  const contentPillars = [
    {
      icon: Shield,
      title: "Safety Guides",
      description: "Comprehensive guides on Tesla's advanced safety features, child protection systems, and parental controls to keep your family secure.",
      features: ["Child Left Alone Detection", "Teen Driver Controls", "Child Seat Compatibility"],
      color: "tesla-red",
      bgColor: "bg-red-50",
      href: "/safety-guides"
    },
    {
      icon: Zap,
      title: "Ownership Tips",
      description: "Practical advice for integrating Tesla into your family life, from daily routines to road trips and cost savings.",
      features: ["Family Road Trip Planning", "Home Charging Setup", "Cost Savings Calculator"],
      color: "electric-blue",
      bgColor: "bg-blue-50",
      href: "/ownership-tips"
    },
    {
      icon: BookOpen,
      title: "Kid Education",
      description: "Fun, educational content to teach kids about electric vehicles, sustainability, and the future of transportation.",
      features: ["How Electric Cars Work", "Environmental Impact", "Interactive Activities"],
      color: "text-green-600",
      bgColor: "bg-green-50",
      href: "/kid-education"
    }
  ];

  const featuredArticles = [
    {
      title: "Tesla's Child Left Alone Detection: A Parent's Complete Guide",
      excerpt: "Learn how Tesla's advanced sensors and cabin climate control work together to keep your children safe when they're briefly left in the vehicle.",
      category: "Safety",
      date: "March 15, 2025",
      href: "/safety-guides"
    },
    {
      title: "Planning Your First Tesla Family Road Trip: Complete Checklist",
      excerpt: "Everything you need to know about Supercharger stops, range planning, and keeping kids entertained on long Tesla journeys.",
      category: "Ownership",
      date: "March 12, 2025",
      href: "/ownership-tips"
    },
    {
      title: "Explaining Electric Cars to Kids: Fun Activities and Resources",
      excerpt: "Creative ways to teach your children about sustainable transportation and how electric vehicles work through hands-on activities.",
      category: "Education",
      date: "March 10, 2025",
      href: "/kid-education"
    }
  ];

  return (
    <>
      <SEOHead
        title="Tesla4Parents - Your Guide to Safe, Smart Tesla Family Ownership"
        description="Expert guidance for parents on Tesla safety features, family ownership tips, and sustainable EV education. Drive safer, greener, and smarter with your family."
        keywords="Tesla safety for kids 2025, family EV trends, Tesla Model Y child seats, Tesla parental controls, family electric vehicle"
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl lg:text-6xl font-bold tesla-gray leading-tight mb-6">
                Drive Safer, Greener, and 
                <span className="tesla-red"> Smarter</span> 
                with Tesla
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Expert guidance for parents on Tesla safety features, family ownership tips, and sustainable EV education. Make informed decisions for your family's future.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/safety-guides">
                  <Button className="bg-tesla-red text-white px-8 py-4 text-lg font-semibold hover:bg-red-700 transition-colors duration-200">
                    Start with Safety Guides
                  </Button>
                </Link>
                <Link href="/ownership-tips">
                  <Button variant="outline" className="border-2 border-tesla-red tesla-red px-8 py-4 text-lg font-semibold hover:bg-tesla-red hover:text-white transition-colors duration-200">
                    Explore Ownership Tips
                  </Button>
                </Link>
              </div>
              
              {/* Trust Indicators */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-4">Trusted by thousands of Tesla families</p>
                <div className="flex items-center justify-center lg:justify-start space-x-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold tesla-red">5,000+</div>
                    <div className="text-sm text-gray-600">Families Helped</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold tesla-red">200+</div>
                    <div className="text-sm text-gray-600">Safety Articles</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold tesla-red">4.9/5</div>
                    <div className="text-sm text-gray-600">Parent Rating</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="w-full h-[400px] bg-gradient-to-br from-tesla-red via-red-500 to-red-600 rounded-2xl shadow-2xl flex items-center justify-center relative overflow-hidden">
                {/* Tesla-style car silhouette */}
                <svg className="w-80 h-40 text-white opacity-20 absolute" viewBox="0 0 400 160" fill="currentColor">
                  <path d="M50 120 L70 80 L120 70 L280 70 L330 80 L350 120 L320 130 L300 125 L300 140 L280 145 L120 145 L100 140 L100 125 L80 130 Z"/>
                  <circle cx="120" cy="135" r="15"/>
                  <circle cx="280" cy="135" r="15"/>
                </svg>
                <div className="text-center z-10">
                  <h3 className="text-white text-2xl font-bold mb-2">Tesla Family Experience</h3>
                  <p className="text-white opacity-80">Safe • Smart • Sustainable</p>
                </div>
              </div>
              
              {/* Floating Feature Cards */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">5-Star Safety</div>
                    <div className="text-sm text-gray-600">NHTSA Rating</div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Zap className="w-5 h-5 electric-blue" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Zero Emissions</div>
                    <div className="text-sm text-gray-600">Clean Future</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Pillars Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold tesla-gray mb-4">
              Everything You Need to Know About Tesla Family Life
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From safety features to ownership tips, we've got comprehensive guides to help you make the most of your Tesla experience.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {contentPillars.map((pillar, index) => {
              const IconComponent = pillar.icon;
              return (
                <Card key={index} className="group relative bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-0">
                    <div className={`w-16 h-16 ${pillar.bgColor} rounded-2xl flex items-center justify-center mb-6`}>
                      <IconComponent className={`w-8 h-8 ${pillar.color}`} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{pillar.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {pillar.description}
                    </p>
                    
                    {/* Featured Topics */}
                    <div className="space-y-3 mb-6">
                      {pillar.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                          {feature}
                        </div>
                      ))}
                    </div>
                    
                    <Link href={pillar.href}>
                      <Button variant="ghost" className={`inline-flex items-center ${pillar.color} font-semibold hover:opacity-70 transition-opacity duration-200 p-0`}>
                        Explore {pillar.title}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Articles Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold tesla-gray mb-4">Latest Insights for Tesla Families</h2>
            <p className="text-xl text-gray-600">Stay updated with the latest Tesla features and family-focused content</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredArticles.map((article, index) => {
              // Create custom graphics for each article
              const getArticleGraphic = (category: string) => {
                if (category === 'Safety') {
                  return (
                    <div className="w-full h-48 bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center">
                      <Shield className="w-20 h-20 tesla-red" />
                    </div>
                  );
                } else if (category === 'Ownership') {
                  return (
                    <div className="w-full h-48 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                      <MapPin className="w-20 h-20 electric-blue" />
                    </div>
                  );
                } else {
                  return (
                    <div className="w-full h-48 bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
                      <BookOpen className="w-20 h-20 text-green-600" />
                    </div>
                  );
                }
              };

              return (
                <Card key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                  {getArticleGraphic(article.category)}
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2 text-sm text-gray-500 mb-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      article.category === 'Safety' ? 'bg-tesla-red text-white' :
                      article.category === 'Ownership' ? 'bg-electric-blue text-white' :
                      'bg-green-500 text-white'
                    }`}>
                      {article.category}
                    </span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 hover:tesla-red transition-colors duration-200">
                    <Link href={article.href}>
                      <a>{article.title}</a>
                    </Link>
                  </h3>
                    <p className="text-gray-600 leading-relaxed">{article.excerpt}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/trends-news">
              <Button className="bg-tesla-red text-white px-8 py-4 font-semibold hover:bg-red-700 transition-colors duration-200">
                View All Articles
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* New Features Highlight */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tesla-gray mb-12 text-center">Latest Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">💡</span>
                  </div>
                  <div>
                    <CardTitle className="text-xl tesla-gray">Tesla Tips & Tricks</CardTitle>
                    <p className="text-gray-600">New practical tips section</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Discover hidden features, money-saving strategies, and expert tips from Tesla families. 
                  From daily optimization to road trip hacks.
                </p>
                <Link href="/tesla-tips">
                  <Button className="bg-yellow-600 text-white hover:bg-yellow-700">
                    Explore Tips
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">❓</span>
                  </div>
                  <div>
                    <CardTitle className="text-xl tesla-gray">FAQ Section</CardTitle>
                    <p className="text-gray-600">Quick answers to common questions</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Get instant answers to frequently asked questions about Tesla safety, 
                  charging, features, and family-specific concerns.
                </p>
                <Link href="/faq">
                  <Button className="bg-blue-600 text-white hover:bg-blue-700">
                    Browse FAQ
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 lg:py-24 bg-tesla-gray">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl">
            <h2 className="text-3xl lg:text-4xl font-bold tesla-gray mb-4">
              Stay Updated with Tesla Family Tips
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Get weekly insights on Tesla safety features, ownership tips, and educational content delivered straight to your inbox. Join 10,000+ Tesla families.
            </p>
            
            {/* Newsletter Form */}
            <form className="max-w-md mx-auto" onSubmit={handleNewsletterSignup}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-6 py-4 text-lg"
                  required
                />
                <Button 
                  type="submit" 
                  disabled={isSubscribing}
                  className="bg-tesla-red text-white px-8 py-4 font-semibold hover:bg-red-700 transition-colors duration-200 whitespace-nowrap"
                >
                  {isSubscribing ? "Subscribing..." : "Subscribe"}
                </Button>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                No spam, unsubscribe anytime. We respect your privacy.
              </p>
            </form>
            
            {/* Social Proof */}
            <div className="flex items-center justify-center space-x-8 mt-8 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold tesla-red">10,000+</div>
                <div className="text-sm text-gray-600">Subscribers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold tesla-red">4.8/5</div>
                <div className="text-sm text-gray-600">Newsletter Rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold tesla-red">Weekly</div>
                <div className="text-sm text-gray-600">Updates</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
