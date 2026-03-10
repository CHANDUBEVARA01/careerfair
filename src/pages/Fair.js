import React from "react";
import Booth from "../components/Booth";
import ResumeUpload from "../components/ResumeUpload";
import Chat from "../components/Chat";

const companies = [
  { name: "TechCorp", description: "Innovative software solutions." },
  { name: "HealthPlus", description: "Healthcare and biotech careers." },
  { name: "EduWorld", description: "Opportunities in education and training." }
];

function Fair() {
  return (
    <div className="p-6 space-y-8">
      <h2 className="text-2xl font-semibold">Career Fair Booths</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {companies.map((c, i) => (
          <Booth key={i} company={c} />
        ))}
      </div>
      <div className="flex flex-col md:flex-row md:space-x-6 space-y-6 md:space-y-0">
        <ResumeUpload />
        <Chat />
      </div>
    </div>
  );
}

export default Fair;