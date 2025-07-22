import { TrendingUp, Calendar, Tag, Shield, Zap, Users, Car, Brain, Heart, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import SEOHead from "@/components/SEOHead";

export default function TrendsNews() {
  const [selectedNews, setSelectedNews] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const handleNewsClick = (newsTitle: string) => {
    setSelectedNews(selectedNews === newsTitle ? null : newsTitle);
  };

  const handleTopicClick = (topicTitle: string) => {
    setSelectedTopic(selectedTopic === topicTitle ? null : topicTitle);
  };
  const breakingNews = [
    {
      title: "Tesla's Revolutionary Child Left Alone Detection Now Live",
      description: "Life-saving 4D radar technology detects unattended children and sends instant alerts to parents. Available in 2024+ Model 3, expanding to all radar-equipped Teslas.",
      category: "Safety",
      date: "January 2025",
      urgent: true,
      icon: Shield,
      details: "Uses advanced in-cabin radar to detect breathing and movement patterns. Flashes exterior lights, sounds alerts, and sends mobile app notifications. All data processed locally for privacy."
    },
    {
      title: "Grok AI Assistant Coming to Tesla Vehicles",
      description: "Tesla's biggest software update brings xAI's conversational AI with 'Hey, Grok' voice activation and multiple personality modes for family entertainment.",
      category: "Technology",
      date: "January 2025", 
      urgent: true,
      icon: Brain,
      details: "Available on AMD Ryzen-equipped vehicles with Premium Connectivity. Features Storyteller mode for kids and practical assistance for parents."
    }
  ];

  const trendingTopics = [
    {
      title: "Model Y 'Juniper' Refresh Now Delivering",
      description: "8-inch rear touchscreen for kids, ventilated seats, hands-free power boot, and 353 miles range. Starting deliveries in UK, global rollout June 2025.",
      category: "Vehicle Updates",
      trending: true,
      date: "May 2025",
      price: "Starting £60,990",
      icon: Car
    },
    {
      title: "Massive Supercharger Network Expansion",
      description: "Tesla adding 2,200+ new Supercharger stalls in Q1 2025 with $500M+ investment. V4 cabinets supporting 1.2MW charging and family amenities at rest stops.",
      category: "Infrastructure", 
      trending: true,
      date: "Q1 2025",
      icon: Zap,
      price: "70,000+ global Superchargers"
    },
    {
      title: "4D Radar Technology Revolution",
      description: "Tesla's advanced cabin radar enables precise occupant detection, dynamic airbag control, and vital sign monitoring for unprecedented family safety.",
      category: "Safety",
      trending: true,
      date: "2025",
      icon: Heart
    },
    {
      title: "Family EV Adoption Surge",
      description: "2024 saw 35% increase in family EV adoption. Tesla Model Y leads as top choice for families, with insurance costs now reduced to Group 36.",
      category: "Industry Trends",
      trending: false,
      date: "December 2024",
      icon: Users
    }
  ];

  const softwareUpdates = [
    {
      version: "2025.26",
      title: "Grok AI Assistant",
      features: [
        "Conversational AI with multiple personality modes",
        "'Hey, Grok' wake word activation",
        "Family-friendly Storyteller mode",
        "Enhanced voice interaction capabilities"
      ],
      status: "Rolling Out",
      requirements: "AMD Ryzen vehicles, Premium Connectivity"
    },
    {
      version: "2025.20",
      title: "Safety & Family Features",
      features: [
        "Wider backup camera view with toggle",
        "Enhanced side camera feeds for better visibility", 
        "Charge cable release via rear door handle",
        "Personal equalizer presets for family music"
      ],
      status: "Available Now",
      requirements: "All compatible vehicles"
    },
    {
      version: "2025.14.12",
      title: "Child Left Alone Detection",
      features: [
        "4D radar-based child detection",
        "Automatic exterior light flashing",
        "Mobile app emergency notifications",
        "Local data processing for privacy"
      ],
      status: "Available",
      requirements: "2024+ Model 3, expanding to other models"
    }
  ];

  const categories = [
    "All",
    "Vehicle Updates",
    "Safety",
    "Industry Trends",
    "Infrastructure",
    "Education",
    "Community"
  ];

  return (
    <>
      <SEOHead
        title="Tesla & EV Trends and News for Families | Tesla4Parents"
        description="Stay updated with the latest Tesla features, EV industry trends, and family-focused electric vehicle news and updates."
        keywords="Tesla news 2025, EV trends for families, Tesla updates, electric vehicle news, family EV trends"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-50 to-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <TrendingUp className="w-16 h-16 electric-blue mx-auto mb-6" />
              <h1 className="text-4xl lg:text-5xl font-bold tesla-gray mb-6">
                Tesla & EV Trends and News
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Stay updated with the latest Tesla features, EV industry trends, and family-focused news. 
                Get insights on new technologies, safety updates, and developments that matter to Tesla families.
              </p>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category, index) => (
                <Badge 
                  key={index}
                  variant={index === 0 ? "default" : "outline"}
                  className={`cursor-pointer transition-colors duration-200 ${
                    index === 0 
                      ? "bg-tesla-red hover:bg-red-700" 
                      : "hover:bg-gray-100"
                  }`}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Breaking News */}
        <section className="py-16 bg-red-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-8 text-center">🚨 Breaking Tesla Family News</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {breakingNews.map((news, index) => {
                const IconComponent = news.icon;
                return (
                  <Card key={index} className="bg-white border-red-200 hover:shadow-xl transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex items-start space-x-3">
                        <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-6 h-6 text-red-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Badge className="bg-red-600 text-white text-xs">
                              URGENT
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {news.category}
                            </Badge>
                          </div>
                          <CardTitle className="text-xl tesla-gray leading-tight">
                            {news.title}
                          </CardTitle>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {news.description}
                      </p>
                      <div className="bg-gray-50 p-4 rounded-lg mb-4">
                        <p className="text-sm text-gray-700">
                          <strong>Details:</strong> {news.details}
                        </p>
                      </div>
                      {selectedNews === news.title && (
                        <div className="bg-blue-50 p-4 rounded-lg mb-4 border-l-4 border-blue-500">
                          <h4 className="font-semibold text-blue-900 mb-2">How This Affects Your Family:</h4>
                          {news.title.includes("Child Left Alone") ? (
                            <div className="text-sm text-blue-800 space-y-2">
                              <p>• <strong>Peace of Mind:</strong> Never worry about accidentally leaving a child in the car again</p>
                              <p>• <strong>Automatic Alerts:</strong> Your phone will notify you immediately if the system detects a child</p>
                              <p>• <strong>Privacy Protected:</strong> All detection happens in your car - no data sent to Tesla</p>
                              <p>• <strong>Easy to Use:</strong> Feature is enabled by default, works automatically</p>
                              <p>• <strong>Life-Saving Technology:</strong> Addresses a critical safety issue that affects 38 children annually in the US</p>
                            </div>
                          ) : (
                            <div className="text-sm text-blue-800 space-y-2">
                              <p>• <strong>Family Entertainment:</strong> Keep kids engaged with AI stories during long drives</p>
                              <p>• <strong>Voice Activation:</strong> "Hey, Grok" makes it hands-free and safe while driving</p>
                              <p>• <strong>Educational Content:</strong> Ask Grok to explain science topics or tell educational stories</p>
                              <p>• <strong>Road Trip Companion:</strong> Get recommendations for family-friendly stops and activities</p>
                              <p>• <strong>Parental Control:</strong> Multiple personality modes ensure age-appropriate responses</p>
                            </div>
                          )}
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="w-4 h-4 mr-1" />
                          {news.date}
                        </div>
                        <Button 
                          size="sm" 
                          className="bg-tesla-red text-white hover:bg-red-700"
                          onClick={() => handleNewsClick(news.title)}
                        >
                          {selectedNews === news.title ? "Show Less" : "Learn More"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Latest Software Updates */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-8">Latest Software Updates</h2>
            <div className="grid gap-6">
              {softwareUpdates.map((update, index) => (
                <Card key={index} className="bg-gradient-to-r from-blue-50 to-white hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-2xl tesla-gray flex items-center space-x-3">
                          <span className="text-blue-600 font-mono">{update.version}</span>
                          <span>-</span>
                          <span>{update.title}</span>
                        </CardTitle>
                        <p className="text-gray-600 mt-2">{update.requirements}</p>
                      </div>
                      <Badge 
                        className={`${
                          update.status === "Rolling Out" ? "bg-yellow-500" : 
                          update.status === "Available Now" ? "bg-green-500" : "bg-blue-500"
                        } text-white`}
                      >
                        {update.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {update.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Trending Topics */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-8">Trending in Tesla Families</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {trendingTopics.map((topic, index) => {
                const IconComponent = topic.icon;
                return (
                  <Card key={index} className="bg-white hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Badge variant="outline" className="text-xs">
                              {topic.category}
                            </Badge>
                            {topic.trending && (
                              <Badge className="bg-tesla-red text-white text-xs">
                                🔥 Trending
                              </Badge>
                            )}
                          </div>
                          <CardTitle className="text-xl tesla-gray leading-tight">
                            {topic.title}
                          </CardTitle>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {topic.description}
                      </p>
                      {topic.price && (
                        <div className="bg-green-50 p-3 rounded-lg mb-4">
                          <p className="text-green-800 font-semibold">{topic.price}</p>
                        </div>
                      )}
                      {selectedTopic === topic.title && (
                        <div className="bg-blue-50 p-4 rounded-lg mb-4 border-l-4 border-blue-500">
                          <h4 className="font-semibold text-blue-900 mb-2">Family Impact & Benefits:</h4>
                          {topic.title.includes("Model Y") ? (
                            <div className="text-sm text-blue-800 space-y-2">
                              <p>• <strong>Enhanced Family Comfort:</strong> Ventilated seats keep everyone cool on summer trips</p>
                              <p>• <strong>Entertainment for Kids:</strong> 8-inch rear touchscreen with games and streaming</p>
                              <p>• <strong>Easier Loading:</strong> Hands-free power boot when carrying groceries or baby gear</p>
                              <p>• <strong>Longer Range:</strong> 353 miles means fewer charging stops on family road trips</p>
                              <p>• <strong>Delivery Timeline:</strong> UK deliveries started May 2025, global rollout June 2025</p>
                            </div>
                          ) : topic.title.includes("Supercharger") ? (
                            <div className="text-sm text-blue-800 space-y-2">
                              <p>• <strong>Faster Family Trips:</strong> V4 cabinets charge up to 1.2MW - 15 minute top-ups</p>
                              <p>• <strong>Better Amenities:</strong> More rest stops with clean restrooms and food options</p>
                              <p>• <strong>Reliable Network:</strong> 99.95% uptime means you can count on charging availability</p>
                              <p>• <strong>Growing Coverage:</strong> 2,200+ new stalls in Q1 2025 alone</p>
                              <p>• <strong>Open to All:</strong> Non-Tesla EVs now welcome with adapters</p>
                            </div>
                          ) : topic.title.includes("4D Radar") ? (
                            <div className="text-sm text-blue-800 space-y-2">
                              <p>• <strong>Child Safety:</strong> Detects unattended children and alerts parents immediately</p>
                              <p>• <strong>Improved Airbags:</strong> Dynamic control based on passenger size and position</p>
                              <p>• <strong>Health Monitoring:</strong> Can detect breathing and heart rate patterns</p>
                              <p>• <strong>Emergency Response:</strong> Faster emergency services response with vital data</p>
                              <p>• <strong>Privacy First:</strong> All processing happens in your vehicle, not in the cloud</p>
                            </div>
                          ) : (
                            <div className="text-sm text-blue-800 space-y-2">
                              <p>• <strong>Cost Savings:</strong> Average family saves $3,500-5,000 annually vs gas vehicles</p>
                              <p>• <strong>Tax Benefits:</strong> Federal EV tax credits extended through 2032</p>
                              <p>• <strong>Insurance Savings:</strong> Many insurers offering EV discounts</p>
                              <p>• <strong>Maintenance Benefits:</strong> $1,700/year less maintenance than gas cars</p>
                              <p>• <strong>Environmental Impact:</strong> Teaching kids about sustainable transportation</p>
                            </div>
                          )}
                          <div className="mt-3 pt-3 border-t border-blue-200">
                            <a 
                              href="#" 
                              className="text-blue-700 hover:text-blue-900 text-sm font-medium flex items-center"
                            >
                              Learn more about this topic <ExternalLink className="w-3 h-3 ml-1" />
                            </a>
                          </div>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="w-4 h-4 mr-1" />
                          {topic.date}
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-tesla-red border-tesla-red hover:bg-tesla-red hover:text-white"
                          onClick={() => handleTopicClick(topic.title)}
                        >
                          {selectedTopic === topic.title ? "Show Less" : "Read More →"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Newsletter Integration */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tesla-gray mb-4">Never Miss an Update</h2>
            <p className="text-lg text-gray-600 mb-8">
              Subscribe to our newsletter to get the latest Tesla and EV news delivered to your inbox weekly.
            </p>
            <div className="bg-blue-50 p-8 rounded-2xl">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <TrendingUp className="w-8 h-8 electric-blue mx-auto mb-3" />
                  <h3 className="font-semibold tesla-gray mb-2">Weekly Trends</h3>
                  <p className="text-sm text-gray-600">Latest industry developments and Tesla updates</p>
                </div>
                <div className="text-center">
                  <Tag className="w-8 h-8 electric-blue mx-auto mb-3" />
                  <h3 className="font-semibold tesla-gray mb-2">Family Focus</h3>
                  <p className="text-sm text-gray-600">News curated specifically for Tesla families</p>
                </div>
                <div className="text-center">
                  <Calendar className="w-8 h-8 electric-blue mx-auto mb-3" />
                  <h3 className="font-semibold tesla-gray mb-2">Early Access</h3>
                  <p className="text-sm text-gray-600">Be first to know about new features and guides</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Content Sections */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-12 text-center">In-Depth Tesla & EV Insights</h2>
            
            {/* Current Tesla Trends */}
            <div className="mb-16">
              <div className="bg-blue-50 p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <TrendingUp className="w-8 h-8 text-blue-600 mr-4" />
                  <h3 className="text-2xl font-bold tesla-gray">2025 Tesla Developments for Families</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Model Y Juniper Refresh</h4>
                    <div className="bg-white p-6 rounded-lg">
                      <ul className="text-sm text-gray-600 space-y-3">
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></div>
                          <span><strong>Enhanced Cargo Space:</strong> 15% more rear storage capacity for family trips</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></div>
                          <span><strong>Improved Child Safety:</strong> New rear door safety locks and enhanced LATCH system</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></div>
                          <span><strong>Rear Entertainment:</strong> Built-in screens for backseat passengers</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></div>
                          <span><strong>Extended Range:</strong> Up to 320 miles range for family road trips</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">FSD (Full Self-Driving) Family Features</h4>
                    <div className="bg-white p-6 rounded-lg">
                      <ul className="text-sm text-gray-600 space-y-3">
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></div>
                          <span><strong>School Zone Recognition:</strong> Automatic speed reduction near schools</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></div>
                          <span><strong>Enhanced Child Detection:</strong> Improved pedestrian safety for children</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></div>
                          <span><strong>Parking Lot Assistance:</strong> Better navigation in crowded family destinations</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></div>
                          <span><strong>Emergency Response:</strong> Automatic emergency services contact if needed</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* EV Industry Trends */}
            <div className="mb-16">
              <div className="bg-green-50 p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <Calendar className="w-8 h-8 text-green-600 mr-4" />
                  <h3 className="text-2xl font-bold tesla-gray">2025 EV Industry Trends Affecting Families</h3>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-lg">
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Charging Infrastructure</h4>
                    <div className="text-sm text-gray-600 space-y-2">
                      <div>
                        <strong>Supercharger Expansion:</strong> 50% more family-friendly locations with amenities
                      </div>
                      <div>
                        <strong>Destination Charging:</strong> Hotels and attractions adding Tesla chargers
                      </div>
                      <div>
                        <strong>V4 Superchargers:</strong> Faster charging (up to 350kW) means shorter stops
                      </div>
                      <div>
                        <strong>Payment Integration:</strong> Simplified billing through Tesla app
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-lg">
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Family Cost Benefits</h4>
                    <div className="text-sm text-gray-600 space-y-2">
                      <div>
                        <strong>Federal Tax Credits:</strong> Extended incentives through 2032
                      </div>
                      <div>
                        <strong>Lower Insurance:</strong> Many insurers offering EV discounts
                      </div>
                      <div>
                        <strong>Maintenance Savings:</strong> Average $1,700/year less than gas cars
                      </div>
                      <div>
                        <strong>Utility Programs:</strong> Time-of-use rates reducing charging costs
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-lg">
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Safety Advancements</h4>
                    <div className="text-sm text-gray-600 space-y-2">
                      <div>
                        <strong>5-Star Safety:</strong> All Tesla models maintain top ratings
                      </div>
                      <div>
                        <strong>Cabin Overheat Protection:</strong> Enhanced child safety features
                      </div>
                      <div>
                        <strong>Collision Avoidance:</strong> Improved AI for family scenarios
                      </div>
                      <div>
                        <strong>Emergency Response:</strong> Faster first responder access to vehicles
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Software Updates Impact */}
            <div className="mb-16">
              <div className="bg-purple-50 p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <Tag className="w-8 h-8 text-purple-600 mr-4" />
                  <h3 className="text-2xl font-bold tesla-gray">Recent Software Updates for Families</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Entertainment & Comfort</h4>
                    <div className="bg-white p-6 rounded-lg">
                      <ul className="text-sm text-gray-600 space-y-3">
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                          <span><strong>Disney+ Integration:</strong> Stream family content during charging</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                          <span><strong>Improved Games:</strong> More multiplayer options for family fun</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                          <span><strong>Joe Mode Plus:</strong> Even quieter operation for sleeping children</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                          <span><strong>Climate Scheduling:</strong> Pre-condition for school pickup times</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Safety & Navigation</h4>
                    <div className="bg-white p-6 rounded-lg">
                      <ul className="text-sm text-gray-600 space-y-3">
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                          <span><strong>Enhanced Sentry Mode:</strong> Better security in family parking areas</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                          <span><strong>Traffic Light Recognition:</strong> Improved stop detection in school zones</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                          <span><strong>Pin to Drive:</strong> Prevent unauthorized use by older children</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                          <span><strong>Trip Planning:</strong> Better family destination integration</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* What to Watch */}
            <div className="bg-yellow-50 p-8 rounded-2xl">
              <div className="flex items-center mb-6">
                <TrendingUp className="w-8 h-8 text-yellow-600 mr-4" />
                <h3 className="text-2xl font-bold tesla-gray">What to Watch in 2025</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold tesla-gray mb-4">Upcoming Tesla Features</h4>
                  <div className="bg-white p-6 rounded-lg">
                    <ul className="text-sm text-gray-600 space-y-3">
                      <li>
                        <strong>Robotaxi Network Launch:</strong> Potential for family ride-sharing services
                      </li>
                      <li>
                        <strong>Model 2 Announcement:</strong> More affordable family EV option
                      </li>
                      <li>
                        <strong>Cybertruck Delivery:</strong> Family-sized electric pickup truck
                      </li>
                      <li>
                        <strong>Home Energy Integration:</strong> Vehicle-to-home power backup
                      </li>
                    </ul>
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold tesla-gray mb-4">Industry Developments</h4>
                  <div className="bg-white p-6 rounded-lg">
                    <ul className="text-sm text-gray-600 space-y-3">
                      <li>
                        <strong>NACS Adoption:</strong> More EVs using Tesla charging standard
                      </li>
                      <li>
                        <strong>Battery Technology:</strong> Longer range, faster charging coming
                      </li>
                      <li>
                        <strong>Autonomous Regulations:</strong> New rules for self-driving features
                      </li>
                      <li>
                        <strong>Green Energy Grid:</strong> Cleaner electricity for EV charging
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
