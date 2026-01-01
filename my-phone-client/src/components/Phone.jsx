import { useLoaderData } from "react-router-dom";

const Phone = () => {
  const phoneData = useLoaderData();
  // console.log(phoneData);
  return (
    <div className="flex justify-center items-center m-5">
      <div className="w-72">
        <h1>{phoneData.name}</h1>
        <p>{phoneData.price}</p>
        <p>{phoneData.description}</p>
        <img src={phoneData.image} className="w-32" />
      </div>
    </div>
  );
};

export default Phone;
