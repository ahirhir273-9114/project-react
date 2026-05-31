import React from 'react'
import './Car.css';
import Nav from './Nav';
import b from "./5bbc0cba4f5e7-removebg-preview.png"
import a from "./Video Project 11.mp4"
import { BiMoviePlay } from "react-icons/bi";
function Car() {
  return (
    <div className='car'>
      <div className='s1'>
        <Nav />
        <div className='main'>
          <div className='part1'>
            <div className='vi'>
              <video autoPlay muted loop>
                <source src={a}></source>
              </video>
            </div>
            <div className='link'>
              <button><a href='https://www.hotstar.com/in/movies/cars/1260017229?search_query=cars' target='blank' style={{ textDecoration: "none" }}>WATCH NOW <BiMoviePlay className='icon' /></a></button>
            </div>
            <div className='p'>
              <img src={b} alt=''></img>
            </div>

          </div>
          <div className='para'>
            <p>Cars is a 2006 American animated sports comedy film produced by Pixar Animation Studios for Walt Disney Pictures. Directed by John Lasseter, who co-wrote it with Joe Ranft, Dan Fogelman, Kiel Murray, Phil Lorin, and Jorgen Klubien, the film stars Paul Newman (in his final film role) and Owen Wilson, alongside an ensemble voice cast consisting of Bonnie Hunt, Larry the Cable Guy, Tony Shalhoub, Cheech Marin, Michael Wallis, George Carlin, Paul Dooley, Jenifer Lewis, Guido Quaroni, Michael Keaton, Katherine Helmond, John Ratzenberger and Richard Petty.</p>
            <p>Set in a world populated entirely by anthropomorphic vehicles, the film follows a young self-obsessed racecar named Lightning McQueen who, on the way to the most important race of his life, becomes stranded in a forgotten town along U.S. Route 66 called Radiator Springs, where he learns about friendship and begins to reevaluate his priorities.</p>
            <p>Development for Cars started in 1998, after finishing the production of A Bug's Life, with a new script titled The Yellow Car, which was about an electric car living in a gas-guzzling world with Klubien writing. It was announced that the producers agreed that it could be the next Pixar film after A Bug's Life, scheduled for a 1999 release, particularly around June 4; the idea was later scrapped in favor of Toy Story 2. Shortly after, production was resumed with major script changes. The film was inspired by Lasseter's experiences on a cross-country road trip. Randy Newman composed the film's score, while artists such as Sheryl Crow, Rascal Flatts, John Mayer and Brad Paisley contributed to the film's soundtrack. Cars ultimately served as the final film independently produced by Pixar after its purchase by Disney in January 2006.</p>
            <p>Cars premiered on May 26, 2006, at Lowe's Motor Speedway in Concord, North Carolina and was theatrically released in the United States on June 9, to generally positive reviews and commercial success, grossing $462 million worldwide against a budget of $120 million, becoming the sixth-highest-grossing film of 2006. It received two nominations at the 79th Academy Awards, including Best Animated Feature, but lost to Happy Feet (but won both the Annie Award for Best Animated Feature and the Golden Globe Award for Best Animated Feature Film). The film was dedicated to Ranft, who died in a car crash during the film's production.</p>
          </div>
        </div>
      </div>


    </div>
  )
}

export default Car
