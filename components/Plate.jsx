// Номерний знак AUTOPLIK — логотип сайту
export default function Plate({ size = 'small' }) {
  return (
    <span className={`plate plate--${size}`}>
      <span className="plate__country">PL</span>
      <span className="plate__number">AUTOPLIK</span>
    </span>
  );
}
