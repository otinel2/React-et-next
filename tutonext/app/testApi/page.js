"use client"
import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
// https://dumbstockapi.com/stock?exchanges=NYSE

const page = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const reponse = await axios.get("https://dumbstockapi.com/stock?exchanges=NYSE");
        setData(reponse.data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      {loading ? (
        <p>chargement...</p>
      ) : (
        <ul>
            {data && data.map(item => (
                <li key={item.ticker}>{item.name}</li>
            ))}
        </ul>
      )}
    </div>
  );
};

export default page;
