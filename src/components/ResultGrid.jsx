import React, { useEffect } from "react";
import { fetchPhotos, fetchVideos, fetchGifs } from "../api/mediaApi";
import {
  setQuery,
  setResults,
  setLoading,
  setError,
} from "../redux/features/searchSlice";
import { useDispatch, useSelector } from "react-redux";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
  const { query, activeTab, results, loading, error } = useSelector(
    (store) => store.search,
  );
  const dispatch = useDispatch();

  useEffect(
    function () {
      if (!query) return;
      const getData = async () => {
        try {
          dispatch(setLoading());
          let data = [];

          if (activeTab == "photos") {
            let response = await fetchPhotos(query);
            // console.log(response.results);

            data = response.results.map((item) => ({
              id: item.id,
              type: "photo",
              title: item.alt_description,
              thumbnail: item.urls.small,
              src: item.urls.full,
              url: item.links.html,
            }));
          }
          if (activeTab == "videos") {
            let response = await fetchVideos(query);
            // console.log(response.videos);

            data = response.videos.map((item) => ({
              id: item.id,
              type: "video",
              title: item.user.name || "video",
              thumbnail: item.image,
              src: item.video_files[0].link,
              url: item.url,
            }));
            console.log(data);
          }
          if (activeTab == "gif") {
            let response = await fetchGifs(query);
            // console.log(response.data);

            data = response.data.map((item) => ({
              id: item.id,
              type: "gif",
              title: item.title,
              thumbnail: item.images.fixed_height_still.url,
              src: item.images.fixed_height.url, // or original.url
              // src: item.images.fixed_height.mp4
              url: item.url,
            }));
          }
          // console.log(data);
          dispatch(setResults(data));
        } catch (error) {
          dispatch(setError(error.message));
        }
      };
      getData();
    },
    [query, activeTab, dispatch],
  );

  if (error) return <h1>Error</h1>;
  if (loading) return <h1>Loading...</h1>;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-5 w-full">
      {results.map((item) => {
        return <ResultCard key={item.id} item={item} />;
      })}
    </div>
  );
};

export default ResultGrid;
