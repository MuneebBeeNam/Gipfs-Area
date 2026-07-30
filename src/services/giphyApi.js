import axios from "axios";

const API_KEY = import.meta.env.VITE_GIPHY_API_KEY;
const BASE_URL = "https://api.giphy.com/v1/gifs";

const giphyApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

const handleApiLimitReached = () => {
  alert("API limit reached. Please wait 1 hour before using it again");
}

export const fetchTrendingGifs = async (offset = 0) => {
  try {
    const response = await giphyApi.get("/trending", {
    params: { limit: 20, offset },
  });
  return response;
  } catch(error) {
    if(error.response || error.response.status === 429) {
      handleApiLimitReached();
    } else {
      console.error("Error fetching trending GIfs", error)
    }
  }
};

export const searchGifs = async (query, offset = 0) => {
  try {
    const response = await giphyApi.get("/search", { params: { q: query, limit: 20, offset } });
    return response;
  } catch(error) {
    if (error.response || error.response.status === 429) {
      handleApiLimitReached();
    } else {
      console.error("Could search the required GIFs", error);
    }
  }
};

export const fetchRandomGifs = async () => {
  const promises = Array.from({ length: 20 }).map(() =>
    giphyApi.get("/random")
  );
  const responses = await Promise.all(promises);
  return responses.map((response) => response.data.data);
};
