import { Shield, AlertTriangle, Users, Settings } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SEOHead from "@/components/SEOHead";

export default function SafetyGuides() {
  const safetyFeatures = [
    {
      icon: AlertTriangle,
      title: "Child Left Alone Detection",
      description: "Learn how Tesla's advanced sensors monitor cabin temperature and detect when children are left in the vehicle.",
      features: ["Radar sensor technology", "Automatic climate control", "Emergency notifications", "Parental alerts"]
    },
    {
      icon: Users,
      title: "Teen Driver Controls",
      description: "Set speed limits, acceleration restrictions, and monitor driving behavior for young family members.",
      features: ["Speed limiting", "Acceleration control", "Driving reports", "Geofencing alerts"]
    },
    {
      icon: Settings,
      title: "Child Seat Compatibility",
      description: "Complete guide to installing and using child seats with Tesla's LATCH system and safety features.",
      features: ["LATCH installation", "Seat compatibility", "Safety inspections", "Age recommendations"]
    },
    {
      icon: Shield,
      title: "Advanced Safety Suite",
      description: "Understanding Tesla's comprehensive safety systems that protect your family on every journey.",
      features: ["Collision avoidance", "Emergency braking", "Blind spot monitoring", "Autopilot safety"]
    }
  ];

  return (
    <>
      <SEOHead
        title="Tesla Safety Guides for Families | Tesla4Parents"
        description="Comprehensive guides on Tesla's safety features for families, including child protection systems, teen driver controls, and child seat compatibility."
        keywords="Tesla safety for kids, Tesla child left alone detection, Tesla teen driver controls, Tesla child seat installation, family Tesla safety"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-red-50 to-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <Shield className="w-16 h-16 tesla-red mx-auto mb-6" />
              <h1 className="text-4xl lg:text-5xl font-bold tesla-gray mb-6">
                Tesla Safety Guides for Families
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Comprehensive guides on Tesla's advanced safety features designed to protect your family. 
                Learn about child protection systems, parental controls, and how to maximize safety for every family member.
              </p>
            </div>
          </div>
        </section>

        {/* Safety Features Grid */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {safetyFeatures.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <Card key={index} className="bg-white hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                          <IconComponent className="w-6 h-6 tesla-red" />
                        </div>
                        <CardTitle className="text-2xl tesla-gray">{feature.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {feature.description}
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {feature.features.map((item, itemIndex) => (
                          <div key={itemIndex} className="flex items-center text-sm text-gray-600">
                            <div className="w-2 h-2 bg-tesla-red rounded-full mr-2"></div>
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

        {/* Detailed Safety Content */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-12 text-center">Comprehensive Safety Guides</h2>
            
            {/* Child Left Alone Detection */}
            <div className="mb-16">
              <div className="bg-red-50 p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <AlertTriangle className="w-8 h-8 tesla-red mr-4" />
                  <h3 className="text-2xl font-bold tesla-gray">Child Left Alone Detection</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">How It Works</h4>
                    <ul className="space-y-3 text-gray-600">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-tesla-red rounded-full mt-2 mr-3"></div>
                        <span>Radar sensors continuously monitor cabin occupancy</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-tesla-red rounded-full mt-2 mr-3"></div>
                        <span>Temperature monitoring prevents dangerous heat levels</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-tesla-red rounded-full mt-2 mr-3"></div>
                        <span>Mobile app sends immediate alerts to parents</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-tesla-red rounded-full mt-2 mr-3"></div>
                        <span>Climate control automatically activates if needed</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Setup Instructions</h4>
                    <ol className="space-y-3 text-gray-600">
                      <li className="flex items-start">
                        <span className="bg-tesla-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">1</span>
                        <span>Go to Controls &gt; Safety &amp; Security in your Tesla</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-tesla-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">2</span>
                        <span>Enable "Cabin Overheat Protection"</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-tesla-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">3</span>
                        <span>Set temperature threshold (recommended: 105°F)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-tesla-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">4</span>
                        <span>Configure mobile notifications in Tesla app</span>
                      </li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>

            {/* Teen Driver Controls */}
            <div className="mb-16">
              <div className="bg-blue-50 p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <Users className="w-8 h-8 text-blue-600 mr-4" />
                  <h3 className="text-2xl font-bold tesla-gray">Teen Driver Controls</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Available Controls</h4>
                    <ul className="space-y-3 text-gray-600">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></div>
                        <span><strong>Speed Limiting:</strong> Set maximum speed (50-90 mph)</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></div>
                        <span><strong>Acceleration:</strong> Reduce from "Ludicrous" to "Chill" mode</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></div>
                        <span><strong>Audio Limits:</strong> Restrict volume to safe levels</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></div>
                        <span><strong>Autopilot:</strong> Disable advanced features if desired</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Monitoring Features</h4>
                    <ul className="space-y-3 text-gray-600">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></div>
                        <span>Weekly driving reports via mobile app</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></div>
                        <span>Speed violation alerts and notifications</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></div>
                        <span>Location tracking and geofencing options</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></div>
                        <span>Hard braking and acceleration warnings</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Child Seat Installation */}
            <div className="mb-16">
              <div className="bg-green-50 p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <Settings className="w-8 h-8 text-green-600 mr-4" />
                  <h3 className="text-2xl font-bold tesla-gray">Child Seat Installation Guide</h3>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Rear-Facing (0-2 years)</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Use center LATCH position when possible</li>
                      <li>• Ensure 45° recline angle</li>
                      <li>• Check for tight installation (≤1 inch movement)</li>
                      <li>• Disable front passenger airbag if using front seat</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Forward-Facing (2-4 years)</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Use top tether anchor in addition to LATCH</li>
                      <li>• Seat should be upright (not reclined)</li>
                      <li>• Harness straps at or above shoulders</li>
                      <li>• Chest clip at armpit level</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Booster Seats (4-8 years)</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Use vehicle seat belt, not LATCH</li>
                      <li>• Lap belt across hips, not stomach</li>
                      <li>• Shoulder belt across chest and shoulder</li>
                      <li>• Child's back against vehicle seat</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-white rounded-lg">
                  <h5 className="font-semibold tesla-gray mb-2">Tesla-Specific Tips:</h5>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Use seat memory to save child seat position settings</li>
                    <li>• Consider rear seat heaters for winter comfort</li>
                    <li>• Utilize rear entertainment screens for longer trips</li>
                    <li>• Check child safety locks are enabled on rear doors</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Emergency Procedures */}
            <div className="bg-red-50 p-8 rounded-2xl">
              <div className="flex items-center mb-6">
                <Shield className="w-8 h-8 tesla-red mr-4" />
                <h3 className="text-2xl font-bold tesla-gray">Emergency Procedures</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold tesla-gray mb-4">Power Loss Emergency</h4>
                  <ol className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="bg-tesla-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">1</span>
                      <span>Pull manual door release (located on door handles)</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-tesla-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">2</span>
                      <span>For rear doors: Look for manual release cables under seat cushions</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-tesla-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">3</span>
                      <span>Break rear windows if needed (keep emergency hammer accessible)</span>
                    </li>
                  </ol>
                </div>
                <div>
                  <h4 className="text-lg font-semibold tesla-gray mb-4">Water Emergency</h4>
                  <ol className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="bg-tesla-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">1</span>
                      <span>Stay calm - Tesla's sealed design provides time</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-tesla-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">2</span>
                      <span>Open windows immediately if power is available</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-tesla-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">3</span>
                      <span>Use manual door releases or break windows to escape</span>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
