import { Users, Target, Award, Heart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SEOHead from "@/components/SEOHead";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To equip parents with actionable insights, tools, and resources tailored to Tesla ownership, focusing on child safety features, practical family usage, and educational content."
    },
    {
      icon: Heart,
      title: "Family First",
      description: "Every piece of content is created with families in mind, ensuring safety, practicality, and joy in Tesla ownership experience."
    },
    {
      icon: Award,
      title: "Expert Guidance",
      description: "Unbiased, up-to-date information based on real parent experiences, Tesla innovations, and industry data from trusted sources."
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Building an inclusive community that supports sustainable mobility decisions and shares real family experiences."
    }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & Tesla Parent",
      description: "Mother of two with 5+ years of Tesla Model Y ownership experience. Former automotive safety engineer.",
      experience: "• 5 years Tesla ownership\n• Automotive safety background\n• Parent of 2 children (ages 8, 12)"
    },
    {
      name: "Mike Chen",
      role: "Technical Content Lead",
      description: "Father of three and Tesla enthusiast. Specializes in explaining complex EV technology in family-friendly terms.",
      experience: "• Tesla owner since 2018\n• EV technology expert\n• Parent of 3 children (ages 5, 10, 14)"
    },
    {
      name: "Dr. Emily Rodriguez",
      role: "Safety & Education Advisor",
      description: "Pediatric safety expert and Tesla family owner. Provides guidance on child safety features and educational content.",
      experience: "• Pediatric safety specialist\n• Tesla Model 3 & Y owner\n• Parent of 1 child (age 6)"
    }
  ];

  return (
    <>
      <SEOHead
        title="About Tesla4Parents - Our Mission and Team"
        description="Learn about Tesla4Parents' mission to help families navigate Tesla ownership safely and confidently. Meet our team of experienced Tesla parents and experts."
        keywords="Tesla4Parents about, Tesla family experts, Tesla parent community, EV family guidance team"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-gray-50 to-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl lg:text-5xl font-bold tesla-gray mb-6">
                About Tesla4Parents
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                We're a community of Tesla-owning parents dedicated to helping families navigate 
                the world of electric vehicles safely, confidently, and joyfully.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tesla-gray mb-6">Our Mission</h2>
              <div className="bg-red-50 p-8 rounded-2xl border border-red-100">
                <p className="text-lg text-gray-700 leading-relaxed">
                  Our mission is to equip parents with actionable insights, tools, and resources tailored to Tesla ownership, 
                  focusing on child safety features, practical family usage, educational content for kids, and emerging EV trends. 
                  We commit to delivering unbiased, up-to-date information based on real parent experiences, Tesla innovations, 
                  and industry data, while building an inclusive community that supports sustainable mobility decisions.
                </p>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-lg text-gray-600 leading-relaxed">
                Through high-quality content and interactive features, we help parents navigate the transition to EVs, 
                ensuring their families benefit from Tesla's advanced technology in a safe, cost-effective, and enjoyable way.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 lg:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-12 text-center">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <Card key={index} className="bg-white hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                          <IconComponent className="w-6 h-6 tesla-red" />
                        </div>
                        <CardTitle className="text-xl tesla-gray">{value.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 leading-relaxed">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-12 text-center">Meet Our Team</h2>
            <div className="grid lg:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <Card key={index} className="bg-gray-50 hover:shadow-lg transition-shadow duration-300">
                  <CardHeader className="text-center">
                    <div className="w-24 h-24 bg-tesla-red rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <CardTitle className="text-xl tesla-gray">{member.name}</CardTitle>
                    <p className="tesla-red font-medium">{member.role}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {member.description}
                    </p>
                    <div className="bg-white p-4 rounded-lg">
                      <h4 className="font-semibold text-gray-800 mb-2">Experience:</h4>
                      <div className="text-sm text-gray-600 whitespace-pre-line">
                        {member.experience}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Community Stats */}
        <section className="py-16 bg-tesla-gray text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-12 text-center">Our Growing Community</h2>
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold tesla-red mb-2">5,000+</div>
                <div className="text-gray-300">Families Helped</div>
              </div>
              <div>
                <div className="text-4xl font-bold tesla-red mb-2">200+</div>
                <div className="text-gray-300">Safety Articles</div>
              </div>
              <div>
                <div className="text-4xl font-bold tesla-red mb-2">10,000+</div>
                <div className="text-gray-300">Newsletter Subscribers</div>
              </div>
              <div>
                <div className="text-4xl font-bold tesla-red mb-2">4.9/5</div>
                <div className="text-gray-300">Average Rating</div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tesla-gray mb-4">Join Our Community</h2>
            <p className="text-lg text-gray-600 mb-8">
              Ready to connect with other Tesla families? Have questions or suggestions? We'd love to hear from you!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="bg-tesla-red text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-200 text-center"
              >
                Get in Touch
              </a>
              <a 
                href="/newsletter" 
                className="border-2 border-tesla-red tesla-red px-8 py-4 rounded-lg font-semibold hover:bg-tesla-red hover:text-white transition-colors duration-200 text-center"
              >
                Subscribe to Newsletter
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
