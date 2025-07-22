import { useState } from "react";
import { ChevronDown, ChevronUp, Search, HelpCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import SEOHead from "@/components/SEOHead";

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expandedItem, setExpandedItem] = useState<number | null>(null);

  const categories = ["All", "Safety", "Ownership", "Charging", "Features", "Kids", "Emergency"];

  const faqs = [
    {
      category: "Safety",
      question: "How do I install a car seat in my Tesla?",
      answer: "Tesla vehicles are compatible with all car seats that meet federal safety standards. Use the LATCH system (Lower Anchors and Tethers for Children) or the seat belt installation method. The LATCH anchors are located in the seat creases between the seat back and seat bottom. For Model Y and Model 3, ensure the car seat doesn't interfere with the seat sensors. Always consult your car seat manual and Tesla's owner manual for specific instructions.",
      tags: ["car seat", "LATCH", "installation"]
    },
    {
      category: "Safety",
      question: "What is Cabin Overheat Protection and how does it work?",
      answer: "Cabin Overheat Protection automatically turns on air conditioning when the cabin temperature exceeds 105°F (40°C). This feature protects children, pets, and the interior from dangerous heat. It can run for up to 12 hours after you exit the vehicle or until the battery reaches 20%. You can adjust this setting in Controls > Safety > Cabin Overheat Protection. Options include Off, On, and No A/C (fan only).",
      tags: ["overheat", "climate", "protection"]
    },
    {
      category: "Ownership",
      question: "Which Tesla model is best for families?",
      answer: "The Model Y is generally considered the best Tesla for families due to its SUV design, higher seating position, and spacious interior. It offers 76 cubic feet of cargo space and can seat up to 7 people (with optional third row). The Model S also offers excellent family space with 28 cubic feet of cargo. Consider your family size, budget, and daily driving needs when choosing.",
      tags: ["model comparison", "family", "space"]
    },
    {
      category: "Charging",
      question: "How much does it cost to charge a Tesla at home?",
      answer: "Home charging costs vary by location and electricity rates. On average, it costs $0.10-0.20 per kWh. A Long Range Model Y (75 kWh battery) costs about $7.50-15.00 for a full charge. Most families charge 2-3 times per week, costing $60-180 monthly. Use time-of-use rates to charge during off-peak hours for additional savings. Many utilities offer special EV rates that can reduce costs by 30-50%.",
      tags: ["home charging", "cost", "electricity"]
    },
    {
      category: "Charging",
      question: "How do I set up home charging?",
      answer: "For home charging, you have several options: 1) Tesla Wall Connector (recommended) - up to 44 miles/hour charging, requires 240V installation by electrician. 2) Mobile Connector with NEMA 14-50 outlet - 30 miles/hour charging. 3) Standard 120V outlet - 3 miles/hour (emergency only). Installation typically costs $500-2000 depending on electrical panel distance and upgrades needed. Check for utility rebates and federal tax credits.",
      tags: ["wall connector", "installation", "electrician"]
    },
    {
      category: "Features",
      question: "What is Joe Mode and when should I use it?",
      answer: "Joe Mode reduces the volume of alerts, chimes, and other sounds to avoid waking sleeping passengers, especially children. It's named after a Tesla employee whose newborn was frequently woken by car sounds. Enable it in Controls > Safety > Joe Mode. It's perfect for school pickups during nap time or when you have sleeping passengers. The car will still make essential safety sounds but at reduced volume.",
      tags: ["joe mode", "quiet", "sleeping"]
    },
    {
      category: "Features",
      question: "Is Autopilot safe to use with children in the car?",
      answer: "Autopilot can be used with children in the car, but you must remain alert and ready to take control at all times. It's particularly useful on highways for reducing driver fatigue during long family trips. However, never rely on it completely - keep your hands on the wheel and eyes on the road. In city driving with children, many parents prefer manual control for maximum attention to surroundings.",
      tags: ["autopilot", "safety", "supervision"]
    },
    {
      category: "Kids",
      question: "What entertainment options are available for kids?",
      answer: "Tesla vehicles offer several entertainment options: 1) Netflix, YouTube, Disney+ (while parked or charging). 2) Built-in games like Beach Buggy Racing. 3) Music streaming via Spotify, Apple Music. 4) USB ports for personal devices. 5) Premium audio system for audiobooks and podcasts. 6) Theater Mode for movie watching during charging stops. Remember these only work when the car is in Park.",
      tags: ["entertainment", "streaming", "games"]
    },
    {
      category: "Emergency",
      question: "How do I manually open doors if the power fails?",
      answer: "Every Tesla has manual door releases: Front doors - pull the manual release handle located in front of the window controls on the door. Rear doors (Model S/X) - remove the speaker grille and pull the cable. Model 3/Y rear doors require removing a small panel. Practice locating these before an emergency. The manual releases work mechanically without power. In Model X, the falcon wing doors have manual releases accessible from inside.",
      tags: ["manual release", "emergency", "power failure"]
    },
    {
      category: "Emergency",
      question: "What should I do if my Tesla won't start?",
      answer: "If your Tesla won't start: 1) Check if the 12V battery is dead (common cause) - call Tesla Roadside Assistance. 2) Try using your key card instead of phone key. 3) Ensure the car is in Park and brake is pressed. 4) Try a soft reset by holding both steering wheel buttons for 10 seconds. 5) If touchscreen is black, the 12V battery likely needs replacement. Tesla Roadside: 1-877-798-3752 (available 24/7).",
      tags: ["won't start", "12v battery", "roadside"]
    },
    {
      category: "Ownership",
      question: "How much money can families save with a Tesla?",
      answer: "Tesla families typically save $3,500-5,000 annually compared to gas vehicles. Savings include: Fuel: $1,800-3,000/year (vs gas at $4/gallon). Maintenance: $1,700/year (no oil changes, brake service, etc.). Additional savings from federal tax credits up to $7,500, state incentives, HOV lane access, and reduced insurance rates with some providers. Over 5 years, total savings often exceed $20,000.",
      tags: ["savings", "cost comparison", "maintenance"]
    },
    {
      category: "Kids",
      question: "How can I teach my kids about electric vehicles?",
      answer: "Tesla offers great educational opportunities: 1) Show them the frunk and explain no engine needed. 2) Let them hear the quiet operation vs gas cars. 3) Explain charging like charging a phone but bigger. 4) Visit Tesla service centers or showrooms. 5) Watch the car 'fill up' at Superchargers. 6) Discuss environmental benefits - cleaner air for their future. 7) Simple experiments with batteries and small motors at home to demonstrate electric power.",
      tags: ["education", "learning", "environment"]
    }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === "All" || faq.category === selectedCategory;
    const matchesSearch = searchTerm === "" || 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <SEOHead
        title="Tesla Family FAQ - Common Questions & Answers | Tesla4Parents"
        description="Find answers to common questions about Tesla family ownership, safety features, charging, kid-friendly features, and emergency procedures."
        keywords="Tesla FAQ, Tesla family questions, Tesla safety, Tesla charging help, Tesla with kids"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-50 to-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <HelpCircle className="w-16 h-16 electric-blue mx-auto mb-6" />
              <h1 className="text-4xl lg:text-5xl font-bold tesla-gray mb-6">
                Frequently Asked Questions
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Find answers to common questions about Tesla family ownership, safety features, 
                charging, and everything you need to know for a great Tesla experience.
              </p>
            </div>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="py-8 bg-white border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search questions, answers, or topics..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 py-3 text-base"
                />
              </div>
              
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2 justify-center">
                {categories.map((category) => (
                  <Badge
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    className={`cursor-pointer transition-colors duration-200 ${
                      selectedCategory === category 
                        ? "bg-tesla-red hover:bg-red-700" 
                        : "hover:bg-gray-100"
                    }`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Items */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-4">
              {filteredFAQs.length === 0 ? (
                <div className="text-center py-12">
                  <HelpCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold tesla-gray mb-2">No results found</h3>
                  <p className="text-gray-600">Try adjusting your search terms or category filter.</p>
                </div>
              ) : (
                filteredFAQs.map((faq, index) => (
                  <Card key={index} className="bg-white hover:shadow-lg transition-shadow duration-300">
                    <CardHeader 
                      className="cursor-pointer"
                      onClick={() => setExpandedItem(expandedItem === index ? null : index)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Badge variant="outline" className="text-xs">
                              {faq.category}
                            </Badge>
                          </div>
                          <CardTitle className="text-lg tesla-gray text-left leading-tight">
                            {faq.question}
                          </CardTitle>
                        </div>
                        {expandedItem === index ? (
                          <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0 ml-4" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0 ml-4" />
                        )}
                      </div>
                    </CardHeader>
                    
                    {expandedItem === index && (
                      <CardContent className="pt-0">
                        <div className="border-t border-gray-100 pt-4">
                          <p className="text-gray-600 leading-relaxed mb-4">
                            {faq.answer}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {faq.tags.map((tag, tagIndex) => (
                              <Badge key={tagIndex} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tesla-gray mb-4">Didn't Find Your Answer?</h2>
            <p className="text-lg text-gray-600 mb-8">
              Our community and experts are here to help with any questions about Tesla family ownership.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-blue-50">
                <CardContent className="p-6">
                  <h3 className="font-semibold tesla-gray mb-2">Contact Our Team</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Send us your question and we'll respond within 24 hours.
                  </p>
                  <button className="bg-tesla-red text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors">
                    Ask a Question
                  </button>
                </CardContent>
              </Card>
              <Card className="bg-green-50">
                <CardContent className="p-6">
                  <h3 className="font-semibold tesla-gray mb-2">Emergency Help</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    For urgent Tesla issues, contact Tesla Roadside Assistance 24/7.
                  </p>
                  <p className="font-semibold text-tesla-red">1-877-798-3752</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}