import { BreedChars } from "../BreedChars/BreedChars";
import "./CatPage.css";

export const CatPage = () => {
  return (
    <>
      <div className="cat">
        <h2 className="cat-name"></h2>
        <hr />
        <div className="cat-container">
          <div>
            <div className="description">
              <p></p>
            </div>
            <div>
              <BreedChars />
            </div>
            <div className="links-container">
              <hr />
              <p>Click below if you want to know even more about this breed!</p>
              <hr />
              {/* <a
            
            >Vetstreet</a
          > */}
              <br />
              {/* <a
            
            >Vcahospitals</a
          > */}
            </div>
          </div>
          <div>
            <img alt="Cat Photo" className="cat-img" />
            <p>Temperament: </p>
            <p>Origin: </p>
            <p>Weight: kg</p>
            <p>Life span: years</p>
          </div>
        </div>
      </div>
    </>
  );
};
