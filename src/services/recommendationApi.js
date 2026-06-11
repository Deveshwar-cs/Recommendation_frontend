import axios from "axios";

const API_URL = "http://localhost:5000/api/recommendation";

export const getRecommendations = async (query) => {
  const response = await axios.post(API_URL, {
    query,
  });

  return response.data;
};
