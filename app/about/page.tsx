import React from 'react';
import Image from 'next/image';
import { FaLinkedin } from 'react-icons/fa';
import { teamData } from '@/data/teamData';

const AboutPage = () => {
  return (
    <div className="min-h-screen pt-20 pb-10 px-4 bg-black text-white">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">About ReelsPro</h1>

        <div className="space-y-6">
          <section className="bg-gray-900 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4 text-blue-500">Our Story</h2>
            <p className="text-gray-300">
              ReelsPro was built by Team TechMatrix Solvers with a vision to create a safe, modern platform where
              creators can share short-form videos freely with AI-assisted moderation and support.
            </p>
          </section>

          <section className="bg-gray-900 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4 text-blue-500">Hack SRIT 2025 Winner</h2>
            <p className="text-gray-300 mb-4">
              Awarded 1st place (₹15,000) at Hack SRIT 2025 hosted by Shri Ram Group, Jabalpur.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <Image
                src="/hackathon/winner-team.jpg"
                alt="TechMatrix Solvers holding the Hack SRIT 2025 winner cheque"
                width={640}
                height={480}
                className="rounded-lg w-full h-auto object-cover"
              />
              <Image
                src="/hackathon/award-stage.jpg"
                alt="Award ceremony at Hack SRIT 2025"
                width={640}
                height={480}
                className="rounded-lg w-full h-auto object-cover"
              />
            </div>
          </section>

          <section className="bg-gray-900 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4 text-blue-500">Our Team — {teamData.name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamData.members.map((member) => (
                <div key={member.name} className="bg-gray-800 rounded-lg p-4 text-center">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={96}
                    height={96}
                    className="w-24 h-24 rounded-full object-cover mx-auto mb-3 ring-2 ring-blue-500"
                  />
                  <h3 className="text-lg font-semibold">{member.name}</h3>
                  <p className="text-sm text-gray-400">{member.role}</p>
                  <p className="text-xs text-gray-500 mb-3">{member.period}</p>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-blue-400 hover:text-blue-300"
                  >
                    <FaLinkedin className="mr-1.5" /> LinkedIn
                  </a>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
