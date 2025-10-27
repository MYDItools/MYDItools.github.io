import { Layout } from "@/components/Layout/Layout";
import { Card } from "@/components/ui/card";
import { Award, Users, Wrench, Globe } from "lucide-react";

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">About Hartono</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Your trusted partner in hardware and tools for over 20 years
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded in 2005, Hartono Hardware & Tools has grown from a small family business 
                to become one of the leading suppliers of professional-grade tools and equipment. 
                Our journey began with a simple mission: to provide quality tools that professionals 
                and DIY enthusiasts can rely on.
              </p>
              <p>
                Today, we serve thousands of customers across the country, offering an extensive 
                range of power tools, hand tools, and hardware supplies. Our commitment to quality, 
                competitive pricing, and exceptional customer service has made us the go-to choice 
                for contractors, builders, and homeowners alike.
              </p>
              <p>
                We partner with world-renowned brands and carefully curate our product selection 
                to ensure that every item meets our high standards. Whether you're working on a 
                major construction project or a weekend home improvement task, we have the tools 
                and expertise to help you succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6 text-center">
              <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-lg mb-2">Quality</h3>
              <p className="text-sm text-muted-foreground">
                We only offer products that meet our strict quality standards
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-lg mb-2">Customer First</h3>
              <p className="text-sm text-muted-foreground">
                Your satisfaction is our top priority in everything we do
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wrench className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-lg mb-2">Expertise</h3>
              <p className="text-sm text-muted-foreground">
                Our team provides expert advice and technical support
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-lg mb-2">Innovation</h3>
              <p className="text-sm text-muted-foreground">
                We stay ahead with the latest tools and technologies
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-primary mb-2">20+</div>
              <p className="text-muted-foreground">Years in Business</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">50K+</div>
              <p className="text-muted-foreground">Happy Customers</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">5000+</div>
              <p className="text-muted-foreground">Products</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">100+</div>
              <p className="text-muted-foreground">Brands</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
