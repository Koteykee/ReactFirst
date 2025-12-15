import { CatListItem } from "../CatListItem/CatListItem";
import "./CatsList.css";

export const CatsList = () => {
  return (
    <>
      <div className="cats-container">
        <ul className="cats-list">
          <li>
            <CatListItem />
          </li>
        </ul>
      </div>
    </>
  );
};
