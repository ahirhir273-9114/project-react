import Nav from "./Nav";
import Side from "./Side";
import './Team.css';

function Team() {
  return (
    <div className="team">
      <div className="s1">
        <Nav />
        {/* <Side/> */}
        <div className="ani">
          <div className="our">
            <h1>OUR TEAM</h1>
          </div>
          <div className="pic p1">
            <div className="txt">
              <h2>Owen Wilson</h2>
              <h3>Actor and Screenwriter</h3>
              <h3>Age:57years</h3>
            </div>
          </div>
          <div className="pic p2">
            <div className="txt">
              <h2>Bonnie Hunt</h2>
              <h3>Actress and Comedian</h3>
              <h3>Age:64years</h3>
            </div>
          </div>
          <div className="pic p3">
            <div className="txt">
              <h2>Paul Newman</h2>
              <h3>Actor</h3>
              <h3>Born:26 jan 1925</h3>
              <h3>Died:26 sept 2008</h3>
            </div>
          </div>
          <div className="pic p4">
            <div className="txt">
              <h2>Larry the Cable Guy</h2>
              <h3>Comedian and Actor</h3>
              <h3>Age:62years</h3>
            </div>
          </div>
          <div className="pic p5">
            <div className="txt">
              <h2>John Ratzenberger</h2>
              <h3>Actor</h3>
              <h3>Age:78years</h3>
            </div>
          </div>
          <div className="pic p6">
            <div className="txt">
              <h2>Joe Ranft</h2>
              <h3>Animator and Screenwriter</h3>
              <h3>Born:13mar1960</h3>
              <h3>Died:16aug2005</h3>
            </div>
          </div>
          <div className="pic p7">
            <div className="txt">
              <h2>Tony Shalhoub</h2>
              <h3>Actor</h3>
              <h3>Age:72years</h3>
            </div>
          </div>
          <div className="pic p8">
            <div className="txt">
              <h2>Guido Quaroni</h2>
              <h3>Actor</h3>
              <h3>Age:58years</h3>              
            </div>
          </div>
          <div className="pic p9">
            <div className="txt">
              <h2>Tim Allen</h2>
              <h3>Actor and Comedian</h3>
              <h3>Age:72years</h3>
            </div>
          </div>
          <div className="pic p10">
            <div className="txt">
              <h2>Katherine Helmond</h2>
              <h3>Actress</h3>
              <h3>Born:5 july 1929</h3>
              <h3>Died:23 feb 2019</h3>
            </div>
          </div>
          <div className="pic p11">
            <div className="txt">
              <h2>George Carlin</h2>
              <h3>Comedian and Social Critic</h3>
              <h3>Born:12 May 1937</h3>
              <h3>Died:22 June 2008</h3>
            </div>
          </div>
          <div className="pic p12">
            <div className="txt">
              <h2>Michael Wallis</h2>
              <h3>Journalist</h3>
              <h3>Age:80years</h3>
            </div>
          </div>
        </div>
      </div>
      <div className="s2">
        <div className="car"></div>
      </div>
    </div>
  );
}

export default Team;
