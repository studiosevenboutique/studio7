"use client"

import { useState, useEffect } from "react"

type TabType = "group-classes" | "private" | "courses" | "my-schedule" | "registrations" | "sign-in"

interface MindbodyTabsProps {
  initialTab?: string
  targetDate?: string | null
}

// If the booking widget has not loaded by this point, show a fallback
// with the studio phone number rather than an empty white box.
const WIDGET_TIMEOUT_MS = 8000

const framePage = (title: string, body: string, extraBodyStyle = "") => `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title}</title>
      <style>
        body { margin: 0; padding: 0; font-family: sans-serif; ${extraBodyStyle} }
      </style>
    </head>
    <body>
      ${body}
    </body>
  </html>
`

const TABS: { id: TabType; label: string; title: string; html: string; bodyStyle?: string }[] = [
  {
    id: "group-classes",
    label: "Group Classes",
    title: "Group Classes",
    html: `
      <div class="mindbody-widget" data-widget-type="Schedules" data-widget-id="2223636f680"></div>
      <script async src="https://brandedweb.mindbodyonline.com/embed/widget.js"></script>
    `,
  },
  {
    id: "private",
    label: "Private",
    title: "Private",
    html: `
      <div class="mindbody-widget" data-widget-type="Appointments" data-widget-id="2228624f680"></div>
      <script async src="https://brandedweb.mindbodyonline.com/embed/widget.js"></script>
    `,
  },
  {
    id: "courses",
    label: "Courses",
    title: "Courses",
    html: `
      <script src="https://widgets.mindbodyonline.com/javascripts/healcode.js" type="text/javascript"></script>
      <healcode-widget data-type="enrollments" data-widget-partner="object" data-widget-id="22107556f680" data-widget-version="0"></healcode-widget>
    `,
  },
  {
    id: "my-schedule",
    label: "My Schedule",
    title: "My Schedule",
    html: `
      <script src="https://widgets.mindbodyonline.com/javascripts/healcode.js" type="text/javascript"></script>
      <healcode-widget data-type="enrollments" data-widget-partner="object" data-widget-id="22105246f680" data-widget-version="0"></healcode-widget>
    `,
  },
  {
    id: "registrations",
    label: "Register",
    title: "Registrations",
    html: `
      <script src="https://widgets.mindbodyonline.com/javascripts/healcode.js" type="text/javascript"></script>
      <healcode-widget data-type="registrations" data-widget-partner="object" data-widget-id="22160009f680" data-widget-version="0"></healcode-widget>
    `,
  },
  {
    id: "sign-in",
    label: "Sign In",
    title: "Sign In",
    bodyStyle: "display: flex; justify-content: center; align-items: center; height: 100vh;",
    html: `
      <script src="https://widgets.mindbodyonline.com/javascripts/healcode.js" type="text/javascript"></script>
      <healcode-widget data-version="0.2" data-link-class="loginRegister" data-site-id="126366" data-mb-site-id="5744900" data-bw-identity-site="true" data-type="account-link" data-inner-html="Login | Register"></healcode-widget>
    `,
  },
]

const PRIMARY_TABS = TABS.filter((tab) => ["group-classes", "private", "courses"].includes(tab.id))
const ACTION_TABS = TABS.filter((tab) => ["registrations", "sign-in"].includes(tab.id))
export default function MindbodyTabs({ initialTab = "group-classes" }: MindbodyTabsProps) {
  const isValidTab = TABS.some((tab) => tab.id === initialTab)
  const firstTab = (isValidTab ? initialTab : "group-classes") as TabType

  const [activeTab, setActiveTab] = useState<TabType>(firstTab)
  // Only mount a tab's widget once it has been opened, then keep it mounted
  // so switching tabs doesn't reload the whole booking calendar.
  const [mountedTabs, setMountedTabs] = useState<TabType[]>([firstTab])
  const [loadedTabs, setLoadedTabs] = useState<TabType[]>([])
  const [failedTabs, setFailedTabs] = useState<TabType[]>([])

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab)
    setMountedTabs((current) => (current.includes(tab) ? current : [...current, tab]))
  }

  const handleFrameLoad = (tab: TabType) => {
    setLoadedTabs((current) => (current.includes(tab) ? current : [...current, tab]))
    setFailedTabs((current) => current.filter((id) => id !== tab))
  }

  // If the active tab's frame has not reported back in time, surface a fallback.
  useEffect(() => {
    if (loadedTabs.includes(activeTab)) return

    const timer = setTimeout(() => {
      setFailedTabs((current) => (current.includes(activeTab) ? current : [...current, activeTab]))
    }, WIDGET_TIMEOUT_MS)

    return () => clearTimeout(timer)
  }, [activeTab, loadedTabs])

  const tabButtonClass = (tab: TabType) =>
    `px-3 sm:px-6 py-2 text-xs sm:text-sm rounded-t-lg flex-1 sm:flex-none border-b-2 ${
      activeTab === tab
        ? "bg-white text-black font-semibold border-black"
        : "bg-gray-100 text-gray-700 font-medium border-transparent hover:text-black"
    }`

  const actionButtonClass = (tab: TabType) =>
    `px-3 sm:px-4 py-1.5 text-xs sm:text-sm rounded border-2 ${
      activeTab === tab
        ? "bg-black text-white font-semibold border-black underline underline-offset-4"
        : "bg-black text-white font-medium border-transparent opacity-80 hover:opacity-100"
    }`
  return (
    <div className="w-full max-w-5xl mx-auto p-2 sm:p-4">
      <div className="flex flex-col sm:flex-row sm:justify-between mb-4 space-y-3 sm:space-y-0">
        <div role="tablist" aria-label="Booking options" className="flex flex-wrap gap-1 sm:gap-0">
          {PRIMARY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              className={tabButtonClass(tab.id)}
              onClick={() => handleTabChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="flex space-x-2 sm:space-x-4 justify-center sm:justify-end">
          {ACTION_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              className={actionButtonClass(tab.id)}
              onClick={() => handleTabChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-md p-2 sm:p-4">
        {TABS.filter((tab) => mountedTabs.includes(tab.id)).map((tab) => {
          const isActive = activeTab === tab.id
          const hasLoaded = loadedTabs.includes(tab.id)
          const hasFailed = failedTabs.includes(tab.id)

          return (
            <div
              key={tab.id}
              role="tabpanel"
              id={`panel-${tab.id}`}
              aria-labelledby={`tab-${tab.id}`}
              hidden={!isActive}
              className="h-[calc(100vh-160px)] md:h-[calc(100vh-180px)]"
            >
              {!hasLoaded && !hasFailed && (
                <div role="status" className="flex justify-center items-center h-[300px]">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                  <span className="sr-only">Loading the booking calendar</span>
                </div>
              )}

              {hasFailed && !hasLoaded && (
                <div role="alert" className="h-[300px] flex flex-col justify-center items-center text-center px-4">
                  <p className="text-charcoal mb-2">
                    The booking calendar didn&apos;t load. An ad blocker or a slow connection can cause this.
                  </p>
                  <p className="text-charcoal/80 text-sm">
                    Try reloading the page, or book by phone:{" "}
                    <a href="tel:+15195514767" className="underline font-medium">
                      (519) 551-4767
                    </a>
                  </p>
                </div>
              )}

              <iframe
                srcDoc={framePage(tab.title, tab.html, tab.bodyStyle)}
                onLoad={() => handleFrameLoad(tab.id)}
                style={{ width: "100%", height: hasLoaded ? "100%" : "0", border: "none" }}
                title={tab.title}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
