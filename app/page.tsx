"use client";

import { useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface FeatureProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

function FeatureCard({ title, description, icon }: FeatureProps) {
  return (
    <Card className="bg-zinc-900 border-zinc-800 hover:border-blue-500 transition-colors">
      <CardHeader>
        <div className="mb-2 text-3xl">{icon}</div>
        <CardTitle className="text-white text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-zinc-400">{description}</p>
      </CardContent>
    </Card>
  );
}

function LandingPageContent() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-purple-600/10" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Shorten Your Links, Amplify Your Reach
            </h1>
            <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Create memorable links in seconds and share with confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <SignUpButton mode="modal">
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-semibold"
                >
                  Get Started Free
                </Button>
              </SignUpButton>
              <SignInButton mode="modal">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-zinc-600 hover:bg-zinc-900 text-white px-8 py-6 text-lg font-semibold"
                >
                  Sign In
                </Button>
              </SignInButton>
            </div>
          </div>

          {/* Hero Image/Demo Section */}
          <div className="mt-16 bg-gradient-to-b from-zinc-800 to-zinc-900 rounded-lg border border-zinc-800 p-8 shadow-2xl">
            <div className="space-y-4">
              <div className="h-4 bg-zinc-700 rounded w-3/4" />
              <div className="h-4 bg-zinc-700 rounded w-1/2" />
              <div className="h-4 bg-zinc-700 rounded w-2/3" />
              <p className="text-center text-zinc-500 mt-8">
                Enter any long URL → Get instant short link
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-zinc-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold">
              Powerful Features
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Everything you need to create, manage, and track your shortened
              links
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              title="Instant Link Shortening"
              description="Convert long URLs into concise, shareable links in just one click. Perfect for social media and marketing campaigns."
              icon="⚡"
            />
            <FeatureCard
              title="Link History"
              description="Keep a complete history of all your shortened links. Access and manage them anytime."
              icon="📜"
            />
            <FeatureCard
              title="Customizable Slugs"
              description="Create branded, memorable short codes. Make your links more professional and easier to remember."
              icon="🎨"
            />
            <FeatureCard
              title="QR Code Generation"
              description="Automatically generate QR codes for each shortened link. Perfect for offline marketing and print materials."
              icon="📱"
            />
            <FeatureCard
              title="Link Management"
              description="Organize, edit, and manage all your links from one intuitive dashboard. Track performance at a glance."
              icon="📁"
            />
            <FeatureCard
              title="Easy Sharing"
              description="Copy links with one click or share directly to social media. Built-in sharing options for maximum reach."
              icon="🔗"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <p className="text-5xl font-bold text-blue-400">100%</p>
              <p className="text-lg text-zinc-400">Free to Start</p>
            </div>
            <div className="space-y-2">
              <p className="text-5xl font-bold text-purple-400">Instant</p>
              <p className="text-lg text-zinc-400">Link Creation</p>
            </div>
            <div className="space-y-2">
              <p className="text-5xl font-bold text-blue-400">Forever</p>
              <p className="text-lg text-zinc-400">Link Validity</p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-zinc-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold">Perfect For</h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Designed for marketers, content creators, and businesses of all
              sizes
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 border border-zinc-800 rounded-lg hover:border-blue-500 transition-colors">
              <p className="text-2xl font-bold mb-2">
                📢 Social Media Marketing
              </p>
              <p className="text-zinc-400">
                Shorten links for Twitter, Instagram, and TikTok. Share
                memorable links across all platforms.
              </p>
            </div>
            <div className="p-6 border border-zinc-800 rounded-lg hover:border-blue-500 transition-colors">
              <p className="text-2xl font-bold mb-2">📧 Email Campaigns</p>
              <p className="text-zinc-400">
                Make email links cleaner and more professional for better brand
                consistency.
              </p>
            </div>
            <div className="p-6 border border-zinc-800 rounded-lg hover:border-blue-500 transition-colors">
              <p className="text-2xl font-bold mb-2">🎯 Affiliate Marketing</p>
              <p className="text-zinc-400">
                Create branded links and monitor performance across different
                campaigns and channels.
              </p>
            </div>
            <div className="p-6 border border-zinc-800 rounded-lg hover:border-blue-500 transition-colors">
              <p className="text-2xl font-bold mb-2">📱 QR Code Campaigns</p>
              <p className="text-zinc-400">
                Generate QR codes instantly for print ads, billboards, and
                packaging.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-5xl sm:text-6xl font-bold">
            Ready to shorten your links?
          </h2>
          <p className="text-xl text-zinc-400">
            Join thousands of users creating smarter links today. No credit card
            required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <SignUpButton mode="modal">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-semibold"
              >
                Create Free Account
              </Button>
            </SignUpButton>
            <SignInButton mode="modal">
              <Button
                size="lg"
                variant="outline"
                className="border-zinc-600 hover:bg-zinc-900 text-white px-8 py-6 text-lg font-semibold"
              >
                Sign In to Dashboard
              </Button>
            </SignInButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-12 px-4 sm:px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-6xl mx-auto text-center text-zinc-500">
          <p>&copy; 2026 Link Shortener. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default function Home() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.push("/dashboard");
    }
  }, [isLoaded, isSignedIn, router]);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (isSignedIn) {
    return null;
  }

  return <LandingPageContent />;
}
