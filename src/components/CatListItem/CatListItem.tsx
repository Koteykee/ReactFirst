import { Link } from "react-router-dom";
import "./CatListItem.css";

export const CatListItem = () => {
  return (
    <>
      <div className="cat-list-item">
        <div className="cat-img-wrapper">
          <img className="cat-img preview" />
          <img className="cat-img full" />
        </div>
        <Link to="/cat/id">
          <p className="cat-name"></p>
        </Link>
      </div>
    </>
  );
};
