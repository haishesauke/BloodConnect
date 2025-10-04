import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Droplet, Clock, MapPin, Shield, Users, Zap } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Droplet className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">BloodConnect</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </a>
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#impact" className="text-muted-foreground hover:text-foreground transition-colors">
              Impact
            </a>
            <Button variant="outline" size="sm">
              Sign In
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">Live matching in Indian cities</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
            Every second counts in blood emergencies.
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty leading-relaxed">
            Connect with verified blood donors near you in under 10 minutes. Real-time matching powered by geo-aware
            technology for life-saving speed.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground">
              Find Blood Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-border hover:bg-secondary bg-transparent"
            >
              Become a Donor
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-card/50">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{"<10"}</div>
              <div className="text-sm text-muted-foreground">Minutes to first contact</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">60%</div>
              <div className="text-sm text-muted-foreground">Fulfillment rate in 24h</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">1000+</div>
              <div className="text-sm text-muted-foreground">Verified donors</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Real-time matching</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Fast matching when it matters most.
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Our geo-aware platform uses Redis pub/sub to instantly broadcast urgent requests to nearby donors.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 bg-card border-border hover:border-primary/50 transition-colors">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-3">1. Urgent Request</h3>
              <p className="text-muted-foreground leading-relaxed">
                Post your blood requirement with location and blood group. Your request is instantly broadcast to nearby
                donors.
              </p>
            </Card>

            <Card className="p-8 bg-card border-border hover:border-primary/50 transition-colors">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-3">2. Geo Matching</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our system finds verified donors with matching blood type within your area using fast Redis caching.
              </p>
            </Card>

            <Card className="p-8 bg-card border-border hover:border-primary/50 transition-colors">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-3">3. Quick Connect</h3>
              <p className="text-muted-foreground leading-relaxed">
                Receive donor contacts in minutes. Connect directly and coordinate the life-saving donation.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-card/30 border-y border-border">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
                  Built for emergency speed.
                </h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Every feature is designed to reduce time-to-match and save lives during critical blood emergencies
                  across India.
                </p>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">Real-Time Broadcasts</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Redis pub/sub instantly notifies all nearby donors when urgent requests are posted.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Shield className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">Verified Donors</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        All donors are verified with availability status to ensure reliable matches.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">Geo-Aware Matching</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Fast Redis caching enables instant lookups by blood group and location.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <Card className="p-8 bg-card border-border">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg border border-primary/20">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                          <Droplet className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold text-card-foreground">Urgent: A+ Blood Needed</div>
                          <div className="text-sm text-muted-foreground">Mumbai, Maharashtra</div>
                        </div>
                      </div>
                      <div className="text-xs text-primary font-mono">2 min ago</div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                          <Users className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <div className="font-semibold text-card-foreground">3 Donors Matched</div>
                          <div className="text-sm text-muted-foreground">Within 5km radius</div>
                        </div>
                      </div>
                      <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                          <Clock className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <div className="font-semibold text-card-foreground">First Contact Made</div>
                          <div className="text-sm text-muted-foreground">Response time: 8 minutes</div>
                        </div>
                      </div>
                      <div className="text-primary font-semibold">✓</div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Making a difference across India.
          </h2>
          <p className="text-xl text-muted-foreground mb-12 text-pretty leading-relaxed">
            BloodConnect is solving urgent blood availability challenges in cities and towns where every minute matters.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="p-6 bg-card border-border">
              <div className="text-3xl font-bold text-primary mb-2">{"≥1"}</div>
              <div className="text-sm text-muted-foreground">Usable contact within 15 min</div>
            </Card>
            <Card className="p-6 bg-card border-border">
              <div className="text-3xl font-bold text-foreground mb-2">{"<5"}</div>
              <div className="text-sm text-muted-foreground">Spam reports per 1000 requests</div>
            </Card>
            <Card className="p-6 bg-card border-border">
              <div className="text-3xl font-bold text-foreground mb-2">Active</div>
              <div className="text-sm text-muted-foreground">Weekly donor retention</div>
            </Card>
          </div>

          <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground">
            Join BloodConnect Today
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Droplet className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold text-foreground">BloodConnect</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Fast, reliable blood donor matching for emergencies across India.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Find Blood
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Become Donor
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    How It Works
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2025 BloodConnect. Saving lives through technology.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
