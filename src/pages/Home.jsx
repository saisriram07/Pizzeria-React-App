import React from "react";
import "./Home.css";

import ingredients from "../assets/ingredients.jpg";
import chef from "../assets/chef.jpg";
import delivery from "../assets/delivery.jpg";

function Home() {
  return (
    <div className="container home-page">

      {/* Our Story */}

      <div className="row">

        <div className="col-12 text-center">

          <h1 className="story-title">

            Our Story

          </h1>

        </div>

      </div>

      <div className="row">

        <div className="col-12">

          <p className="story-text">

            We believe in good. We launched Fresh Pan Pizza Best Excuse Awards
            on our Facebook fan page. Fans were given situations where they had
            to come up with wacky and fun excuses. The person with the best
            excuse won the Best Excuse Badge and won Pizzeria vouchers.

          </p>

          <p className="story-text">

            Their enthusiastic response proved that Pizzeria Fresh Pan Pizza is
            the Tastiest Pan Pizza. Ever!

          </p>

          <p className="story-text">

            Ever since we launched the Tastiest Pan Pizza, people have not been
            able to resist the softest, cheesiest, crunchiest and butteriest
            Fresh Pan Pizza.

          </p>

        </div>

      </div>

      {/* Ingredients */}

      <div className="row section-row align-items-center">

        <div className="col-md-6">

          <img
            src={ingredients}
            className="section-image"
            alt="Ingredients"
          />

        </div>

        <div className="col-md-6">

          <h2 className="section-title">

            Ingredients

          </h2>

          <p className="section-text">

            We're ruthless about goodness. We have no qualms about tearing up a
            day-old lettuce leaf or steaming a baby carrot. Cut. Chop. Steam.
            Stir. While they're still young and fresh – that's our motto.

          </p>

        </div>

      </div>

      {/* Chefs */}

      <div className="row section-row align-items-center">

        <div className="col-md-6">

          <h2 className="section-title">

            Our Chefs

          </h2>

          <p className="section-text">

            They make sauces sing and salads dance. They create magic with
            skill, knowledge, passion and stirring spoons.

          </p>

        </div>

        <div className="col-md-6 text-end">

          <img
            src={chef}
            className="section-image"
            alt="Chef"
          />

        </div>

      </div>

      {/* Delivery */}

      <div className="row section-row align-items-center">

        <div className="col-md-6">

          <img
            src={delivery}
            className="section-image"
            alt="Delivery"
          />

        </div>

        <div className="col-md-6">

          <h2 className="section-title">

            45 min delivery

          </h2>

          <p className="section-text">

            Fresh pizzas delivered hot and delicious within 45 minutes.

          </p>

        </div>

      </div>

    </div>
  );
}

export default Home;