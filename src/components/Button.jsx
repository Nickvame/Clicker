import burga from "../assets/images/icons/burger.png"

const Button = ({ onClick }) => {
  return (
    <button className="btn" onClick={onClick}>
      <img src={burga} alt="burger" />
    </button>
  );
};
export default Button;