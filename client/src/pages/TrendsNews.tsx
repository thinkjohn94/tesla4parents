import { TrendingUp, Calendar, Tag } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SEOHead from "@/components/SEOHead";

export default function TrendsNews() {
  const trendingTopics = [
    {
      title: "2025 Tesla Model Y Juniper Updates",
      description: "Enhanced family cargo space and new safety features coming to the Model Y",
      category: "Vehicle Updates",
      trending: true
    },
    {
      title: "EV Adoption Rates in Family Households",
      description: "Latest statistics show 35% increase in family EV adoption in 2024",
      category: "Industry Trends",
      trending: true
    },
    {
      title: "New Supercharger Family Amenities",
      description: "Tesla expanding family-friendly features at charging locations",
      category: "Infrastructure",
      trending: false
    },
    {
      title: "Updated Child Safety Regulations",
      description: "New 2025 regulations for child restraint systems in electric vehicles",
      category: "Safety",
      trending: false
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

        {/* Trending Topics */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-8">Trending Topics</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {trendingTopics.map((topic, index) => (
                <Card key={index} className="bg-white hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant="outline" className="text-xs">
                            {topic.category}
                          </Badge>
                          {topic.trending && (
                            <Badge className="bg-tesla-red text-white text-xs">
                              Trending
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
                    <p className="text-gray-600 leading-relaxed">
                      {topic.description}
                    </p>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-1" />
                        Coming Soon
                      </div>
                      <button className="text-tesla-red text-sm font-medium hover:underline">
                        Read More →
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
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
