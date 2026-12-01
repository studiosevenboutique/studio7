"use client"

import { useEffect } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import DataSplitting from "@/components/animations/data-splitting"
import IntersectionObserver from "@/components/animations/intersection-observer"
import { throttle } from "@/lib/utils"

const classes = [
  {
    id: "power-flow",
    title: "FOUNDATION",
    description:
      "A thoughtfully designed reformer Pilates class that brings together gentle strength and mindful movement. This full-body experience encourages you to move with intention, lengthening, strengthening, with a focus on proper alignment. The perfect introduction to Pilates.",
    duration: "45 min",
    level: "1",
    imageSrc: "/images/sculpttone.jpg",
  },
  {
    id: "sculpt-mat-pilates",
    title: "SCULPT MAT PILATES",
    description:
      "A full-body outdoor mat Pilates session rooted in slow, intentional movement. Designed to strengthen, lengthen, and sculpt your entire body in an energizing open-air setting. Bring your own mat, get ready to sweat, sculpt, and tone.",
    duration: "45 min",
    level: "All levels",
    imageSrc: "/images/sculptandtone1.jpg",
  },
  {
    id: "the-burn",
    title: "THE BURN",
    description:
      "This class lives up to its name, a high-intensity reformer Pilates class designed to ignite your muscles and elevate your heart rate. With the jump board adding a cardio boost, this class blends low-impact bursts with powerful, muscle-toning sequences for the ultimate full-body challenge. Prepare to sweat, sculpt, and feel the burn from start to finish.",
    duration: "45 min",
    level: "3",
    imageSrc: "/images/burn1.jpg",
  },
  {
    id: "slow-flow",
    title: "SLOW FLOW",
    description:
      "Ease into your week with a gentle reformer class focused on mindful movement, deep stretching, and restorative flow. This class slows down the pace to help you connect with your breath, release tension, and move with intention — the perfect reset for body and mind.",
    duration: "45 min",
    level: "All levels",
    imageSrc: "/images/unnamed.jpg",
  },
]

const benefits = [
  {
    title: "Strength",
    body: "Reformer Pilates is a mindful practice where your muscles gently work against adjustable resistance. With the help of the reformer's springs, you can personalize the level of resistance to suit your body, gradually increasing it as you grow stronger and more confident in your practice.",
  },
  {
    title: "Endurance",
    body: "Low-impact workouts, like Pilates, offer a gentle yet effective way to reach your wellness goals while being kind to your body. These types of exercises are known to support heart health, improve endurance, and promote quicker recovery, helping you feel strong and revitalized with each session.",
  },
  {
    title: "Flexibility",
    body: "In our classes, we weave dynamic stretching into the flow of movement to gradually increase flexibility. At the end of each session, we take a few moments to unwind with deep stretches and breath-focused exercises, helping to release tension and reduce the risk of injury.",
  },
  {
    title: "Body Alignment",
    body: "We maintain small class sizes to ensure that each student receives personalized attention and guidance on proper alignment. With this focused approach, you'll develop a deeper awareness of your body, strengthen your core, and, over time, improve your posture.",
  },
]

export default function ClassesPage() {
  useEffect(() => {
    const handleScroll = throttle(() => {
      document.querySelectorAll(".stagger-card:not(.animate)").forEach((element) => {
        const rect = element.getBoundingClientRect()
        const windowHeight = window.innerHeight

        if (rect.top < windowHeight * 0.9 && rect.bottom > 0) {
          element.classList.add("animate")
        }
      })
    }, 100)

    window.addEventListener("scroll", handleScroll)

    const initialTimer = setTimeout(() => {
      handleScroll()
    }, 100)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      clearTimeout(initialTimer)
    }
  }, [])

  return (
    <div className="pt-20 min-h-screen">
      <div className="container-custom py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-full mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-light mb-4 section-title">
              <DataSplitting type="words" delay={0.2} stagger={0.1}>
                Our Classes
              </DataSplitting>
            </h1>
            <div className="overflow-hidden">
              <DataSplitting
                type="words"
                delay={0.5}
                stagger={0.03}
                as="p"
                className="text-charcoal/80 max-w-2xl mx-auto text-sm"
              >
                Discover our specialized Pilates classes, designed to support your movement journey.
              </DataSplitting>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {classes.map((cls, index) => (
              <IntersectionObserver
                key={cls.id}
                className="stagger-card"
                threshold={0.1}
                rootMargin="0px 0px -50px 0px"
                triggerOnce={true}
              >
                <Card className="overflow-hidden transition-all duration-500 rounded-[62px] border-none h-full">
                  <div className="flex flex-col h-full">
                    <div className="relative h-[250px] overflow-hidden">
                      <div className="w-full h-full transform-gpu transition-transform duration-700 hover:scale-[1.05]">
                        <Image
                          src={cls.imageSrc}
                          alt={cls.title + " class at Studio Seven"}
                          fill
                          className="object-cover"
                          priority={index < 2}
                        />
                      </div>
                    </div>
                    <div className="flex flex-col p-6 flex-grow">
                      <CardHeader className="px-0 pt-0">
                        <CardTitle className="text-lg">{cls.title}</CardTitle>
                        <CardDescription className="flex justify-between text-xs">
                          <span>Duration: {cls.duration}</span>
                          <span>Level: {cls.level}</span>
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="px-0 flex-grow">
                        <p className="text-charcoal/80 mb-4 text-xs">{cls.description}</p>
                      </CardContent>
                      <CardFooter className="px-0 pt-4 mt-auto">
                        <Button
                          asChild
                          className="bg-charcoal text-white hover:bg-charcoal/90 rounded-full btn-3d w-full"
                        >
                          <Link href="/schedule">Book Now</Link>
                        </Button>
                      </CardFooter>
                    </div>
                  </div>
                </Card>
              </IntersectionObserver>
            ))}
          </div>

          <div className="mb-16 mt-16">
            <div className="p-8">
              <IntersectionObserver className="text-center mb-8 stagger-card">
                <h2 className="text-3xl font-light mb-4 animate-fade-in-up text-charcoal">The Benefits</h2>
              </IntersectionObserver>

              <div className="grid md:grid-cols-2 gap-6 items-stretch">
                {benefits.map((benefit, i) => (
                  <IntersectionObserver key={benefit.title} className="stagger-card h-full">
                    <Card
                      className="bg-white border-none shadow-sm transform-gpu transition-all duration-300 hover:scale-105 hover:shadow-xl animate-fade-in-up h-full"
                      style={{ animationDelay: (0.1 + i * 0.15) + "s" }}
                    >
                      <CardContent className="pt-6 h-full flex flex-col">
                        <h3 className="text-xl font-medium mb-3">{benefit.title}</h3>
                        <p className="text-charcoal/80 text-sm flex-grow">{benefit.body}</p>
                      </CardContent>
                    </Card>
                  </IntersectionObserver>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
