import { BookOpen, Leaf, Gamepad2, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SEOHead from "@/components/SEOHead";

export default function KidEducation() {
  const educationAreas = [
    {
      icon: BookOpen,
      title: "How Electric Cars Work",
      description: "Fun, age-appropriate explanations of electric vehicle technology that kids can understand and enjoy.",
      features: ["Battery basics", "Electric motors", "Charging process", "Tesla features"]
    },
    {
      icon: Leaf,
      title: "Environmental Impact",
      description: "Teaching children about sustainability, clean energy, and how electric vehicles help protect our planet.",
      features: ["Clean energy", "Carbon footprint", "Renewable power", "Future impact"]
    },
    {
      icon: Gamepad2,
      title: "Interactive Activities",
      description: "Hands-on projects, games, and experiments that make learning about electric vehicles engaging and memorable.",
      features: ["Science experiments", "Building projects", "Educational games", "Creative activities"]
    },
    {
      icon: Award,
      title: "Achievement Programs",
      description: "Structured learning programs that reward children for learning about sustainable transportation.",
      features: ["Progress tracking", "Certificates", "Family challenges", "Learning rewards"]
    }
  ];

  const ageGroups = [
    {
      age: "Ages 4-7",
      title: "Little Explorers",
      activities: ["Picture books about electric cars", "Simple coloring activities", "Basic recycling games", "Electric vs gas car sorting"]
    },
    {
      age: "Ages 8-12",
      title: "Young Scientists",
      activities: ["Battery experiments", "Solar panel projects", "Environmental impact research", "Tesla feature exploration"]
    },
    {
      age: "Ages 13+",
      title: "Future Innovators",
      activities: ["Sustainability projects", "Technology research", "Career exploration", "Community impact initiatives"]
    }
  ];

  return (
    <>
      <SEOHead
        title="Tesla & EV Education for Kids | Tesla4Parents"
        description="Fun educational content to teach children about electric vehicles, sustainability, and clean energy technology through interactive activities and age-appropriate resources."
        keywords="electric car education for kids, Tesla education, sustainability for children, EV learning activities, environmental education"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-50 to-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <BookOpen className="w-16 h-16 text-green-600 mx-auto mb-6" />
              <h1 className="text-4xl lg:text-5xl font-bold tesla-gray mb-6">
                Tesla & EV Education for Kids
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Fun, educational content designed to teach children about electric vehicles, sustainability, 
                and the future of transportation through interactive activities and age-appropriate resources.
              </p>
            </div>
          </div>
        </section>

        {/* Education Areas Grid */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {educationAreas.map((area, index) => {
                const IconComponent = area.icon;
                return (
                  <Card key={index} className="bg-white hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                          <IconComponent className="w-6 h-6 text-green-600" />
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
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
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

        {/* Age Groups Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-12 text-center">Learning by Age Group</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {ageGroups.map((group, index) => (
                <Card key={index} className="bg-green-50 border-green-200">
                  <CardHeader>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-green-600">{group.age}</div>
                      <CardTitle className="text-xl tesla-gray mt-2">{group.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {group.activities.map((activity, activityIndex) => (
                        <div key={activityIndex} className="flex items-start text-sm text-gray-600">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                          {activity}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Fun Facts Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-8 text-center">Fun Tesla Facts for Kids</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold tesla-gray mb-3">⚡ Super Fast Charging</h3>
                <p className="text-sm text-gray-600">
                  Tesla Superchargers can add up to 200 miles of range in just 15 minutes - that's faster than most families can grab lunch!
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold tesla-gray mb-3">🌍 Zero Emissions</h3>
                <p className="text-sm text-gray-600">
                  Tesla cars produce zero tailpipe emissions, helping keep the air clean for families and wildlife.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold tesla-gray mb-3">🚀 Space Technology</h3>
                <p className="text-sm text-gray-600">
                  Tesla and SpaceX share technology - some Tesla parts have actually been to space!
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold tesla-gray mb-3">🎮 Built-in Games</h3>
                <p className="text-sm text-gray-600">
                  Tesla cars have built-in video games and entertainment to make charging stops fun for the whole family.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Coming Soon Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tesla-gray mb-4">Educational Resources Coming Soon</h2>
            <p className="text-lg text-gray-600 mb-8">
              We're developing comprehensive educational materials, interactive activities, and downloadable resources for children of all ages.
            </p>
            <div className="bg-green-50 p-8 rounded-2xl">
              <h3 className="text-xl font-semibold tesla-gray mb-4">What's Coming:</h3>
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <BookOpen className="w-4 h-4 text-green-600 mr-2" />
                    Downloadable Activity Sheets
                  </div>
                  <div className="flex items-center text-gray-600">
                    <BookOpen className="w-4 h-4 text-green-600 mr-2" />
                    Interactive Learning Games
                  </div>
                  <div className="flex items-center text-gray-600">
                    <BookOpen className="w-4 h-4 text-green-600 mr-2" />
                    Science Experiment Guides
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <BookOpen className="w-4 h-4 text-green-600 mr-2" />
                    Educational Video Series
                  </div>
                  <div className="flex items-center text-gray-600">
                    <BookOpen className="w-4 h-4 text-green-600 mr-2" />
                    Family Challenge Programs
                  </div>
                  <div className="flex items-center text-gray-600">
                    <BookOpen className="w-4 h-4 text-green-600 mr-2" />
                    Achievement Certificates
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
