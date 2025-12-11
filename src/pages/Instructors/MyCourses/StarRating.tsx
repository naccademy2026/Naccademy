import FilledStar from "../../../assets/icons/state_Starfilled.svg";
import HollowStar from "../../../assets/icons/state_HollowStar.svg";

const StarRating = ({ rating }: { rating: number }) => {
  return (
    
    <div className="flex">
      {[1, 2, 3, 4, 5].map((num) => (
        <img
          key={num}
          src={rating >= num ? FilledStar : HollowStar}
          alt="star"
          width={20}
          height={20}
          style={{ marginRight: "4px" }}
        />
      ))}
    </div>
  );
};

export default StarRating;
