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

        {/* Coming Soon Content */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tesla-gray mb-4">Comprehensive News Coverage Coming Soon</h2>
            <p className="text-lg text-gray-600 mb-8">
              We're developing a comprehensive news and trends section with daily updates, expert analysis, and family-focused insights.
            </p>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h3 className="text-xl font-semibold tesla-gray mb-4">What's Coming:</h3>
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <TrendingUp className="w-4 h-4 electric-blue mr-2" />
                    Daily News Updates
                  </div>
                  <div className="flex items-center text-gray-600">
                    <TrendingUp className="w-4 h-4 electric-blue mr-2" />
                    Expert Analysis & Commentary
                  </div>
                  <div className="flex items-center text-gray-600">
                    <TrendingUp className="w-4 h-4 electric-blue mr-2" />
                    Tesla Software Update Guides
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <TrendingUp className="w-4 h-4 electric-blue mr-2" />
                    Industry Trend Analysis
                  </div>
                  <div className="flex items-center text-gray-600">
                    <TrendingUp className="w-4 h-4 electric-blue mr-2" />
                    Family Impact Reports
                  </div>
                  <div className="flex items-center text-gray-600">
                    <TrendingUp className="w-4 h-4 electric-blue mr-2" />
                    Community News & Events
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
