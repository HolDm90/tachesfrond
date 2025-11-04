"use client";

import { FC, useEffect } from "react";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import { fetchTeams } from "@/features/team/teamsSlice";

const TeamList: FC = () => {
  const dispatch = useAppDispatch();
  const { teams, loading } = useAppSelector((state) => state.teams);

  useEffect(() => {
    dispatch(fetchTeams());
  }, [dispatch]);

  if (loading) return <p>Chargement...</p>;

  return (
    
    <div>
      {teams.map((team) => (
        <div key={team.id} className="border p-2 my-2 rounded">
          <h3 className="font-bold">{team.nom}</h3>
          <p>Membres : {team.members.map((m) => m.first_name).join(", ")}</p>
        </div>
      ))}
    </div>
    <div key={team.id} className="border p-2 my-2 rounded">
  <h3 className="font-bold">{team.nom}</h3>
  <p>Membres : {team.members.map((m) => m.first_name).join(", ")}</p>
  <AddMemberForm teamMemberId={team.id} />
</div>

  );
};

export default TeamList;
