import React from 'react';
import teamData from '../../pages/about/managementTeam.json';

const Team = () => {
  return (
    <section className="py-20 bg-[#E4D6C2]/30 border-y border-[#E4D6C2]">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A95332]">
            Leadership
          </span>
          <h2
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            className="text-3xl md:text-4xl font-normal text-[#292824] mt-2"
          >
            Management Team
          </h2>
          <p className="mt-3 text-sm text-[#5E5B53] font-light">
            Seasoned industry leaders with decades of combined natural fibre and international trade experience.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teamData.map((member, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-[#D3B58B]/35 shadow-sm p-6 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="w-28 h-28 mx-auto mb-5 rounded-full overflow-hidden border-2 border-[#A95332]/30 p-1 bg-[#F5EFE5]">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80";
                    }}
                  />
                </div>
                <h3
                  style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                  className="text-xl font-medium text-[#292824]"
                >
                  {member.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A95332] mt-1 mb-3">
                  {member.title}
                </p>
                <p className="text-xs sm:text-sm text-[#5E5B53] font-light leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;