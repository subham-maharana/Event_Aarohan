import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GymDetailsView } from "@/components/GymDetailsView";
import { getAllGymDetailIds, getGymDetailById } from "@/data/gymDetails";

interface GymPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getAllGymDetailIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: GymPageProps): Promise<Metadata> {
  const { id } = await params;
  const detail = getGymDetailById(id);

  if (!detail) {
    return {
      title: "Gym not found | ΛΛROHΛN Race Prep",
    };
  }

  return {
    title: `${detail.name}${detail.area ? ` · ${detail.area}` : ""} | ΛΛROHΛN Race Prep`,
    description:
      detail.aboutText ||
      `${detail.name} HYROX training and simulation listings in ${detail.cityLabel}.`,
  };
}

export default async function GymDetailPage({ params }: GymPageProps) {
  const { id } = await params;
  const detail = getGymDetailById(id);

  if (!detail) {
    notFound();
  }

  return <GymDetailsView detail={detail} />;
}
