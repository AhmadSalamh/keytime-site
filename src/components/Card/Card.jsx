import "./card.scss";



const Card = ({ img, title, desc }) => {

  return (
    <div className="myCard">
      <div className="card-body">
        <img
          src={img}
          width={"80"}
          height={"80"}
          className=" object-fit-contain"
          alt={title}
        />
        <h5 className="card-title ">{title}</h5>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="71.398"
          height="4"
          viewBox="0 0 71.398 4"
        >
          <g id="Line" transform="translate(-473.948 -2791.637)">
            <line
              id="Line_4"
              data-name="Line 4"
              x2="71.398"
              transform="translate(473.948 2793.637)"
              fill="none"
              stroke="#fff"
              strokeMiterlimit="10"
              strokeWidth="4"
            />
          </g>
        </svg>
        <p className="card-text">{desc}</p>
        {/* <div className={`overlay-info `}>
          <h3>{title}</h3>
          <p>
            {desc}
          </p>
        </div> */}
      </div>
    </div>
  );
};

export default Card;
