import React, { useEffect, useState } from "react";
import { FaHardHat } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";
import logo from "../assets/logo.png";
import { Link, useLocation } from "react-router-dom";
import { BiChevronDown } from "react-icons/bi";

const menus = [
  {
    id: 1,
    title: "Home",
    location: "/",
    target: "",
    submenu: [],
  },
  {
    id: 2,
    title: "About LUI",
    location: "/about",
    target: "",
    submenu: [],
  },
  {
    id: 3,
    title: "LUI Services",
    location: "/services",
    target: "",
    submenu: [],
  },
  {
    id: 4,
    title: "LUI Hierarchy",
    location: "/lui-hierarchy",
    target: "",
    submenu: [],
  },
  {
    id: 5,
    title: "Blog",
    location: "https://loveuniversityinternational.org/read/blog/",
    target: "_blank",
    submenu: [],
  },
  {
    id: 6,
    title: "Calendar",
    location: "#",
    target: "",
    submenu: [
      {
        subtitle: "2024 Event Calendar",
        sublocation: "/calendar-2024",
      },
      {
        subtitle: "2023 Event Calendar",
        sublocation: "/calendar-2023",
      },
      {
        subtitle: "2022 Event Calendar",
        sublocation: "/calendar-2022",
      },
    ],
  },
  {
    id: 7,
    title: "Gallery",
    location: "#",
    target: "",
    submenu: [
      {
        subtitle: "Gallery 2025",
        sublocation: "/gallery-2025",
      },
      {
        subtitle: "Gallery 2024",
        sublocation: "/gallery-2024",
      },
      {
        subtitle: "Liberia Conference 2024",
        sublocation: "/liberia-conference-2024",
      },
      {
        subtitle: "LUI Visa Travelling Program",
        sublocation: "/lui-visa-travelling-program",
      },
      {
        subtitle: "Events Gallery",
        sublocation: "/events",
      },
      {
        subtitle: "LUI Celebrations",
        sublocation: "/celebrations",
      },
    ],
  },
  {
    id: 8,
    title: "Archives",
    location: "#",
    target: "",
    submenu: [
      {
        subtitle: "Celebrating Jesus in Texas, 2022",
        sublocation: "/texas-2022",
      },
      {
        subtitle: "Awards Gallery",
        sublocation: "/awards",
      },
      {
        subtitle: "Ordination Ceremony 2022",
        sublocation: "/ordination-2022",
      },
      {
        subtitle: "Main Gallery",
        sublocation: "/main-gallery",
      },
      {
        subtitle: "Nigeria Conference 2022",
        sublocation: "/nigeria-conference-2022",
      },
      {
        subtitle: "Liberia Conference 2021",
        sublocation: "/liberia-conference-2021",
      },
      {
        subtitle: "Memes Gallery",
        sublocation: "/memes-gallery",
      },
    ],
  },
  
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const activateDropDown = (submenu, title) => {
    if (selectedMenu === title) {
      setDropdownOpen(!dropdownOpen);
      return;
    }
    submenu?.length > 0 ? setDropdownOpen(true) : setDropdownOpen(false);
    // mobile
    submenu?.length > 0 ? setIsMenuOpen(true) : setIsMenuOpen(false);
    setSelectedMenu(title);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setDropdownOpen(false);
  };

  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <header className="shadow-md fixed w-full z-40 bg-white">
      {/* <div className="absolute opacity-80 bg-white w-full h-full z-40"></div> */}
      <div className="relative z-50">
        <div className="container mx-auto px-4 py-7 flex justify-between items-center ">
          <Link className="" to="/">
            <img src={logo} alt="" className="w-[200px]" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            {menus.map((menu) => (
              <div
                className="text-gray-800 hover:text-primary relative cursor-pointer"
                key={menu.id}
              >
                <Link
                  to={menu.location}
                  onClick={() => {
                    activateDropDown(menu?.submenu, menu?.title);
                  }}
                  target={menu.target}
                >
                  {menu.title}
                  {menu.submenu.length > 0 ? (
                    <BiChevronDown className="inline-block ml-1" />
                  ) : null}
                </Link>

                {menu.submenu.length > 0 &&
                dropdownOpen &&
                selectedMenu == menu.title ? (
                  <div className="absolute right-0 mt-5 min-w-[200px] bg-white border-t-3 border-primary shadow-lg">
                    {menu.submenu.map((sub, index) => (
                      <Link
                        to={sub.sublocation}
                        className="block px-4 py-3 text-gray-700 hover:bg-gray-100 text-sm border-b border-gray-100"
                        onClick={() => setDropdownOpen(false)}
                        key={index}
                      >
                        {sub.subtitle}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-gray-800 focus:outline-none cursor-pointer"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="fixed top-0 left-0 h-[100vh] w-[270px] lg:hidden bg-white py-4 px-4 shadow-lg">
            <div className="mb-12">
              <Link to="/">
                <img src={logo} alt="" className="w-[200px]" />
              </Link>
            </div>
            <div className="flex flex-col space-y-4 ">
              {menus.map((menu) => (
                <div
                  className="text-gray-800 hover:text-primary "
                  key={menu.id}
                >
                  <Link
                    to={menu.location}
                    onClick={() => {
                      activateDropDown(menu?.submenu, menu?.title);
                    }}
                    target={menu.target}
                  >
                    {menu.title}
                    {menu.submenu.length > 0 ? (
                      <BiChevronDown className="inline-block ml-1" />
                    ) : null}
                  </Link>

                  {menu.submenu.length > 0 &&
                  dropdownOpen &&
                  selectedMenu == menu.title ? (
                    <div className="pl-0">
                      {menu.submenu.map((sub, index) => (
                        <Link
                          to={sub.sublocation}
                          className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                          onClick={() => {
                            setDropdownOpen(false);
                            setIsMenuOpen(false);
                          }}
                          key={index}
                        >
                          {sub.subtitle}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
