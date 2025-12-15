import { Link } from "react-router-dom";
import "./RandomCat.css";

export const RandomCat = () => {
  return (
    <>
      <Link to="/cat/random">
        <h2 className="random-cat">Random Cat</h2>
      </Link>
    </>
  );
};
