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

        {/* Detailed Ownership Content */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-12 text-center">Comprehensive Ownership Guides</h2>
            
            {/* Road Trip Planning */}
            <div className="mb-16">
              <div className="bg-blue-50 p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <MapPin className="w-8 h-8 electric-blue mr-4" />
                  <h3 className="text-2xl font-bold tesla-gray">Family Road Trip Planning</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Pre-Trip Planning</h4>
                    <ul className="space-y-3 text-gray-600">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-electric-blue rounded-full mt-2 mr-3"></div>
                        <span><strong>Route Planning:</strong> Use Tesla's built-in trip planner or PlugShare app for Supercharger locations</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-electric-blue rounded-full mt-2 mr-3"></div>
                        <span><strong>Backup Charging:</strong> Identify alternative charging stations (Electrify America, EVgo) along your route</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-electric-blue rounded-full mt-2 mr-3"></div>
                        <span><strong>Weather Planning:</strong> Cold weather reduces range by 20-40%, plan extra charging stops</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-electric-blue rounded-full mt-2 mr-3"></div>
                        <span><strong>Entertainment Prep:</strong> Download content to devices, bring USB drives for Tesla's entertainment system</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">During the Trip</h4>
                    <ul className="space-y-3 text-gray-600">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-electric-blue rounded-full mt-2 mr-3"></div>
                        <span><strong>Charging Strategy:</strong> Arrive at Superchargers with 10-20% battery, charge to 80% for optimal speed</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-electric-blue rounded-full mt-2 mr-3"></div>
                        <span><strong>Kid Activities:</strong> Use charging time for meals, playgrounds, or rest breaks</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-electric-blue rounded-full mt-2 mr-3"></div>
                        <span><strong>Climate Control:</strong> Pre-condition while plugged in to save battery for driving</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-electric-blue rounded-full mt-2 mr-3"></div>
                        <span><strong>Emergency Kit:</strong> Carry portable charger adapters and emergency contact information</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-white rounded-lg">
                  <h5 className="font-semibold tesla-gray mb-2">Road Trip Essentials Checklist:</h5>
                  <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
                    <div>
                      <div className="font-medium mb-2">Technology</div>
                      <ul className="space-y-1">
                        <li>• USB charging cables</li>
                        <li>• Portable device chargers</li>
                        <li>• Downloaded entertainment content</li>
                        <li>• Mobile hotspot backup</li>
                      </ul>
                    </div>
                    <div>
                      <div className="font-medium mb-2">Comfort Items</div>
                      <ul className="space-y-1">
                        <li>• Travel pillows</li>
                        <li>• Blankets for charging stops</li>
                        <li>• Snacks and water</li>
                        <li>• First aid kit</li>
                      </ul>
                    </div>
                    <div>
                      <div className="font-medium mb-2">Tesla-Specific</div>
                      <ul className="space-y-1">
                        <li>• Adapter collection (J1772, CHAdeMO)</li>
                        <li>• Mobile connector (if needed)</li>
                        <li>• Tesla service contact info</li>
                        <li>• Backup payment method for charging</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Home Charging Setup */}
            <div className="mb-16">
              <div className="bg-green-50 p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <Settings className="w-8 h-8 text-green-600 mr-4" />
                  <h3 className="text-2xl font-bold tesla-gray">Home Charging Setup Guide</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Charger Options</h4>
                    <div className="space-y-4">
                      <div className="bg-white p-4 rounded-lg">
                        <h5 className="font-semibold text-green-600 mb-2">Wall Connector (Recommended)</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Up to 48A charging (44 miles/hour)</li>
                          <li>• Hardwired installation required</li>
                          <li>• WiFi connectivity for scheduling</li>
                          <li>• Load sharing with multiple vehicles</li>
                          <li>• Cost: $400-500 + installation</li>
                        </ul>
                      </div>
                      <div className="bg-white p-4 rounded-lg">
                        <h5 className="font-semibold text-green-600 mb-2">Mobile Connector</h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• NEMA 14-50 outlet: 32A (30 miles/hour)</li>
                          <li>• Standard 120V: 5A (3 miles/hour)</li>
                          <li>• Portable, no hardwiring needed</li>
                          <li>• Good for backup or temporary use</li>
                          <li>• Cost: $200-250 + outlet installation</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Installation Process</h4>
                    <ol className="space-y-3 text-gray-600">
                      <li className="flex items-start">
                        <span className="bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">1</span>
                        <span><strong>Electrical Assessment:</strong> Have electrician assess your panel capacity (240V, 60A recommended)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">2</span>
                        <span><strong>Permits:</strong> Obtain local permits (electrician usually handles this)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">3</span>
                        <span><strong>Installation:</strong> Run dedicated circuit from panel to garage/parking area</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">4</span>
                        <span><strong>Inspection:</strong> Local authority inspects work for safety compliance</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">5</span>
                        <span><strong>Setup:</strong> Connect charger, configure in Tesla app with charging schedule</span>
                      </li>
                    </ol>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-white rounded-lg">
                  <h5 className="font-semibold tesla-gray mb-2">Smart Charging Tips:</h5>
                  <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div>
                      <ul className="space-y-1">
                        <li>• Schedule charging during off-peak hours for lower electricity rates</li>
                        <li>• Set charge limit to 80% for daily use, 100% for trips</li>
                        <li>• Use scheduled departure to pre-condition while plugged in</li>
                      </ul>
                    </div>
                    <div>
                      <ul className="space-y-1">
                        <li>• Install charger near your electrical panel to reduce wire costs</li>
                        <li>• Consider 240V outlet in driveway for guest EV charging</li>
                        <li>• Keep mobile connector as backup for power outages</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Cost Analysis */}
            <div className="mb-16">
              <div className="bg-yellow-50 p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <DollarSign className="w-8 h-8 text-yellow-600 mr-4" />
                  <h3 className="text-2xl font-bold tesla-gray">Tesla Family Cost Analysis</h3>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-lg">
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Fuel Savings</h4>
                    <div className="space-y-3 text-sm text-gray-600">
                      <div>
                        <div className="font-medium">Average Family (15,000 miles/year)</div>
                        <div>Gas Car (25 MPG): $2,400/year at $4/gallon</div>
                        <div>Tesla: $600/year at $0.12/kWh</div>
                        <div className="font-semibold text-green-600">Annual Savings: $1,800</div>
                      </div>
                      <div className="pt-2 border-t">
                        <div className="font-medium">Long-Distance Family (25,000 miles/year)</div>
                        <div>Gas Car: $4,000/year</div>
                        <div>Tesla: $1,000/year</div>
                        <div className="font-semibold text-green-600">Annual Savings: $3,000</div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-lg">
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Maintenance Savings</h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>
                        <div className="font-medium">No longer needed:</div>
                        <ul className="space-y-1 mt-2">
                          <li>• Oil changes: $600/year</li>
                          <li>• Brake service: $400/year</li>
                          <li>• Transmission service: $300/year</li>
                          <li>• Spark plugs, filters: $200/year</li>
                          <li>• Exhaust system: $200/year</li>
                        </ul>
                        <div className="font-semibold text-green-600 mt-2">Annual Savings: $1,700</div>
                      </div>
                      <div className="pt-2 border-t">
                        <div className="font-medium">Tesla maintenance:</div>
                        <ul className="space-y-1 mt-1">
                          <li>• Tire rotation: $100/year</li>
                          <li>• Cabin filter: $50/year</li>
                          <li>• Brake fluid (2 years): $150</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-lg">
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Tax Incentives</h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>
                        <div className="font-medium">Federal Tax Credit</div>
                        <div>Up to $7,500 for eligible Tesla models</div>
                        <div className="text-xs text-gray-500">Check current eligibility</div>
                      </div>
                      <div className="pt-2 border-t">
                        <div className="font-medium">State/Local Incentives</div>
                        <ul className="space-y-1">
                          <li>• State rebates: $0-5,000</li>
                          <li>• HOV lane access</li>
                          <li>• Reduced registration fees</li>
                          <li>• Free municipal parking</li>
                        </ul>
                      </div>
                      <div className="pt-2 border-t">
                        <div className="font-medium">Home Charging Incentives</div>
                        <ul className="space-y-1">
                          <li>• 30% federal tax credit on charger</li>
                          <li>• Utility rebates: $500-2,000</li>
                          <li>• Time-of-use electricity rates</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-white rounded-lg">
                  <div className="text-center">
                    <h5 className="font-semibold tesla-gray mb-2">Total Family Savings Estimate</h5>
                    <div className="text-2xl font-bold text-green-600">$3,500 - $5,000 per year</div>
                    <div className="text-sm text-gray-600 mt-1">Fuel + Maintenance savings for average family driving</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Daily Use Optimization */}
            <div className="bg-purple-50 p-8 rounded-2xl">
              <div className="flex items-center mb-6">
                <Car className="w-8 h-8 text-purple-600 mr-4" />
                <h3 className="text-2xl font-bold tesla-gray">Daily Family Use Optimization</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold tesla-gray mb-4">Morning Routine</h4>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                      <span><strong>Scheduled Departure:</strong> Set departure time for automatic preconditioning and charging completion</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                      <span><strong>Climate Presets:</strong> Save family-friendly temperature settings for quick selection</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                      <span><strong>Driver Profiles:</strong> Set up profiles for different family members with seat, mirror, and climate preferences</span>
                    </li>
                  </ul>
                  <h4 className="text-lg font-semibold tesla-gray mb-4 mt-6">School Pick-up Optimization</h4>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                      <span><strong>Joe Mode:</strong> Enable quiet operation for sleeping babies or nap time</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                      <span><strong>Camp Mode:</strong> Keep climate running during after-school activities</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                      <span><strong>Sentry Mode:</strong> Monitor vehicle in school parking areas</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold tesla-gray mb-4">Entertainment &amp; Comfort</h4>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                      <span><strong>Netflix/YouTube:</strong> Stream content during charging or waiting periods</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                      <span><strong>Games:</strong> Beach Buggy Racing and other games for family fun</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                      <span><strong>Music:</strong> Spotify, TuneIn, and USB music for personalized playlists</span>
                    </li>
                  </ul>
                  <h4 className="text-lg font-semibold tesla-gray mb-4 mt-6">Cargo &amp; Storage</h4>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                      <span><strong>Frunk Usage:</strong> Store school bags, sports equipment, or groceries</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                      <span><strong>Under-floor Storage:</strong> Keep emergency supplies and cleaning materials</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3"></div>
                      <span><strong>Seat Folding:</strong> Configure for large item transport or extra passenger space</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
