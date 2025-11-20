/* eslint-disable @typescript-eslint/no-explicit-any */
import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

export default async function page() {
  const res = await fetch(`${process.env.serverUrl}/cars?limit=200`, {
    next: { revalidate: 60 },
  });
  const { data } = await res.json();
  return (
    <div>
      <p className="text-center mt-6 mb-14">All Cars</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
        {data?.map((item: any) => (
          <Card key={item._id} className="w-full h-[300px] ">
            <CardHeader className="absolute z-10 top-1 flex-col items-start">
              <p className="text-tiny text-white/60 uppercase font-bold">
                {" "}
                rating: {item.rating}
              </p>
              <h4 className="text-white font-extrabold text-2xl">
                {item.name}
              </h4>
            </CardHeader>
            {/* <Image
              alt="Card example background"
              className="z-0 w-full h-full scale-125 -translate-y-6 object-cover"
              src={item?.image}
              width={400}
              height={400}
            /> */}
            <div>
              <p className="text-white font-bold text-tiny">
                brand: {item.brand}
              </p>
              <p className="text-white text-tiny">Color: {item.color}</p>
            </div>
            <Link href={`cars/${item._id}`}>View Details</Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
