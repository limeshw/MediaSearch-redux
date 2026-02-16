import React from "react";
import { useDispatch } from "react-redux";
import {
  removeCollection,
  removeToast,
} from "../redux/features/collectionSlice";

const CollectionCard = ({ item }) => {
  const dispatch = useDispatch();
  const removeFromCollection = (item) => {
    dispatch(removeCollection(item.id));
    dispatch(removeToast());
  };
  return (
    <div className="w-full relative aspect-square bg-gray-100 rounded-xl overflow-hidden group shadow-md hover:shadow-lg transition-shadow duration-300">
      <a target="_blank" className="block h-full w-full" href={item.url}>
        {item.type == "photo" ? (
          <img
            className="h-full w-full object-cover object-center"
            src={item.src}
            alt={item.title || "media"}
          />
        ) : null}
        {item.type == "video" ? (
          <video
            className="h-full w-full object-cover"
            autoPlay
            loop
            muted
            src={item.src}
          ></video>
        ) : null}
        {item.type == "gif" ? (
          <img
            className="h-full w-full object-cover object-center"
            src={item.src}
            alt={item.title || "gif"}
          />
        ) : null}
      </a>
      <div
        id="bottom"
        className="flex justify-between items-end gap-3 w-full px-4 py-4 absolute bottom-0 left-0 text-white bg-linear-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        <h2 className="text-sm font-semibold capitalize truncate flex-1">
          {item.title}
        </h2>
        <button
          className="bg-red-600 hover:bg-red-700 text-white rounded px-3 py-1 text-sm font-medium cursor-pointer active:scale-95 transition-colors"
          onClick={(e) => {
            e.preventDefault();
            removeFromCollection(item);
          }}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CollectionCard;
