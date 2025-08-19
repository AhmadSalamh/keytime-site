import "./PartnerSlider.scss";

const PartnerSlider = ({ partner, nextButton, prevButton }) => {

  return (
    <div className="partner-slider position-relative">
      <div className="mySlider d-flex">
        {partner.partner_images.map((img, index) => (
          <div key={index}>
            <img src={img.img} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PartnerSlider;