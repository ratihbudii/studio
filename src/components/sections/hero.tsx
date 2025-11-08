import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Download, Send } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const profileImage = PlaceHolderImages.find(p => p.id === 'profile');

export default function Hero() {
  return (
    <section id="home" className="py-16 sm:py-20 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
          <div className="order-2 md:order-1">
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Hi, I'm John Doe
            </h1>
            <p className="mt-4 text-xl text-primary">A Data Scientist & Machine Learning Engineer</p>
            <p className="mt-6 max-w-prose text-lg text-muted-foreground">
              I turn complex data into actionable insights. With a passion for machine learning and statistical analysis, I build intelligent systems that solve real-world problems.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <a href="/resume.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  Download CV
                </a>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <a href="#contact">
                  <Send className="mr-2 h-5 w-5" />
                  Contact Me
                </a>
              </Button>
            </div>
          </div>
          <div className="order-1 flex justify-center md:order-2">
            {profileImage && (
              <Image
                src={profileImage.imageUrl}
                alt={profileImage.description}
                data-ai-hint={profileImage.imageHint}
                width={400}
                height={400}
                className="h-64 w-64 rounded-full object-cover shadow-lg md:h-80 md:w-80 lg:h-96 lg:w-96"
                priority
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
