/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import { Metadata, ResolvingMetadata } from "next";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

type TProps = {
  params: { id: string };
};

export default async function CarDetailsPage({ params }: TProps) {
  const res = await fetch(`${process.env.serverUrl}/cars/${params.id}`, {
    next: { tags: ["car"] },
  });
  const { data } = await res.json();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card className="overflow-hidden relative">
        {/* Image */}
        <div className="relative w-full h-[400px]">
          <Image
            src={data?.image || "/placeholder-car.jpg"}
            alt={data?.name || "Car image"}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        {/* Header */}
        <CardHeader className="absolute top-4 left-4 z-10 text-white">
          <p className="uppercase text-xs text-white/70">
            Rating: {data?.rating}
          </p>
          <h2 className="text-3xl font-bold">{data?.name}</h2>
        </CardHeader>

        {/* Footer */}
        <CardFooter className="absolute bottom-0 left-0 right-0 bg-black/40 backdrop-blur-sm text-white flex justify-between items-center p-4">
          <div>
            <p className="text-sm font-semibold">Brand: {data?.brand}</p>
            <p className="text-xs text-white/80">Color: {data?.color}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold">
              Price: ${data?.price || "N/A"}
            </p>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}

type Props = {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

export async function generateMetadata(
  { params }: Props,
  _parent: ResolvingMetadata
): Promise<Metadata> {
  const res = await fetch(`${process.env.serverUrl}/cars/${params.id}`, {
    next: { tags: ["car"] },
  });
  const { data } = await res.json();

  return {
    title: data?.name ? `${data.name} | Car Details` : "Car Details",
    description: data?.brand
      ? `Explore detailed specs of ${data.brand} ${data.name}`
      : "Car details and specifications",
  };
}

export async function generateStaticParams() {
  const data = await fetch(`${process.env.serverUrl}/cars`).then((res) =>
    res.json()
  );
  
  return data?.data?.map((d: any) => ({
    id: String(d._id),
  }));
}
