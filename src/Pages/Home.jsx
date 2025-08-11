import React, { useState, useRef } from "react";

const Home = () => {
  const [noPos, setNoPos] = useState({ top: 25, left: 160 });
  const noBtnRef = useRef(null);

  const moveNoButton = () => {
    const container = noBtnRef.current.parentElement;
    const maxX = container.offsetWidth - noBtnRef.current.offsetWidth;
    const maxY = container.offsetHeight - noBtnRef.current.offsetHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    setNoPos({ top: randomY, left: randomX });
  };

  const sayYes = () => {
    alert("Anh yêu em ❤️");
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100 bg-light">
      <h3 className="mb-4 text-center">
        Em có đồng ý làm người anh yêu không ?
      </h3>

      <div
        className="position-relative bg-white rounded shadow p-4"
        style={{ width: "260px", height: "200px" }}
      >
        <button onClick={sayYes} className="btn btn-success me-3">
          Em đồng ý
        </button>
        <button
          ref={noBtnRef}
          onMouseEnter={moveNoButton}
          onClick={moveNoButton}
          style={{
            position: "absolute",
            top: `${noPos.top}px`,
            left: `${noPos.left}px`,
          }}
          className="btn btn-danger"
        >
          Không
        </button>
      </div>
    </div>
  );
};

export default Home;
