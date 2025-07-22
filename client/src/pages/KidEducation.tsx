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

        {/* Hands-On Activities */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-12 text-center">Hands-On Learning Activities</h2>
            
            {/* Simple Science Experiments */}
            <div className="mb-16">
              <div className="bg-blue-50 p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <Gamepad2 className="w-8 h-8 text-blue-600 mr-4" />
                  <h3 className="text-2xl font-bold tesla-gray">Simple Science Experiments</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Battery Power Demonstration</h4>
                    <div className="bg-white p-6 rounded-lg">
                      <h5 className="font-semibold text-blue-600 mb-3">Materials Needed:</h5>
                      <ul className="text-sm text-gray-600 space-y-1 mb-4">
                        <li>• 4 AA batteries</li>
                        <li>• Small LED light or flashlight</li>
                        <li>• Aluminum foil</li>
                        <li>• Small toy car or motor</li>
                      </ul>
                      <h5 className="font-semibold text-blue-600 mb-3">Steps:</h5>
                      <ol className="text-sm text-gray-600 space-y-2">
                        <li>1. Connect batteries in series using foil</li>
                        <li>2. Show how more batteries = more power</li>
                        <li>3. Explain this is like Tesla's big battery pack</li>
                        <li>4. Demonstrate how electric motors work</li>
                      </ol>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold tesla-gray mb-4">Solar Charging Demo</h4>
                    <div className="bg-white p-6 rounded-lg">
                      <h5 className="font-semibold text-blue-600 mb-3">Materials Needed:</h5>
                      <ul className="text-sm text-gray-600 space-y-1 mb-4">
                        <li>• Small solar panel kit</li>
                        <li>• Rechargeable AA batteries</li>
                        <li>• Small fan or LED</li>
                        <li>• Cardboard for shade testing</li>
                      </ul>
                      <h5 className="font-semibold text-blue-600 mb-3">Steps:</h5>
                      <ol className="text-sm text-gray-600 space-y-2">
                        <li>1. Set up solar panel in sunlight</li>
                        <li>2. Show how it charges batteries</li>
                        <li>3. Test with and without shade</li>
                        <li>4. Explain how Tesla uses solar energy</li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Family Discussion Topics */}
            <div className="bg-yellow-50 p-8 rounded-2xl">
              <div className="flex items-center mb-6">
                <Leaf className="w-8 h-8 text-yellow-600 mr-4" />
                <h3 className="text-2xl font-bold tesla-gray">Family Discussion Topics</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold tesla-gray mb-4">Environmental Impact</h4>
                  <div className="bg-white p-6 rounded-lg">
                    <ul className="text-sm text-gray-600 space-y-3">
                      <li>
                        <strong>Question:</strong> "How does our Tesla help the environment?"
                        <div className="mt-1 text-xs">Discuss clean energy, reduced pollution, solar power</div>
                      </li>
                      <li>
                        <strong>Question:</strong> "What would happen if all cars were electric?"
                        <div className="mt-1 text-xs">Talk about cleaner air, quieter cities, renewable energy</div>
                      </li>
                      <li>
                        <strong>Question:</strong> "Where does our electricity come from?"
                        <div className="mt-1 text-xs">Explore solar, wind, and other renewable sources</div>
                      </li>
                    </ul>
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold tesla-gray mb-4">Future Technology</h4>
                  <div className="bg-white p-6 rounded-lg">
                    <ul className="text-sm text-gray-600 space-y-3">
                      <li>
                        <strong>Question:</strong> "What will cars be like when you grow up?"
                        <div className="mt-1 text-xs">Imagine flying cars, full automation, new energy sources</div>
                      </li>
                      <li>
                        <strong>Question:</strong> "How might self-driving cars change our lives?"
                        <div className="mt-1 text-xs">Discuss safety, accessibility, transportation for everyone</div>
                      </li>
                      <li>
                        <strong>Question:</strong> "What other things could run on batteries?"
                        <div className="mt-1 text-xs">Explore electric planes, boats, trucks, construction equipment</div>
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
