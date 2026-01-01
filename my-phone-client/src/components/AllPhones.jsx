import { Link, useLoaderData } from "react-router-dom";

const AllPhones = () => {
  const allPhonesData = useLoaderData();
  // console.log(allPhonesData);
  return (
    <div>
      <h1 className="text-center my-5 text-3xl font-semibold">
        Available Phones {allPhonesData.length}
      </h1>
      <div className="flex flex-col justify-center items-center">
        {allPhonesData.map((phoneItem) => (
          <li key={phoneItem.id}>
            <Link to={`/phone/${phoneItem.id}`}>{phoneItem.name}</Link>
          </li>
        ))}
      </div>
    </div>
  );
};

export default AllPhones;
