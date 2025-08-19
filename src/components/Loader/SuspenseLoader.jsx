import gifLoader from '../../assets/videos/loader.gif'
import { useState, useEffect } from "react";

export default function SuspenseLoader() {
  const [showLoader, setShowLoader] = useState(true);
  useEffect(() => {
    setShowLoader(true);
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    showLoader && (
      <div className="preloder" >
        <div className="sus-loder">
          <img src={gifLoader} width={"100px"} height={"100px"} alt="keytime logo loader" />
        </div>
      </div >
    )
  );
}
