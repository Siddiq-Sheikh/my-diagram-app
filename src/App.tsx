import DiagramGen from './DiagramGen';
import './App.css';

function App() {
  // 1. I saved your exact JSON here in a variable
  const rideSharingData = {
    "nodes": [
      { "id": "1", "type": "input", "data": { "label": "Start" }, "position": { "x": 0, "y": 0 } },
      { "id": "2", "data": { "label": "User Login via OTP" }, "position": { "x": 0, "y": 0 } },
      { "id": "3", "data": { "label": "Enter Pickup & Destination" }, "position": { "x": 0, "y": 0 } },
      { "id": "4", "data": { "label": "Fare Estimation" }, "position": { "x": 0, "y": 0 } },
      { "id": "5", "data": { "label": "Wallet Check" }, "position": { "x": 0, "y": 0 } },
      { "id": "6", "data": { "label": "Add Money Prompt" }, "position": { "x": 0, "y": 0 } },
      { "id": "7", "data": { "label": "Search Drivers within 5km" }, "position": { "x": 0, "y": 0 } },
      { "id": "8", "data": { "label": "Send Request to Nearest Driver" }, "position": { "x": 0, "y": 0 } },
      { "id": "9", "data": { "label": "Driver Acceptance" }, "position": { "x": 0, "y": 0 } },
      { "id": "10", "data": { "label": "Next Nearest Driver" }, "position": { "x": 0, "y": 0 } },
      { "id": "11", "data": { "label": "No Drivers Available" }, "position": { "x": 0, "y": 0 } },
      { "id": "12", "data": { "label": "Ride Status: On the Way" }, "position": { "x": 0, "y": 0 } },
      { "id": "13", "data": { "label": "Ride Status: In Progress" }, "position": { "x": 0, "y": 0 } },
      { "id": "14", "data": { "label": "Route Monitoring" }, "position": { "x": 0, "y": 0 } },
      { "id": "15", "data": { "label": "Payment Deduction" }, "position": { "x": 0, "y": 0 } },
      { "id": "16", "data": { "label": "Rating System" }, "position": { "x": 0, "y": 0 } },
      { "id": "17", "data": { "label": "Ride Completion" }, "position": { "x": 0, "y": 0 } },
      { "id": "18", "type": "output", "data": { "label": "End Insufficient Funds" }, "position": { "x": 0, "y": 0 } },
      { "id": "19", "type": "output", "data": { "label": "End No Drivers" }, "position": { "x": 0, "y": 0 } },
      { "id": "20", "type": "output", "data": { "label": "End Complete" }, "position": { "x": 0, "y": 0 } }
    ],
    "edges": [
      { "id": "e1-2", "source": "1", "target": "2", "animated": true },
      { "id": "e2-3", "source": "2", "target": "3", "animated": true },
      { "id": "e3-4", "source": "3", "target": "4", "animated": true },
      { "id": "e4-5", "source": "4", "target": "5", "animated": true },
      { "id": "e5-6", "source": "5", "target": "6", "label": "Insufficient", "animated": true },
      { "id": "e5-7", "source": "5", "target": "7", "label": "Sufficient", "animated": true },
      { "id": "e6-5", "source": "6", "target": "5", "label": "Added", "animated": true },
      { "id": "e6-18", "source": "6", "target": "18", "label": "Declined", "animated": false },
      { "id": "e7-8", "source": "7", "target": "8", "animated": true },
      { "id": "e8-9", "source": "8", "target": "9", "animated": true },
      { "id": "e8-11", "source": "8", "target": "11", "label": "No Driver", "animated": false },
      { "id": "e9-12", "source": "9", "target": "12", "label": "Accepted", "animated": true },
      { "id": "e9-10", "source": "9", "target": "10", "label": "Rejected", "animated": false },
      { "id": "e10-8", "source": "10", "target": "8", "animated": true },
      { "id": "e10-11", "source": "10", "target": "11", "label": "No More Drivers", "animated": false },
      { "id": "e11-19", "source": "11", "target": "19", "animated": false },
      { "id": "e12-13", "source": "12", "target": "13", "label": "Picked Up", "animated": true },
      { "id": "e13-14", "source": "13", "target": "14", "animated": true },
      { "id": "e14-15", "source": "14", "target": "15", "animated": true },
      { "id": "e15-16", "source": "15", "target": "16", "animated": true },
      { "id": "e16-17", "source": "16", "target": "17", "animated": true },
      { "id": "e17-20", "source": "17", "target": "20", "animated": true }
    ]
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Smart Ride-Sharing System</h1>
      {/* 2. I pass it directly to the component */}
      <DiagramGen data={rideSharingData} />
    </div>
  );
}

export default App;