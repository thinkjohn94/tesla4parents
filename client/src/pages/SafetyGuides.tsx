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

        {/* Coming Soon Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tesla-gray mb-4">Detailed Guides Coming Soon</h2>
            <p className="text-lg text-gray-600 mb-8">
              We're working on comprehensive, step-by-step guides for each safety feature. 
              Subscribe to our newsletter to be notified when new content becomes available.
            </p>
            <div className="bg-gray-50 p-8 rounded-2xl">
              <h3 className="text-xl font-semibold tesla-gray mb-4">What's Coming:</h3>
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <Shield className="w-4 h-4 tesla-red mr-2" />
                    Child Left Alone Detection Setup Guide
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Shield className="w-4 h-4 tesla-red mr-2" />
                    Teen Driver Controls Configuration
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Shield className="w-4 h-4 tesla-red mr-2" />
                    Child Seat Installation Videos
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <Shield className="w-4 h-4 tesla-red mr-2" />
                    Safety Feature Updates & Reviews
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Shield className="w-4 h-4 tesla-red mr-2" />
                    Emergency Response Procedures
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Shield className="w-4 h-4 tesla-red mr-2" />
                    Family Safety Checklists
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
