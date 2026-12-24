import { useNavigate } from "react-router";
import Button from "../../components/Button/Button";

const NotFound = ({ transactionNotFound = false }) => {
  const navigate = useNavigate();

  return (
    <div className="py-10 text-center">
      <h1 className="mb-3 text-2xl font-bold text-gray-800">
        {transactionNotFound ? "Transaction Not Found" : "Page Not Found"}
      </h1>
      <p className="mb-5 text-gray-600">
        {transactionNotFound
          ? "This transaction does not exist."
          : "The page you are looking for does not exist."}
      </p>
      <Button text="Go to Home" onclick={() => navigate("/")} />
    </div>
  );
};

export default NotFound;
