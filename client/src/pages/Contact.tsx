import { useState } from "react";
import { Mail, MessageSquare, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import SEOHead from "@/components/SEOHead";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // TODO: Integrate with contact form service
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "Thank you for contacting us. We'll get back to you within 24 hours.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Us",
      description: "Send us a message and we'll respond within 24 hours.",
      contact: "hello@tesla4parents.com",
      action: "mailto:hello@tesla4parents.com"
    },
    {
      icon: MessageSquare,
      title: "Community Forum",
      description: "Join discussions with other Tesla families.",
      contact: "Join Forum",
      action: "/community"
    },
    {
      icon: Clock,
      title: "Response Time",
      description: "We typically respond to all inquiries within 24 hours.",
      contact: "< 24 hours",
      action: null
    }
  ];

  const commonTopics = [
    "Tesla Safety Features",
    "Family Ownership Tips",
    "Educational Content",
    "Technical Questions",
    "Community Suggestions",
    "Partnership Inquiries"
  ];

  return (
    <>
      <SEOHead
        title="Contact Tesla4Parents - Get in Touch"
        description="Contact Tesla4Parents for questions about Tesla family ownership, safety features, or to join our community of Tesla families."
        keywords="contact Tesla4Parents, Tesla family support, Tesla parent community, Tesla questions"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-50 to-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <Mail className="w-16 h-16 electric-blue mx-auto mb-6" />
              <h1 className="text-4xl lg:text-5xl font-bold tesla-gray mb-6">
                Get in Touch
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Have questions about Tesla ownership, safety features, or want to connect with our community? 
                We're here to help and would love to hear from you.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {contactMethods.map((method, index) => {
                const IconComponent = method.icon;
                return (
                  <Card key={index} className="bg-white text-center hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <IconComponent className="w-6 h-6 electric-blue" />
                      </div>
                      <CardTitle className="text-xl tesla-gray">{method.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">
                        {method.description}
                      </p>
                      {method.action ? (
                        <a 
                          href={method.action}
                          className="text-tesla-red font-semibold hover:underline"
                        >
                          {method.contact}
                        </a>
                      ) : (
                        <span className="font-semibold tesla-gray">{method.contact}</span>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tesla-gray mb-4">Send Us a Message</h2>
              <p className="text-lg text-gray-600">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <Card className="bg-gray-50">
                  <CardContent className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium tesla-gray mb-2">
                            Full Name
                          </label>
                          <Input
                            id="name"
                            name="name"
                            type="text"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Your full name"
                            className="w-full"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium tesla-gray mb-2">
                            Email Address
                          </label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="your.email@example.com"
                            className="w-full"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label htmlFor="subject" className="block text-sm font-medium tesla-gray mb-2">
                          Subject
                        </label>
                        <Input
                          id="subject"
                          name="subject"
                          type="text"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          placeholder="What's this about?"
                          className="w-full"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium tesla-gray mb-2">
                          Message
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={6}
                          placeholder="Tell us more about your question or how we can help..."
                          className="w-full"
                        />
                      </div>
                      
                      <Button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full bg-tesla-red text-white hover:bg-red-700 transition-colors duration-200 py-3"
                      >
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Common Topics */}
              <div>
                <Card className="bg-blue-50">
                  <CardHeader>
                    <CardTitle className="text-xl tesla-gray">Common Topics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Here are some topics our community frequently asks about:
                    </p>
                    <div className="space-y-2">
                      {commonTopics.map((topic, index) => (
                        <div key={index} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-tesla-red rounded-full mr-3"></div>
                          {topic}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="mt-6 bg-green-50">
                  <CardHeader>
                    <CardTitle className="text-xl tesla-gray">Quick Tips</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm text-gray-600">
                      <p>• Include your Tesla model and year when asking technical questions</p>
                      <p>• Mention your children's ages for safety-related inquiries</p>
                      <p>• Check our FAQ section first - your question might already be answered</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Preview */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tesla-gray mb-4">Frequently Asked Questions</h2>
              <p className="text-lg text-gray-600">
                Before reaching out, you might find your answer in our comprehensive FAQ section.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-semibold tesla-gray mb-3">Safety & Child Seats</h3>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• How to install LATCH car seats</li>
                  <li>• Child safety lock features</li>
                  <li>• Emergency procedures with kids</li>
                  <li>• Cabin overheat protection</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-semibold tesla-gray mb-3">Ownership & Daily Use</h3>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Best Tesla model for families</li>
                  <li>• Home charging setup costs</li>
                  <li>• Road trip planning tips</li>
                  <li>• Insurance and maintenance</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-semibold tesla-gray mb-3">Features & Technology</h3>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Joe Mode and family settings</li>
                  <li>• Entertainment for kids</li>
                  <li>• Autopilot with children</li>
                  <li>• Software updates</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Emergency Resources */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-12 text-center">Emergency Resources for Tesla Families</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-red-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold tesla-gray mb-6">Emergency Contacts</h3>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-semibold tesla-gray mb-2">Tesla Roadside Assistance</h4>
                    <p className="text-sm text-gray-600 mb-2">24/7 support for Tesla owners</p>
                    <p className="font-semibold text-tesla-red">1-877-798-3752</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-semibold tesla-gray mb-2">Tesla Service Centers</h4>
                    <p className="text-sm text-gray-600 mb-2">Schedule service through Tesla app or website</p>
                    <p className="font-semibold text-tesla-red">tesla.com/service</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-semibold tesla-gray mb-2">Emergency Services</h4>
                    <p className="text-sm text-gray-600 mb-2">Police, Fire, Medical emergencies</p>
                    <p className="font-semibold text-red-600">911</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold tesla-gray mb-6">Quick Reference Guide</h3>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-semibold tesla-gray mb-2">Manual Door Release</h4>
                    <p className="text-sm text-gray-600">Located near window controls on each door</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-semibold tesla-gray mb-2">12V Battery Reset</h4>
                    <p className="text-sm text-gray-600">Open front trunk and disconnect negative terminal</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-semibold tesla-gray mb-2">Emergency Charging</h4>
                    <p className="text-sm text-gray-600">Use mobile connector with standard outlet if needed</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-semibold tesla-gray mb-2">Lost Key Card</h4>
                    <p className="text-sm text-gray-600">Use Tesla mobile app or contact Tesla service</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Community Resources */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tesla-gray mb-12 text-center">Connect with Tesla Families</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg text-center">
                <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold tesla-gray mb-4">Local Tesla Clubs</h3>
                <p className="text-gray-600 mb-4">
                  Connect with Tesla families in your area for meetups, group trips, and shared experiences.
                </p>
                <Button variant="outline" className="w-full">Find Local Groups</Button>
              </div>
              
              <div className="bg-white p-6 rounded-lg text-center">
                <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold tesla-gray mb-4">Family Events</h3>
                <p className="text-gray-600 mb-4">
                  Join family-friendly Tesla events, charging meetups, and educational workshops.
                </p>
                <Button variant="outline" className="w-full">View Events</Button>
              </div>
              
              <div className="bg-white p-6 rounded-lg text-center">
                <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-yellow-600" />
                </div>
                <h3 className="text-xl font-semibold tesla-gray mb-4">Newsletter</h3>
                <p className="text-gray-600 mb-4">
                  Stay updated with family-focused Tesla news, tips, and community highlights.
                </p>
                <Button variant="outline" className="w-full">Subscribe</Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
