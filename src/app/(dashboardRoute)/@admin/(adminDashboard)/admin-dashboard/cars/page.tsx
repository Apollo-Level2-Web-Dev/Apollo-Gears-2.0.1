import Link from "next/link";

export default async function CarsPage() {
  const cars = [
    { id: 1, name: "Toyota Prius", model: "2020" },
    { id: 2, name: "Honda Civic", model: "2021" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Cars List</h1>

      <ul className="space-y-3">
        {cars.map((car) => (
          <li
            key={car.id}
            className="p-4 bg-white rounded shadow flex justify-between"
          >
            <div>
              <p className="font-semibold">{car.name}</p>
              <p className="text-gray-500">Model: {car.model}</p>
            </div>

            {/* Modal Link */}
            <Link
              href={`/admin-dashboard/cars/(..)${car.id}`}
              className="text-blue-600 underline"
            >
              View
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
