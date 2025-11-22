import React from 'react';
import Functionprops from './Functionprops';
import Classprops from './Classprops';

class App extends React.Component {
  render() {
    return (
      <center>
        <div>
          {/* First Class Component */}
          <Classprops name="Learner 1" place="Place A">
            <button>Child Component</button>
          </Classprops>

          {/* Second Class Component */}
          <Classprops name="Learner 2" place="Place B">
            <button>Click</button>
          </Classprops>

          {/* Functional Component */}
          <Functionprops name="Learner 3" place="Place C" />
        </div>
      </center>
    );
  }
}

export default App;




