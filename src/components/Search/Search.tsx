import { Link } from "react-router-dom";
import "./Search.css";

export const Search = () => {
  return (
    <>
      <div className="search-wrapper">
        <input
          type="text"
          className="search"
          placeholder="Search for a cat breed"
        />
        <ul className="cats-container">
          <p className="error">
            Sorry, something went wrong, please try again.
          </p>
          <p className="error">No results found.</p>
          <div>
            <li className="cat">
              <Link to="/cat/id"></Link>
            </li>
          </div>
        </ul>
      </div>
    </>
  );
};
