"use client";
import { useState } from "react";
import { useSelector } from "react-redux";
import SlideTxtAn from "@/app/utils/SlideTxtAn";
import { usePathname } from "next/navigation";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isVideoHidden = useSelector((state) => state.home.isVideoHidden);

  // Main Navigation Items
  const mainNavItems = [
    { label: "HOME", href: "/", isActive: true, subMenus: [] },
    {
      label: "WHO WE ARE",
      href: "/about",
      subMenus: [
        {
          label: "Brand Strategy",
          href: "/brand",
        },
        {
          label: "Creative",
          href: "/creative",
        },
        {
          label: "About Us",
          href: "/aboutus",
        },
      ],
    },
    {
      label: "HOW WE WORK",
      href: "/how-we-work",
      subMenus: [
        {
          label: "Research",
          href: "/casestudy",
        },
        {
          label: "Digital Media Planning",
          href: "/digital",
        },
        {
          label: "Concept Content & Creative",
          href: "/digital",
        },
        {
          label: "Data Analysis & ROI",
          href: "/digital",
        },
      ],
    },
    {
      label: "SERVICES",
      href: "/services",
      subMenus: [
        {
          label: "Brand Strategy",
          href: "/brand-strategy",
        },
        {
          label: "Creative",
          href: "/creative",
        },
        {
          label: "Communication",
          href: "/communication",
        },
        {
          label: "Website Design & Development",
          href: "/website-design-development",
        },
        {
          label: "Web & Mobile App Testing",
          href: "/web-mobile-app-testing",
        },
        {
          label: "Website's Annual Maintenance",
          href: "/web-annual-maintenance",
        },
        {
          label: "Search Engine Optimization",
          href: "/seo",
        },
        {
          label: "Google Ads",
          href: "/google-ads",
        },
        {
          label: "Display Marketing",
          href: "/display-marketing",
        },
        {
          label: "YouTube Marketing",
          href: "/youtube-marketing",
        },
        {
          label: "Social Media Optimization",
          href: "/social-media-optimization",
        },
        {
          label: "Social Media Marketing",
          href: "/social-media-marketing",
        },
        {
          label: "Online Reputation Management Marketing",
          href: "/orm-marketing",
        },
      ],
    },
    {
      label: "WORK",
      href: "/work",
      subMenus: [
        {
          label: "Portfolio",
          href: "/portfolio",
        },
        {
          label: "Case Studies",
          href: "/case-studies",
        },
        {
          label: "Clients",
          href: "/clients",
        },
        {
          label: "Client Testimonials",
          href: "/client-testimonials",
        },
      ],
    },
    {
      label: "HUMAN RESOURCE",
      href: "/hr",
      subMenus: [
        {
          label: "Work Culture",
          href: "/work-culture",
        },
        {
          label: "Work With Us",
          href: "/work-with-us",
        },
        {
          label: "Life at GTF Technologies",
          href: "/life-at-gtf-technologies",
        },
      ],
    },
    {
      label: "CONTACT",
      href: "/contact",
      subMenus: [
        {
          label: "Request for Quote",
          href: "/request-for-quote",
        },
        {
          label: "Say Hello!",
          href: "/say-hello",
        },
      ],
    },
  ];

  // Services Sub-menu Items
  const serviceItems = [
    { label: "Brand Strategy", href: "/brand" },
    { label: "Creative", href: "/creative" },
    { label: "Communication", href: "/communication" },
    { label: "Website Design & Development", href: "/web-development" },
    { label: "Web & Mobile App Testing", href: "/testing" },
    { label: "Website’s Annual Maintenance", href: "/maintenance" },
    { label: "Search Engine Optimization", href: "/seo" },
    { label: "Google Ads", href: "/google-ads" },
    { label: "Display Marketing", href: "/display-marketing" },
    { label: "YouTube Marketing", href: "/youtube-marketing" },
    { label: "Social Media Optimization", href: "/smo" },
    { label: "Social Media Marketing", href: "/smm" },
    { label: "Online Reputation Management Marketing", href: "/orm" },
  ];

  // Social Media Links
  const socialLinks = [
    { icon: "/assets/sidemenu/icon_facebook.svg", alt: "facebook", url: "#" },
    { icon: "/assets/sidemenu/icon_youtube.svg", alt: "youtube", url: "#" },
    { icon: "/assets/sidemenu/icon_linkedin.svg", alt: "linkedin", url: "#" },
    { icon: "/assets/sidemenu/pinterest.svg", alt: "pinterest", url: "#" },
    { icon: "/assets/sidemenu/icon_insta.svg", alt: "instagram", url: "#" },
  ];

  return (
    <>
      {/* Main Header */}
      <header
        className={`site-header md:px-[50px] px-[15px] flex justify-between items-center w-full z-[9] ${
          isHome ? "fixed py-[25px]" : "py-[20px]"
        }`}
      >
        <img
          src={
            isVideoHidden || !isHome
              ? "/assets/logo.svg"
              : "/assets/logo_white.svg"
          }
          className={`${isHome ? "h-[60px]" : "h-[50px]"}`}
          alt="logo"
        />

        {!isVideoHidden && (
          <SlideTxtAn
            className={`${isHome ? "text-white" : "text-black"} uppercase`}
          />
        )}

        {/* Hamburger */}
        <div
          className="hamburger_menu cursor-pointer z-50"
          onClick={() => setIsMenuOpen(true)}
        >
          <span
            className={`block w-[40px] h-[2px] my-2.5 ${
              isVideoHidden || !isHome ? "bg-black" : "bg-white"
            }`}
          />
          <span
            className={`block w-[25px] h-[2px] my-2.5 ${
              isVideoHidden || !isHome ? "bg-black" : "bg-white"
            }`}
          />
        </div>
      </header>

      {/* Fullscreen Menu */}
      <section
        className={`fixed left-0 w-full h-screen bg-black flex justify-center items-center z-[999] transition-all duration-500 ${
          isMenuOpen ? "top-0" : "top-[-200%]"
        }`}
      >
        <img
          src="/assets/sidemenu/menu.jpg"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
          alt="background"
        />

        {/* Close Button */}
        <img
          src="/assets/sidemenu/cross-svgrepo-com.svg"
          className="absolute cursor-pointer w-8 top-6 right-8 z-50"
          alt="close"
          onClick={() => setIsMenuOpen(false)}
        />

        <div className="relative w-full h-full flex flex-col justify-center p-20">
          <div className="bg-[#ffffff0f] h-full w-full px-20 grid grid-cols-12 gap-32">
            {/* Main Navigation */}
            <div className="col-span-3 my-auto">
              <ul>
                {mainNavItems.map((item) => (
                  <li key={item.label} className="mb-4">
                    <a
                      href={item.href}
                      className={`uppercase group font-oswald font-semibold text-3xl transition-colors block relative pb-1 ${
                        item.isActive
                          ? "text-white"
                          : "text-[#FFFFFF40] hover:text-white"
                      }`}
                    >
                      {item.label}
                      <div
                        className={`absolute bottom-0 left-0 h-1 bg-[#FDE93D] transition-all duration-300 ${
                          item.isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services List */}
            <div className="col-span-4 my-auto">
              <ul className="space-y-3">
                {serviceItems.map((service) => (
                  <li key={service.label}>
                    <a
                      href={service.href}
                      className="uppercase font-oswald font-semibold text-sm tracking-wider text-white hover:text-[#FDE93D] transition-colors block"
                    >
                      {service.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Video Background */}
            <div className="col-span-5 mix-blend-lighten m-auto relative">
              <video
                width="800"
                height="200"
                autoPlay
                loop
                muted
                playsInline
                className="absolute top-1/2 -translate-y-1/2 right-0 w-[612px]'
                opacity-50 object-cover"
              >
                <source
                  src="/assets/sidemenu/particle_video.mp4"
                  type="video/mp4"
                />
              </video>
            </div>
          </div>

          {/* Social Links */}
          <div className="absolute bottom-8 right-20 flex items-center">
            <h6 className="font-oswald text-white uppercase font-medium text-base mr-4">
              social media:
            </h6>
            <ul className="flex space-x-3">
              {socialLinks.map((social) => (
                <li key={social.alt}>
                  <a href={social.url}>
                    <img src={social.icon} alt={social.alt} className="w-6" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default Header;
