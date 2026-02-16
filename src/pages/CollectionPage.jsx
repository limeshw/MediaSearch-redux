import { useDispatch, useSelector } from "react-redux";
import CollectionCard from "../components/CollectionCard";
import {
  clearCollection,
  clearCollectionToast,
} from "../redux/features/collectionSlice";

const CollectionPage = () => {
  const collection = useSelector((state) => state.collection.items);

  const dispatch = useDispatch();

  const clearAll = () => {
    dispatch(clearCollection());
    dispatch(clearCollectionToast());
  };

  return (
    <div className="overflow-auto py-7 px-10">
      {collection.length > 0 ? (
        <div className="flex justify-between mb-6">
          <h2 className="text-xl font-medium">Your Collection</h2>
          <button
            onClick={() => {
              clearAll();
            }}
            className="active:scale-95 transition cursor-pointer bg-red-600 px-5 py-2 text-base font-medium rounded"
          >
            Clear Collection
          </button>
        </div>
      ) : (
        <h2 className="text-xl font-medium">Collection is Empty</h2>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 w-full">
        {collection.map((item) => {
          return <CollectionCard key={item.id} item={item} />;
        })}
      </div>
    </div>
  );
};

export default CollectionPage;
