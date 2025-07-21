import { Car, MapPin, DollarSign, Settings } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SEOHead from "@/components/SEOHead";

export default function OwnershipTips() {
  const ownershipAreas = [
    {
      icon: MapPin,
      title: "Family Road Trip Planning",
      description: "Master the art of Tesla family road trips with comprehensive route planning, Supercharger strategies, and entertainment tips.",
      features: ["Supercharger mapping", "Range calculation", "Kid entertainment", "Emergency planning"]
    },
    {
      icon: Settings,
      title: "Home Charging Setup",
      description: "Everything you need to know about setting up home charging for convenient, cost-effective family Tesla ownership.",
      features: ["Charger installation", "Electrical requirements", "Charging schedules", "Cost optimization"]
    },
    {
      icon: DollarSign,
      title: "Cost Savings Calculator",
      description: "Understand the real financial benefits of Tesla ownership for families, including fuel savings and maintenance costs.",
      features: ["Fuel cost comparison", "Maintenance savings", "Tax incentives", "Insurance considerations"]
    },
    {
      icon: Car,
      title: "Daily Family Use",
      description: "Optimize your Tesla for daily family activities, from school runs to weekend adventures.",
      features: ["Preconditioning tips", "Cargo optimization", "Climate control", "Joe Mode settings"]
    }
  ];

  return (
    <>
      <SEOHead
        title="Tesla Ownership Tips for Families | Tesla4Parents"
        description="Practical advice for Tesla family ownership, including road trip planning, home charging setup, cost savings, and daily use optimization."
        keywords="Tesla family ownership, Tesla road trip planning, Tesla home charging, Tesla cost savings, family Tesla tips"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-50 to-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <Car className="w-16 h-16 electric-blue mx-auto mb-6" />
              <h1 className="text-4xl lg:text-5xl font-bold tesla-gray mb-6">
                Tesla Ownership Tips for Families
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Practical advice for integrating Tesla into your family life. From road trip planning to daily use optimization, 
                learn how to get the most out of your Tesla ownership experience.
              </p>
            </div>
          </div>
        </section>

        {/* Ownership Areas Grid */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {ownershipAreas.map((area, index) => {
                const IconComponent = area.icon;
                return (
                  <Card key={index} className="bg-white hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                          <IconComponent className="w-6 h-6 electric-blue" />
                        </div>
                        <CardTitle className="text-2xl tesla-gray">{area.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {area.description}
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {area.features.map((item, itemIndex) => (
                          <div key={itemIndex} className="flex items-center text-sm text-gray-600">
                            <div className="w-2 h-2 bg-electric-blue rounded-full mr-2"></div>
                            {item}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quick Tips Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-8 text-center">Quick Family Tips</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold tesla-gray mb-3">Joe Mode</h3>
                <p className="text-sm text-gray-600">
                  Enable Joe Mode to reduce volume of alerts and sounds when kids are sleeping in the car.
                </p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold tesla-gray mb-3">Preconditioning</h3>
                <p className="text-sm text-gray-600">
                  Schedule preconditioning for school pickup times to ensure comfort and optimal battery performance.
                </p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold tesla-gray mb-3">Entertainment</h3>
                <p className="text-sm text-gray-600">
                  Use Netflix and games during charging stops to keep kids entertained on long trips.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Coming Soon Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tesla-gray mb-4">Comprehensive Guides Coming Soon</h2>
            <p className="text-lg text-gray-600 mb-8">
              We're developing detailed guides, calculators, and interactive tools to help you maximize your Tesla family experience.
            </p>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h3 className="text-xl font-semibold tesla-gray mb-4">Coming Features:</h3>
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <Car className="w-4 h-4 electric-blue mr-2" />
                    Interactive Road Trip Planner
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Car className="w-4 h-4 electric-blue mr-2" />
                    Cost Savings Calculator
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Car className="w-4 h-4 electric-blue mr-2" />
                    Home Charging Guide
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <Car className="w-4 h-4 electric-blue mr-2" />
                    Maintenance Schedules
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Car className="w-4 h-4 electric-blue mr-2" />
                    Insurance Comparison Tools
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Car className="w-4 h-4 electric-blue mr-2" />
                    Family Activity Ideas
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
