//import { useState } from "react";
import { useState, useEffect } from "react";

export default function App() {
  // State for top-level menu and submenus
  const [menuOpen, setMenuOpen] = useState(false);
  const [open, setOpen] = useState({
    about: false,
    design: false,
    writing: false,
  });

  //Cursor
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const moveCursor = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  // Toggle the top-level menu
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);

    // Close all submenus when closing main menu
    if (menuOpen) {
      setOpen({ about: false, design: false, writing: false });
    }
  };

  // Toggle individual submenu
  const toggleSubmenu = (key) => {
    setOpen((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const [activeItem, setActiveItem] = useState("");

  function WobbleCursor() {
    //const frames = [")", "|", "(", "|"];
    const frames = ["∞", "ºo", "8", "oº", "∞", "ºo", "8", "oº"];

    {
      /*
    const frames = [
      ")",
      "}",
      "]",
      "|",
      "",
      "",
      "|",
      "[",
      "{",
      "(",
      "{",
      "[",
      "|",
      "",
      "",
      "|",
      "]",
      "}",
    ];*/
    }

    //const frames = ["b", "d", "q", "p"];
    //const frames = ["I", "V", "N", "W", "IW", "VW", "NW", "WW", "IWW", "VWW"];
    //const frames = [" .", " o", " O", " o"];
    //const frames = ["-", "~", "z", "N"];
    //const frames = [".", "!", "?", "!"];
    const [frame, setFrame] = useState(0);

    useEffect(() => {
      const interval = setInterval(() => {
        setFrame((prev) => (prev + 1) % frames.length);
      }, 120);

      return () => clearInterval(interval);
    }, []);

    //No slide - keeps spaces
    //return <span>{frames[frame]}</span>;

    //Sliding - removes spaces
    return <span className="inline-block w-4">{frames[frame]}</span>;
  }

  return (
    <div className="px-10 pt-10 pb-2 text-2xl leading-none font-['libre-baskerville'] cursor-none">
      {/* HEADER */}
      <div
        className={`cursor-pointer ${
          menuOpen ? "font-semibold" : "font-normal"
        }`}
        onClick={() => {
          toggleMenu();
          setActiveItem("menu");
        }}
      >
        8eedle{menuOpen ? "!" : "?"}
      </div>

      {/* MENU (ANIMATED CONTAINER — NO SNAP) */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {/* ABOUT */}
        <div
          onClick={() => {
            toggleSubmenu("about");
            setActiveItem("about");
          }}
          className={`cursor-pointer ${open.about ? "italic" : "font-normal"}`}
        >
          About{open.about ? ": " : "* "}
          {activeItem === "about" && <WobbleCursor />}
        </div>

        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            open.about ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div>
            <div>0wen</div>
            <div>Resume</div>
          </div>
        </div>

        {/* DESIGN */}
        <div
          onClick={() => {
            toggleSubmenu("design");
            setActiveItem("design");
          }}
          className={`cursor-pointer ${open.design ? "italic" : "font-normal"}`}
        >
          Design{open.design ? ": " : "* "}
          {activeItem === "design" && <WobbleCursor />}
        </div>

        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            open.design ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div>
            <div>Painting</div>
            <div>Drawing</div>
            <div>UIUX</div>
          </div>
        </div>

        {/* WRITING */}
        <div
          onClick={() => {
            toggleSubmenu("writing");
            setActiveItem("writing");
          }}
          className={`cursor-pointer ${
            open.writing ? "italic" : "font-normal"
          }`}
        >
          Writing{open.writing ? ": " : "* "}
          {activeItem === "writing" && <WobbleCursor />}
        </div>

        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            open.writing ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div>
            <div>Medium</div>
            <div>Stories</div>
            <div>Papers</div>
          </div>
        </div>

        {/* STATIC */}
        <div>Contact*</div>
      </div>
      <div
        className="fixed pointer-events-none z-50 opacity-80 select-none"
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
          transform: "translate(-50%, -50%)",
          //transform: "translate(-35%, -45%)"
        }}
      >
        @
      </div>
    </div>
  );
}

{
  /*
  From this point on:
  ❌ Never use {menuOpen && (...)} for anything you want animated
  */
  // for cursor ideas
  //¡™£¢∞§¶•ªº–≠œ∑´®†¥¨ˆøπ“‘«åß∂ƒ©˙∆˚¬…æ≈ç√∫˜µ≤≥÷ ˙`˚º•o.,_
}
