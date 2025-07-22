import { useState } from "react";
import { Lightbulb, Clock, Heart, Star, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";

export default function TeslaTips() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Daily Use", "Road Trips", "Maintenance", "Hidden Features", "Money Saving"];

  const tips = [
    {
      category: "Daily Use",
      title: "Perfect Climate Control for Kids",
      content: "Set up climate keeper to maintain temperature when making quick stops with children in the car. Enable Joe Mode to reduce alert volumes during nap times. Use scheduled departure to pre-condition the car 15 minutes before school pickup.",
      timeToRead: "2 min read",
      helpful: 156,
      featured: true,
      icon: "🌡️"
    },
    {
      category: "Hidden Features",
      title: "Secret Tesla Easter Eggs Your Kids Will Love",
      content: "Access the Rainbow Road easter egg by typing 'ClimateKeeper' in the climate settings. Hold down the Tesla logo for 10 seconds to access the sketchpad. Use the steering wheel buttons to access the car's built-in games and entertainment features.",
      timeToRead: "3 min read",
      helpful: 234,
      featured: true,
      icon: "🎮"
    },
    {
      category: "Road Trips",
      title: "Family Road Trip Charging Strategy",
      content: "Arrive at Superchargers with 10-20% battery remaining for fastest charging speeds. Use charging time for meals and bathroom breaks. Download Netflix content before trips for entertainment during charging stops. Plan charging stops near playgrounds or family restaurants.",
      timeToRead: "4 min read",
      helpful: 189,
      featured: false,
      icon: "🚗"
    },
    {
      category: "Money Saving",
      title: "Maximize Your Tesla Tax Benefits",
      content: "Claim up to $7,500 federal tax credit for eligible new Tesla purchases. Take advantage of 30% federal tax credit for home charging equipment installation. Look into state and local utility rebates that can save $500-2,000 on charging setup costs.",
      timeToRead: "5 min read",
      helpful: 298,
      featured: true,
      icon: "💰"
    },
    {
      category: "Daily Use",
      title: "School Pickup Optimization",
      content: "Use scheduled departure to have your Tesla ready and climate-controlled for school pickup. Set up Easy Entry to automatically adjust seat and steering wheel positions. Enable PIN to Drive if you have teenage drivers in the family.",
      timeToRead: "3 min read",
      helpful: 167,
      featured: false,
      icon: "🏫"
    },
    {
      category: "Maintenance",
      title: "5-Minute Weekly Tesla Health Check",
      content: "Check tire pressure monthly using the touchscreen. Inspect charging port for debris. Clean cameras with microfiber cloth for optimal Autopilot performance. Check washer fluid levels and refill as needed. Rotate tires every 6,250 miles.",
      timeToRead: "4 min read",
      helpful: 145,
      featured: false,
      icon: "🔧"
    },
    {
      category: "Hidden Features",
      title: "Camping Mode for Family Adventures",
      content: "Activate Camp Mode to maintain airflow, temperature, and interior lighting while keeping the car 'on' overnight. Perfect for camping trips or waiting during kids' activities. Use outlets in the center console to power small devices. Set up trunk space as a comfortable waiting area.",
      timeToRead: "3 min read",
      helpful: 203,
      featured: false,
      icon: "🏕️"
    },
    {
      category: "Road Trips",
      title: "Supercharger Etiquette for Families",
      content: "Always move your car when charging is complete to be courteous to other families. Keep children close and supervised in charging areas. Use the Tesla app to check charger availability before arriving. Consider bringing snacks and entertainment for longer charging sessions.",
      timeToRead: "2 min read",
      helpful: 134,
      featured: false,
      icon: "⚡"
    },
    {
      category: "Money Saving",
      title: "Smart Charging Schedule for Lower Bills",
      content: "Set up time-of-use charging to take advantage of cheaper electricity rates (typically 11 PM - 6 AM). Use the scheduled charging feature to automatically start charging during off-peak hours. Consider enrolling in your utility's EV rate plan for additional savings.",
      timeToRead: "3 min read",
      helpful: 178,
      featured: false,
      icon: "🕐"
    },
    {
      category: "Daily Use",
      title: "Frunk Organization for Busy Families",
      content: "Use the frunk for storing emergency supplies, sports equipment, or groceries that need to stay cold. Install frunk organizers to maximize space. Keep a first aid kit and basic tools in the frunk. Perfect for wet or muddy items you don't want in the main cabin.",
      timeToRead: "2 min read",
      helpful: 156,
      featured: false,
      icon: "📦"
    }
  ];

  const filteredTips = tips.filter(tip => 
    selectedCategory === "All" || tip.category === selectedCategory
  );

  const featuredTips = tips.filter(tip => tip.featured);

  return (
    <>
      <SEOHead
        title="Tesla Family Tips & Tricks | Tesla4Parents"
        description="Discover practical Tesla tips and tricks for families, including hidden features, money-saving strategies, road trip advice, and daily use optimization."
        keywords="Tesla tips, Tesla tricks, Tesla family hacks, Tesla hidden features, Tesla money saving, Tesla optimization"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-yellow-50 to-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <Lightbulb className="w-16 h-16 text-yellow-600 mx-auto mb-6" />
              <h1 className="text-4xl lg:text-5xl font-bold tesla-gray mb-6">
                Tesla Tips & Tricks for Families
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Discover practical tips, hidden features, and expert advice to help your family 
                get the most out of Tesla ownership. From daily use optimization to road trip strategies.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Tips */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-8 text-center">Featured Tips</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {featuredTips.map((tip, index) => (
                <Card key={index} className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200 hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-2xl">{tip.icon}</span>
                      <Badge className="bg-yellow-600 text-white">Featured</Badge>
                    </div>
                    <CardTitle className="text-lg tesla-gray leading-tight">
                      {tip.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {tip.content}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-3 h-3" />
                        <span>{tip.timeToRead}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Heart className="w-3 h-3 text-red-500" />
                        <span>{tip.helpful}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className={`cursor-pointer transition-colors duration-200 ${
                    selectedCategory === category 
                      ? "bg-tesla-red hover:bg-red-700" 
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* All Tips */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-8">
              {selectedCategory === "All" ? "All Tips" : `${selectedCategory} Tips`}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {filteredTips.map((tip, index) => (
                <Card key={index} className="bg-white hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-xl">{tip.icon}</span>
                          <Badge variant="outline" className="text-xs">
                            {tip.category}
                          </Badge>
                          {tip.featured && (
                            <Badge className="bg-yellow-600 text-white text-xs">
                              Featured
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-xl tesla-gray leading-tight">
                          {tip.title}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {tip.content}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{tip.timeToRead}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className="w-3 h-3 text-red-500" />
                          <span>{tip.helpful} helpful</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="text-tesla-red hover:text-red-700">
                        Read More <ChevronRight className="w-3 h-3 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Submit Your Tip */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tesla-gray mb-4">Share Your Tesla Family Tip</h2>
            <p className="text-lg text-gray-600 mb-8">
              Have a great Tesla tip that has helped your family? Share it with our community!
            </p>
            <div className="bg-blue-50 p-8 rounded-2xl">
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <Star className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="font-semibold tesla-gray mb-2">Get Featured</h3>
                  <p className="text-sm text-gray-600">Great tips get featured on our homepage</p>
                </div>
                <div className="text-center">
                  <Heart className="w-8 h-8 text-red-500 mx-auto mb-3" />
                  <h3 className="font-semibold tesla-gray mb-2">Help Families</h3>
                  <p className="text-sm text-gray-600">Share knowledge with Tesla families worldwide</p>
                </div>
                <div className="text-center">
                  <Lightbulb className="w-8 h-8 text-yellow-600 mx-auto mb-3" />
                  <h3 className="font-semibold tesla-gray mb-2">Build Community</h3>
                  <p className="text-sm text-gray-600">Connect with other Tesla parents</p>
                </div>
              </div>
              <Button className="bg-tesla-red text-white hover:bg-red-700 px-8 py-3">
                Submit Your Tip
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}