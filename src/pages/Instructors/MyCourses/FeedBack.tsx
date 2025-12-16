import { feedbackData } from "../../../data/data";
import StarRating from "./StarRating";

const FeedbackTab = () => {
  return (
    <div className="mt-4 space-y-6">
      {feedbackData.map((item) => (
        <div
          key={item.id}
          className="p-4 bg-white shadow-sm rounded-lg"
          style={{ border: "1px solid #E1E1E1" }} // <-- Updated stroke
        >
          <h3 className="font-semibold">{item.name}</h3>

          <p className="text-gray-700 mt-1 whitespace-pre-line">
            {item.feedback}
          </p>

          <div className="flex items-center mt-3">
            <span className="font-semibold text-lg mr-2">
              {item.rating}.0
            </span>
            <StarRating rating={item.rating} />
          </div>

          <p className="text-gray-500 text-sm mt-2">{item.date}</p>
        </div>
      ))}
    </div>
  );
};

export default FeedbackTab;
