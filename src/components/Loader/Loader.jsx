import './Loader.css'
const Loader = ({ borderCol }) => {
  return (
    <span className="loader" style={{ borderColor: borderCol }}></span>
  )
}

export default Loader