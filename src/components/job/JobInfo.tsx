import type { Job } from "@/api/jobs";

const JobInfo = ({ job }: { job: Job }) => {
  const { responsibilities, qualifications, benefits } = job;
  return (
    <>
      <h2 className="text-xl font-bold">Über diesen Job</h2>
      <div>{job.short_intro}</div>
      <div className="mt-4">
        <h3 className="font-bold">Deine Aufgaben</h3>
        <ul className="">
          {responsibilities.map((r) => (
            <li key={r}>• {r}</li>
          ))}
        </ul>
      </div>
      <div className="mt-4">
        <h3 className="font-bold">Was bringst du mit</h3>
        <ul className="">
          {qualifications.map((q) => (
            <li key={q}>• {q}</li>
          ))}
        </ul>
      </div>
      <div className="mt-4">
        <h3 className="font-bold">Was bieten wir dir</h3>
        <ul className="">
          {benefits && benefits.map((b) => <li key={b}>• {b}</li>)}
        </ul>
      </div>
    </>
  );
};
export default JobInfo;
