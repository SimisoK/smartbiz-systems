import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { SectionBadge } from "@/components/shared/SectionBadge";
import { OperatingSystem } from "./OperatingSystem";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-24 lg:py-32">
      <Container>
        <div className="grid items-center gap-20 lg:grid-cols-2">
          {/* Left */}

          <div>
            <SectionBadge>
              Web Development • Business Systems • Automation • AI Solutions
            </SectionBadge>

            <h1 className="mt-8 text-5xl font-bold leading-tight tracking-tight text-slate-900 lg:text-7xl">
              Build Smarter.
              <br />
              Automate Faster.
              <br />
              Grow Confidently.
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600">
              SmartBiz Systems helps businesses replace disconnected
              tools with high-performance websites, integrated business
              systems, intelligent automation and AI-powered solutions.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button size="lg">
                Start Your Project
              </Button>

              <Button
                size="lg"
                variant="outline"
              >
                Explore Our Work

                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Right */}

          <OperatingSystem />
        </div>
      </Container>
    </section>
  );
}