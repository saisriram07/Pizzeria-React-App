import React from "react";
import "./Home.css";

import ingredients from "../assets/ingredients.jpg";
import chef from "../assets/chef.jpg";
import delivery from "../assets/delivery.jpg";

function Home() {
  return (
    <div className="container home-page">

      {/* ================= Our Story ================= */}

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
            the Tastiest Pan Pizza Ever! Since then, our mission has been to
            serve pizzas prepared with premium ingredients, fresh vegetables,
            delicious sauces, and perfectly baked crusts. Every pizza is made
            with passion so that every bite delivers an unforgettable taste.
          </p>

          <p className="story-text">
            Ever since we launched the Tastiest Pan Pizza, people have not been
            able to resist the softest, cheesiest, crunchiest and butteriest
            Fresh Pan Pizza. Whether it is a family dinner, birthday
            celebration, office party, or weekend gathering, Pizzeria has
            become the perfect destination for delicious food and memorable
            moments.
          </p>

          <p className="story-text">
            At Pizzeria, quality is our highest priority. We carefully select
            the finest ingredients, maintain strict hygiene standards, and
            continuously innovate our menu to bring exciting new flavours to
            our customers. Every order reflects our passion for delivering
            happiness through great food and outstanding service.
          </p>

        </div>

      </div>

      {/* ================= Ingredients ================= */}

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
            We're ruthless about goodness. We have no qualms about baking up a
            day-old lettuce leaf straight from the fields or cleaning a baby
            carrot. Cut. Chop. Steam. Stir. While they're still young and
            fresh—that's our motto. We use premium cheese, fresh vegetables,
            aromatic herbs, rich sauces, and carefully selected spices to
            create pizzas that are fresh, delicious, and full of flavour in
            every bite.
          </p>

        </div>

      </div>

      {/* ================= Our Chefs ================= */}

      <div className="row section-row align-items-center">

        <div className="col-md-6">

          <h2 className="section-title">
            Our Chefs
          </h2>

          <p className="section-text">
            Our chefs make sauces sing and salads dance. They create magic with
            skill, knowledge, passion, and years of culinary expertise. Every
            pizza is handcrafted with precision to ensure the perfect
            combination of crispy crust, rich toppings, melted cheese, and
            delicious flavours that keep customers coming back again and again.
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

      {/* ================= Delivery ================= */}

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
            Fresh pizzas are delivered hot and delicious within 45 minutes. Our
            dedicated delivery team ensures every order reaches your doorstep
            quickly, safely, and fresh from the oven. We value your time and
            strive to provide a fast, reliable, and satisfying dining
            experience every single time.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Home;