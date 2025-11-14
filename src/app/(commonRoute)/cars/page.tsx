export default async function page() {
  const data = await fetch("http://localhost:5001/api/v1/cars", {
    cache: "force-cache" ,
  });
  const cars = await data.json();
  console.log(cars);

  return <div>car page</div>;
}
