import { notFound, redirect } from 'next/navigation';
import { studies, studyHref } from '@/lib/work-archive';

export default async function StudyPage({params}: {params:Promise<{study:string}>}) {
  const {study}=await params;
  if (!studies.some(p=>p.slug===study)) notFound();
  redirect(studyHref(study));
}
