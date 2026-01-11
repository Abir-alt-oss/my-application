import logo from "./logo.svg";
import "./App.css";

import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    // Initial state definition
    this.state = {
      // Person object
      person: {
        fullName: "Arya Stark",
        bio: "A skilled warrior from House Stark.",
        imgSrc:
          "https://upload.wikimedia.org/wikipedia/en/3/39/Arya_Stark-Maisie_Williams.jpg",
        profession: "Assassin",
      },
      shows: false, // Boolean to toggle profile display
      time: 0, // Time since component was mounted (in seconds)
    };
  }

  // Lifecycle method: runs after component is mounted
  componentDidMount() {
    // Set interval to update time every second
    this.interval = setInterval(() => {
      this.setState({ time: this.state.time + 1 });
    }, 1000);
  }

  // Lifecycle method: cleanup when component unmounts
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  // Method to toggle show state
  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { person, shows, time } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h1>Checkpoint React State & Lifecycle</h1>

        {/* Button to toggle profile */}
        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {/* Display time since component mounted */}
        <p>Component mounted since: {time} seconds</p>

        {/* Conditional rendering */}
        {shows && (
          <div style={{ marginTop: "20px" }}>
            <img
              src={person.imgSrc}
              alt="profile"
              style={{ width: "200px", borderRadius: "10px" }}
            />
            <h2>{person.fullName}</h2>
            <p>
              <strong>Bio:</strong> {person.bio}
            </p>
            <p>
              <strong>Profession:</strong> {person.profession}
            </p>
          </div>
        )}
      </div>
    );
  }
}

export default App;
