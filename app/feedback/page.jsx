"use client";

import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addFeedback, removeFeedback } from "../redux/feedbackSlice";

export default function Feedback() {
  const [feedback, setFeedback] = useState("");
  const feed = useSelector((state) => state.feedback.list);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (feedback.trim() !== "") {
      dispatch(addFeedback(feedback));
      setFeedback("");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center" }}>Feedback Form</h1>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Enter Your Feedback"
          style={{ flexGrow: 1, padding: "10px", border: "1px solid #ccc", borderRadius: "5px" }}
        />
        <button
          onClick={handleAdd}
          style={{
            backgroundColor: "#0070f3",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add Feedback
        </button>
      </div>

      <h2>Feedbacks ({feed.length})</h2>
      <ul>
        {feed.map((item) => (
          <li key={item.id}>
            {item.text}
            {/* <button onClick={() => dispatch(removeFeedback(item.id))}>Remove</button> */}
          </li>
        ))}
      </ul>
    </div>
  );
}
