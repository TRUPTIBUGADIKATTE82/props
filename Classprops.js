import React, { Component } from 'react';

class Classprops extends Component {
  render() {
    return (
      <div>
        <h1>CBKPC KLE Chikodi</h1>
        <h2>
          Hello {this.props.name} from {this.props.place}
        </h2>
        <p>{this.props.children}</p>
      </div>
    );
  }
}

export default Classprops;
