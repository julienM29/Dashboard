import { useState, useEffect } from "react";

const ScreenSizeIndicator = () => {
  const [width, setWidth] = useState(window.innerWidth);
  const [screen, setScreen] = useState(getScreenSize(window.innerWidth));

  function getScreenSize(width) {
    if (width < 340) return "xs";       // <640px
    if (width < 640) return "sm";       // <640px
    if (width < 768) return "md";       // 640-767px
    if (width < 1024) return "lg";      // 768-1023px
    if (width < 1280) return "xl";      // 1024-1279px
    return "2xl";                    // >=1280px
  }

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
      setScreen(getScreenSize(window.innerWidth));
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 p-2 bg-gray-800 text-white rounded shadow-lg text-sm z-120">
      <p>Width: {width}px</p>
      <p>Tailwind screen: {screen}</p>
    </div>
  );
};

export default ScreenSizeIndicator;
